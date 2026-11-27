import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { chromium } from 'playwright-core';
import { EXERCISES, FPS, REPS, MONTH_FRAMES, CUES, CURL_FINISH, frameCount } from './exercises/motion.js';

const root = dirname(fileURLToPath(import.meta.url));
const exerciseIds = Object.keys(EXERCISES);
const args = process.argv.slice(2);
const selection = args[0] || 'all';
const checksOnly = args.includes('--checks-only');
const referenceMix = args.includes('--reference-mix');
const out = resolve(args.find(arg => arg.startsWith('--out='))?.slice(6) || 'renders');
const valid = ['bench-press', ...exerciseIds];
assert.ok(selection === 'all' || valid.includes(selection),
  'Use npm run render -- all|bench-press|lat-pulldown|dumbbell-curl|triceps-pushdown [--checks-only] [--reference-mix] [--out=PATH]');

const toData = async (path, mime) => 'data:'+mime+';base64,'+(await readFile(path)).toString('base64');
const benchCues = JSON.parse(await readFile(join(root,'bench-press','weight-cues.json'),'utf8'));
const soundPath = name => join(root,'exercises','public','effects','plate-'+name+'.wav');

async function makePreview(bench, target) {
  const dir = join(root,bench ? 'bench-press' : 'exercises');
  const {outputFiles:[script]} = await build({entryPoints:[join(dir,'main.js')],bundle:true,minify:true,
    legalComments:'inline',write:false});
  let html = await readFile(join(dir,'public','index.html'),'utf8');
  if (bench) {
    html = html.replace('./soundtrack.m4a',await toData(join(dir,'public','soundtrack.m4a'),'audio/mp4'));
  } else {
    const tags = await Promise.all(['approach','contact'].map(async name =>
      '<meta name="'+name+'" content="'+await toData(soundPath(name),'audio/wav')+'">'));
    html = html.replace('<head>', '<head>'+tags.join(''));
    if (!html.includes(tags[0])) html=html.replace('<style>',tags.join('')+'\n<style>');
  }
  html = html.replace('<script type="module" src="./main.js"></script>',
    () => '<script>\n'+script.text.replace(/<\/script/gi,'<\\/script')+'\n</script>');
  await writeFile(target,html);
}

async function browserPath() {
  const windows = process.platform === 'win32' ? [
    join(process.env.ProgramFiles || 'C:/Program Files','Google','Chrome','Application','chrome.exe'),
    join(process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)','Microsoft','Edge','Application','msedge.exe')
  ] : [];
  const options = [process.env.CHROME_PATH,chromium.executablePath(),...windows,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium'];
  for (const path of options.filter(Boolean)) {
    try { await access(path); return path; } catch {}
  }
  throw new Error('Install Chromium with npx playwright-core install chromium or set CHROME_PATH.');
}

function parseWav(file) {
  assert.equal(file.toString('ascii',0,4),'RIFF');
  assert.equal(file.toString('ascii',8,12),'WAVE');
  let format, samples;
  for (let i=12;i+8<=file.length;) {
    const type=file.toString('ascii',i,i+4), size=file.readUInt32LE(i+4);
    assert.ok(i+8+size<=file.length,'Truncated WAV chunk');
    if (type==='fmt ') format=file.subarray(i+8,i+8+size);
    if (type==='data') samples=file.subarray(i+8,i+8+size);
    i+=8+size+(size%2);
  }
  assert.ok(format&&samples,'WAV needs fmt and data chunks');
  assert.equal(format.readUInt16LE(0),1,'Use PCM');
  assert.equal(format.readUInt16LE(2),2,'Use stereo');
  assert.equal(format.readUInt32LE(4),44100,'Use 44.1 kHz');
  assert.equal(format.readUInt16LE(14),16,'Use 16-bit audio');
  return samples;
}

async function makeStem(events, frames, target) {
  const rate=44100, channels=2, perFrame=rate/FPS, preroll=Math.round(.012*rate);
  assert.ok(Number.isInteger(perFrame),'Every frame needs an exact audio sample boundary');
  const samples=new Int32Array(frames*perFrame*channels);
  for (const name of ['approach','contact']) {
    const cue=parseWav(await readFile(soundPath(name)));
    for (const event of events) {
      const at=event[name+'Frame'];
      if (!Number.isInteger(at)||at<0||at>=frames) throw new Error('Invalid '+name+' frame '+at);
      const offset=(at*perFrame-preroll)*channels;
      for(let i=0;i<cue.length/2;i++) {
        const j=offset+i;
        if(j>=0&&j<samples.length) samples[j]+=Math.round(cue.readInt16LE(i*2)*.55);
      }
    }
  }
  const wav=Buffer.alloc(44+samples.length*2);
  wav.write('RIFF',0); wav.writeUInt32LE(wav.length-8,4); wav.write('WAVEfmt ',8);
  wav.writeUInt32LE(16,16); wav.writeUInt16LE(1,20); wav.writeUInt16LE(channels,22);
  wav.writeUInt32LE(rate,24); wav.writeUInt32LE(rate*channels*2,28); wav.writeUInt16LE(channels*2,32);
  wav.writeUInt16LE(16,34); wav.write('data',36); wav.writeUInt32LE(wav.length-44,40);
  for(let i=0;i<samples.length;i++) wav.writeInt16LE(Math.max(-32768,Math.min(32767,samples[i])),44+i*2);
  await writeFile(target,wav);
}

function ffmpeg(argv) {
  const result=spawnSync('ffmpeg',['-v','error',...argv],{stdio:'inherit',windowsHide:true});
  if (result.error) throw result.error;
  assert.equal(result.status,0,'FFmpeg failed');
}

function verifyExport(target, frames) {
  const result=spawnSync('ffprobe',['-v','error','-show_streams','-of','json',target],{encoding:'utf8',windowsHide:true});
  if(result.error) throw result.error;
  assert.equal(result.status,0,result.stderr);
  const {streams:[video,audio]}=JSON.parse(result.stdout);
  assert.equal(video.codec_name,'h264');
  assert.equal(video.width,720);
  assert.equal(video.height,1280);
  assert.equal(video.r_frame_rate,FPS+'/1');
  assert.equal(Number(video.nb_frames),frames);
  assert.equal(audio.codec_name,'aac');
  assert.ok(Math.abs(Number(video.duration)-Number(audio.duration))<.05,'Audio length mismatch');
  ffmpeg(['-xerror','-i',target,'-f','null','-']);
}

async function draw(page,id,frame) {
  await page.evaluate(({id,frame,fps})=>{
    const bench=id==='bench-press';
    const api=bench?window.benchPress:window.exercisePreview;
    if(bench) api.renderAt(frame/fps); else api.renderFrame(frame,id);
    const near=(a,b)=>Math.abs(a-b)<1e-7;
    for(const [index,shot] of api.shots.entries()){
      const rig=shot.lifter;
      if(rig.surface.geometry.drawRange.count<=0) throw Error('No character surface at frame '+frame);
      if(!Object.values(rig.joints).every(joint=>joint.position.toArray().every(Number.isFinite)))
        throw Error('Invalid joint at frame '+frame);
      if(bench){
        const loading=index===0&&api.weightCues.events.some(e=>frame>=e.approachFrame&&frame<e.contactFrame+.33*fps);
        if(shot.bar.group.visible&&!loading) for(const side of ['left','right']){
          const hand=rig.joints[side+'Hand'].position, bar=shot.bar.group.position;
          if(!near(hand.y,bar.y)||!near(hand.z,bar.z)) throw Error('Bench grip slipped at '+frame);
        }
      } else if(shot.machine){
        const tool=shot.machine.tool.position;
        for(const side of ['left','right']){
          const hand=rig.joints[side+'Hand'].position;
          if(!near(hand.y,tool.y)||!near(hand.z,tool.z)) throw Error('Cable grip slipped at '+frame);
        }
        const {stack}=api.exercisePose(id,api.timeline(frame).progress);
        if(!near(shot.machine.plates.at(-1).position.y,.13+11*.048+stack))
          throw Error('Cable stack mismatched at '+frame);
      } else if(shot.dumbbells) {
        for(const [i,side] of ['right','left'].entries()){
          const bell=shot.dumbbells[i].group;
          if(bell.visible&&rig.joints[side+'Hand'].position.distanceTo(bell.position)>1e-7)
            throw Error('Dumbbell grip slipped at '+frame);
        }
      }
    }
  },{id,frame,fps:FPS});
}

function keyframes(id,frames,events){
  const key=new Set([0,frames-1,...events.flatMap(cue=>[cue.approachFrame,cue.contactFrame,cue.contactFrame+3])]);
  if(id==='bench-press') for (const frame of [7,12,18,63,103,151,179,221,272,293,313,315,328,350,378]) key.add(frame);
  else for(let month=0;month<7;month++) for(const offset of [0,...REPS]) key.add(month*MONTH_FRAMES+offset);
  if(id==='dumbbell-curl') for(const offset of [0,11,25,48]) key.add(CURL_FINISH+offset);
  return [...key].filter(n=>n>=0&&n<frames).sort((a,b)=>a-b);
}

async function render(browser,id){
  const bench=id==='bench-press', frames=bench?414:frameCount(id);
  const events=bench?benchCues.events:CUES;
  const keys=keyframes(id,frames,events);
  const target=join(out,id+'.mp4'), preview=join(out,bench?'bench-preview.html':'exercise-preview.html');
  const qa=join(out,'qa',id);
  await mkdir(qa,{recursive:true});
  await makePreview(bench,preview);
  const page=await browser.newPage({viewport:{width:720,height:1280}});
  let pageError;
  page.on('pageerror',error=>{pageError=error;});
  await page.goto(pathToFileURL(preview).href+'?export&exercise='+id);
  const framesToDraw=checksOnly?keys:Array.from({length:frames},(_,i)=>i);
  const picture=join(qa,'picture.mp4');
  const encoder=checksOnly?null:spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),
    '-c:v','mjpeg','-i','-','-c:v','libx264','-threads','3','-preset','fast','-crf','17','-pix_fmt','yuv420p',picture],
    {stdio:['pipe','inherit','inherit'],windowsHide:true});
  const finished=encoder?once(encoder,'close'):null;
  try{
    for(const frame of framesToDraw){
      if(pageError) throw pageError;
      await draw(page,id,frame);
      const jpeg=await page.screenshot({type:'jpeg',quality:94});
      if(keys.includes(frame)) await writeFile(join(qa,'frame-'+String(frame).padStart(3,'0')+'.jpg'),jpeg);
      if(encoder&&!encoder.stdin.write(jpeg)) await once(encoder.stdin,'drain');
    }
    if(encoder){
      encoder.stdin.end();
      assert.equal((await finished)[0],0,'Video encoding failed');
      const stem=join(qa,'weight-effects.wav');
      await makeStem(events,frames,stem);
      const sound=bench&&referenceMix?join(root,'bench-press','public','soundtrack.m4a'):stem;
      ffmpeg(['-y','-i',picture,'-i',sound,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a',
        '192k','-t',String(frames/FPS),'-movflags','+faststart',target]);
      verifyExport(target,frames);
    }
    await writeFile(join(qa,'keyframes-and-cues.json'),JSON.stringify({id,fps:FPS,frames,keys,events},null,2)+'\n');
    console.log(id+': '+keys.length+' visual checkpoints, '+framesToDraw.length+' frames checked'+(encoder?' and exported.':'.'));
  }finally{
    if(encoder&&encoder.exitCode===null) encoder.kill();
    await page.close();
  }
}

if(!checksOnly) ffmpeg(['-version']);
const browser=await chromium.launch({executablePath:await browserPath(),args:['--enable-unsafe-swiftshader']});
try{
  for(const id of selection==='all'?valid:[selection]) await render(browser,id);
}finally{await browser.close();}
