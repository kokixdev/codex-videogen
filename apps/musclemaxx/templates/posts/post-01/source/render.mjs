import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const project = fileURLToPath(new URL('.', import.meta.url));
const qa = process.argv[2] === '--qa' ? resolve(process.argv[3] ?? 'qa') : null;
const output = resolve(project, '..', 'Post 1 - MuscleMaxx - Matt British Man.mp4');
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
  if (qa) {
    await mkdir(qa,{recursive:true});
    const checkpoints = [.2,.75,1.5,2.6,4.3,5.5,6.5,8,9.5,10.8,12.5,14.7,16.8,18.5,21.5,23.6,25.7,27.8,28.6,31,33.4];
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
    for (let first=0;first<1015;first+=12) {
      const times = Array.from({length:Math.min(12,1015-first)},(_,i)=>(first+i)/30);
      const images = await page.evaluate(times => times.map(window.getFullFrame),times);
      for (const image of images) if (!encoder.stdin.write(Buffer.from(image,'base64'))) await once(encoder.stdin,'drain');
      if (first%120===0) console.log(`Rendered ${first+images.length}/1015 frames`);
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
