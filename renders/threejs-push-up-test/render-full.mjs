import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const project = fileURLToPath(new URL('.', import.meta.url));
const qa = fileURLToPath(new URL('../../work/threejs-push-up-full-qa/', import.meta.url));
const output = join(project, '30-days-of-push-ups-charlie-refined.mp4');
const [source = join(project, 'charlie-narration.wav'), option] = process.argv.slice(2);

const frameRate = 30;
const total = 1038;
await mkdir(qa, { recursive: true });
const server = await createServer({ root: project, server: { host: '127.0.0.1', port: 0 } });
await server.listen();
let browser;
let encoder;
try {
  browser = await chromium.launch({
    channel: 'chrome',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  const errors = [];
  page.on('pageerror', error => {
    errors.push(error);
    console.error(error.message);
  });
  await page.goto(new URL('full.html?capture', server.resolvedUrls.local[0]).href);
  await page.waitForFunction(() => typeof window.getFullFrame === 'function');
  const checkpoints = [0.17, .72, 2.20, 3.70, 4.9, 5.99, 6.75, 9.1, 10.65, 12.8,
    14.9, 17.75, 19.11, 21.4, 23.4, 25.2, 26.8, 28.0, 29.1, 32.4, 34.4];
  const samples = await page.evaluate(times => times.map(window.getFullFrame), checkpoints);
  for (const [i, sample] of samples.entries()) {
    const name = 'sample-' + String(i).padStart(2, '0') + '.jpg';
    await writeFile(join(qa, name), Buffer.from(sample, 'base64'));
  }
  console.log('Saved ' + samples.length + ' representative frames.');
  if (option !== '--qa') {
    encoder = spawn('ffmpeg', [
      '-hide_banner', '-loglevel', 'warning', '-y',
      '-f', 'image2pipe', '-framerate', String(frameRate), '-c:v', 'mjpeg', '-i', 'pipe:0',
      '-i', source, '-map', '0:v:0', '-map', '1:a:0', '-frames:v', String(total), '-t', '34.6',
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', output,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = once(encoder, 'close');
    for (let first = 0; first < total; first += 8) {
      const indices = Array.from({ length: Math.min(8, total - first) }, (_, i) => (first + i) / frameRate);
      const frames = await page.evaluate(times => times.map(window.getFullFrame), indices);
      for (const frame of frames) {
        if (!encoder.stdin.write(Buffer.from(frame, 'base64'))) await once(encoder.stdin, 'drain');
      }
      if (first % 120 === 0) console.log('Rendered ' + (first + frames.length) + ' / ' + total + ' frames');
      if (errors.length) throw new AggregateError(errors, 'Scene failed to render.');
    }
    encoder.stdin.end();
    const [code] = await done;
    if (code !== 0) throw new Error('FFmpeg exited with code ' + code);
    console.log(output);
  }
} finally {
  if (encoder && encoder.exitCode === null) encoder.kill();
  await browser?.close();
  await server.close();
}
