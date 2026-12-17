import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';
const total = 957;

const project = fileURLToPath(new URL('.', import.meta.url));
const qa = process.argv[2] === '--qa' ? resolve(process.argv[3] ?? 'qa') : null;
const output = resolve(project, '..', 'Post 6 - MuscleMaxx - Matt British Man.mp4');
const source = resolve(project, 'musclemaxx-mix.m4a');
const server = await createServer({root:project,server:{host:'127.0.0.1',port:0}});
await server.listen();
let browser, encoder;
try {
  browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  const page = await browser.newPage({viewport:{width:540,height:960}});
  page.on('pageerror', error => console.error(error));
  await page.goto(new URL('full.html?capture',server.resolvedUrls.local[0]).href);
  await page.waitForFunction(() => typeof window.getFullFrame === 'function');
  const clearance = await page.evaluate(frameCount => {
    const samples = Array.from({length:frameCount},(_,i)=>window.inspectBarClearance(i/30));
    const minimum = Math.min(...samples);
    return {minimum,frame:samples.indexOf(minimum)};
  },total);
  if (clearance.minimum < .025) throw new Error('Head/bar clearance failed at frame '+clearance.frame+' ('+clearance.minimum+')');
  console.log('Minimum head/bar clearance: '+clearance.minimum.toFixed(3)+' at frame '+clearance.frame);
  const head = await page.evaluate(frameCount=>{
    let minimum=Infinity,adjusted=0,checked=0,worstFrame=0;
    for(let i=0;i<frameCount;i++){
      const result=window.inspectHeadFrame(i/30);
      if(!result)continue;
      if(!Number.isFinite(result.margin)||!Number.isFinite(result.shift))throw new Error('Invalid head bounds at frame '+i);
      checked++;
      if(result.shift>.08)adjusted++;
      if(result.margin<minimum){minimum=result.margin;worstFrame=i;}
    }
    return {minimum,adjusted,checked,worstFrame};
  },total);
  if(head.minimum<10)throw new Error('Head crop at frame '+head.worstFrame+' ('+head.minimum.toFixed(2)+' px)');
  console.log('HEAD_CHECK '+JSON.stringify(head));
  if(process.argv.includes('--check-head')){
    // Geometry-only validation uses the same camera path as the MP4 renderer.
  } else if (qa) {
    await mkdir(qa,{recursive:true});
    const checkpoints = [.23,.92,1.63,2.61,3.76,4.66,5.74,7.26,8.69,9.50,10.35,11.05,11.42,12.59,14.70,16.47,18.25,19.75,22.42,24.41,26.48,27.99,28.94,30.52,32.50];
    const images = await page.evaluate(times => times.map(window.getFullFrame),checkpoints);
    for (const [i, sample] of images.entries()) {
      await writeFile(resolve(qa,'frame-'+String(i).padStart(2,'0')+'.jpg'),Buffer.from(sample,'base64'));
    }
  } else {
    encoder = spawn('ffmpeg',[
      '-hide_banner','-loglevel','warning','-y',
      '-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0',
      '-i',source,'-map','0:v:0','-map','1:a:0','-vf','scale=720:1280:flags=lanczos',
      '-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p',
      '-c:a','copy','-movflags','+faststart',output
    ],{stdio:['pipe','inherit','inherit']});
    const done = once(encoder,'close');
    for (let first=0;first<total;first+=12) {
      const times = Array.from({length:Math.min(12,total-first)},(_,i)=>(first+i)/30);
      const images = await page.evaluate(times => times.map(window.getFullFrame),times);
      for (const image of images) if (!encoder.stdin.write(Buffer.from(image,'base64'))) await once(encoder.stdin,'drain');
      if (first%120===0) console.log(`Rendered ${first+images.length}/${total} frames`);
    }
    encoder.stdin.end();
    const [code] = await done;
    if (code !== 0) throw new Error('FFmpeg exited with code '+code);
    console.log(output);
  }
} finally {
  if (encoder && encoder.exitCode === null) encoder.kill();
  await browser?.close();
  await server.close();
}
