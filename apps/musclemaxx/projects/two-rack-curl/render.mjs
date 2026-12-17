import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile,access} from 'node:fs/promises';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {FPS,TOTAL,ROUND,FINALE,TARGET,DROP,LAND,PAD_TOP,CUES,KEYFRAMES} from './timeline.js';

const root=dirname(fileURLToPath(import.meta.url));
const args=process.argv.slice(2);
const checks=args.includes('--checks-only');
const out=resolve(args.find(arg=>arg.startsWith('--out='))?.slice(6)||'renders');
await mkdir(join(out,'qa'),{recursive:true});

async function mix() {
  const rate=44100,perFrame=rate/FPS,preroll=Math.round(.012*rate);
  const samples=new Int32Array(TOTAL*perFrame*2);
  for (const cue of CUES) {
    const wav=await readFile(join(root,'public','effects','plate-'+cue.voice+'.wav'));
    assert.equal(wav.toString('ascii',0,4),'RIFF');
    assert.equal(wav.toString('ascii',12,16),'fmt ');
    assert.equal(wav.readUInt16LE(20),1);
    assert.equal(wav.readUInt16LE(22),2);
    assert.equal(wav.readUInt32LE(24),rate);
    assert.equal(wav.readUInt16LE(34),16);
    let j=12;
    while(j+8<=wav.length&&wav.toString('ascii',j,j+4)!=='data') {
      const size=wav.readUInt32LE(j+4);j+=8+size+(size%2);
    }
    assert.equal(wav.toString('ascii',j,j+4),'data');
    const start=(cue.frame*perFrame-preroll)*2;
    assert.equal(start/2+preroll,cue.frame*perFrame);
    const length=wav.readUInt32LE(j+4)/2;
    for(let i=0;i<length;i++) if(start+i>=0&&start+i<samples.length) {
      samples[start+i]+=Math.round(wav.readInt16LE(j+8+i*2)*(cue.voice==='contact'?.73:.55));
    }
  }
  const result=Buffer.alloc(44+samples.length*2);
  result.write('RIFF',0);result.writeUInt32LE(result.length-8,4);result.write('WAVEfmt ',8);
  result.writeUInt32LE(16,16);result.writeUInt16LE(1,20);result.writeUInt16LE(2,22);
  result.writeUInt32LE(rate,24);result.writeUInt32LE(rate*4,28);result.writeUInt16LE(4,32);
  result.writeUInt16LE(16,34);result.write('data',36);result.writeUInt32LE(result.length-44,40);
  for(let i=0;i<samples.length;i++){
    assert.ok(Math.abs(samples[i])<=32767,'Audio clipping at sample '+i);
    result.writeInt16LE(samples[i],44+i*2);
  }
  return result;
}
const audio=await mix();
const wavePath=join(out,'qa','synced-sound.wav');
await writeFile(wavePath,audio);
const {outputFiles:[js]}=await build({entryPoints:[join(root,'main.js')],bundle:true,minify:true,
  legalComments:'inline',write:false});
const html=await readFile(join(root,'public','index.html'),'utf8');
const preview=join(out,'two-rack-curl.html');
await writeFile(preview,html.replace('<style>','<meta name="audio" content="data:audio/wav;base64,'+
  audio.toString('base64')+'">\n<style>').replace('<script type="module" src="./main.js"></script>',
  ()=>'<script>\n'+js.text.replace(/<\/script/gi,'<\\/script')+'\n</script>'));

async function executable(){
  for(const file of [process.env.CHROME_PATH,chromium.executablePath(),
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium'].filter(Boolean)){
    try{await access(file);return file;}catch{}
  }
  throw Error('Install Chromium via Playwright or set CHROME_PATH.');
}
function command(name,arguments_){
  const res=spawnSync(name,arguments_,{encoding:'utf8',windowsHide:true});
  if(res.error) throw res.error;
  assert.equal(res.status,0,res.stderr);
  return res.stdout;
}
if(!checks) command('ffmpeg',['-version']);
const browser=await chromium.launch({executablePath:await executable(),args:['--enable-unsafe-swiftshader']});
let encoder;
try{
  const page=await browser.newPage({viewport:{width:720,height:1280}});
  let error;
  page.on('pageerror',e=>{error=e;});
  await page.goto(pathToFileURL(preview).href+'?export');
  if(error) throw error;
  const picture=join(out,'qa','picture.mp4');
  encoder=checks?null:spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),
    '-c:v','mjpeg','-i','-','-c:v','libx264','-threads','3','-preset','fast','-crf','17',
    '-pix_fmt','yuv420p',picture],{stdio:['pipe','inherit','inherit'],windowsHide:true});
  const closed=encoder?once(encoder,'close'):null;
  const frames=checks?KEYFRAMES:Array.from({length:TOTAL},(_,i)=>i);
  for(const frame of frames){
    if(error) throw error;
    await page.evaluate(({frame,ROUND,FINALE,TARGET,DROP,LAND,PAD_TOP})=>{
      const {render,scenes}=window.rackCurl;
      const states=render(frame);
      for(const [lane,shot] of scenes.entries()){
        const state=states[lane];
        const mustHold=!state.finale&&(lane===0?(state.time>=TARGET&&(state.round===2||state.time<DROP)):
          (state.round!==0||state.time>=TARGET));
        const held=shot.weights.filter(weight=>weight.state==='held'&&weight.group.visible);
        if(held.length!==(mustHold?2:0)) throw Error('Pickup/release state drift '+frame+' lane '+lane);
        for(const w of held){
          const joint=shot.lifter.joints[(w.sign===1?'left':'right')+'Hand'].position.clone().add(shot.lifter.root.position);
          if(joint.distanceTo(w.group.position)>1e-8) throw Error('Lost hand contact '+frame);
          if(w.index!==(lane===0?state.round:0)) throw Error('Wrong pair in hand '+frame);
        }
        if(shot.lifter.surface.geometry.drawRange.count<=0||shot.lifter.target!=='biceps')
          throw Error('Incorrect character surface '+frame);
        if(!shot.lifter.bodyGlow.every(({layer})=>layer.visible&&layer.material.opacity>0))
          throw Error('Missing full body glow '+frame);
        if(frame>=FINALE&&shot.weights.some(w=>w.group.visible)) throw Error('Weight visible in finale');
      }
      if(scenes[0].lifter.bodyGlow.some(({layer},i)=>layer.material.opacity!==scenes[1].lifter.bodyGlow[i].layer.material.opacity))
        throw Error('Unequal glow');
      if(frame===LAND||frame===ROUND+LAND){
        const pads=scenes[0].weights.filter(w=>w.state==='pad'&&w.index===Math.floor(frame/ROUND));
        if(pads.length!==2||pads.some(w=>Math.abs(w.group.position.y-(PAD_TOP+.080+w.index*.011))>1e-8)) {
          throw Error('Sound misses pad contact '+frame);
        }
      }
      if(states[0].time===209&&(states[0].count!==2||states[1].count!==5)) throw Error('Incorrect rep totals');
    },{frame,ROUND,FINALE,TARGET,DROP,LAND,PAD_TOP});
    const jpeg=await page.screenshot({type:'jpeg',quality:94});
    if(KEYFRAMES.includes(frame)) await writeFile(join(out,'qa','frame-'+String(frame).padStart(3,'0')+'.jpg'),jpeg);
    if(encoder&&!encoder.stdin.write(jpeg)) await once(encoder.stdin,'drain');
    if(!checks&&frame%180===0) console.log(frame+'/'+TOTAL);
  }
  await writeFile(join(out,'qa','timing.json'),JSON.stringify({fps:FPS,totalFrames:TOTAL,cues:CUES,keyframes:KEYFRAMES},null,2)+'\n');
  if(encoder) {
    encoder.stdin.end();assert.equal((await closed)[0],0,'Encode failed');
    const mp4=join(out,'two-rack-curl.mp4');
    command('ffmpeg',['-v','error','-y','-i',picture,'-i',wavePath,'-map','0:v','-map','1:a',
      '-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',mp4]);
    const result=JSON.parse(command('ffprobe',['-v','error','-show_streams','-of','json',mp4]));
    const [video,sound]=result.streams;
    assert.equal(video.codec_name,'h264');assert.equal(video.width,720);assert.equal(video.height,1280);
    assert.equal(video.r_frame_rate,'30/1');assert.equal(Number(video.nb_frames),TOTAL);
    assert.equal(sound.codec_name,'aac');assert.equal(Number(sound.duration),TOTAL/FPS);
    command('ffmpeg',['-v','error','-xerror','-i',mp4,'-f','null','-']);
  }
  console.log('Verified '+frames.length+' frames, '+KEYFRAMES.length+' keyframes and '+CUES.length+' audio cues.');
}finally{
  if(encoder&&encoder.exitCode===null) encoder.kill();
  await browser.close();
}
