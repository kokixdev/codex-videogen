import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const project = fileURLToPath(new URL('.', import.meta.url));
const qa = 'C:/Users/myoun/Desktop/codex-videogen/work/pull-ups-30-days-qa';
const output = join(project, 'musclemaxx-pull-ups-30-days-refined.mp4');
const [source = join(project, 'charlie-story.mp3'), option] = process.argv.slice(2);

const frameRate = 30;
const total = 1260;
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
  await page.goto(new URL('index.html?capture', server.resolvedUrls.local[0]).href);
  await page.waitForFunction(() => typeof window.getFullFrame === 'function');
  const checkpoints = [.18, 2.3, 3.4, 4.4, 6.7, 7.95, 10.9, 12.9, 15.4, 17.8,
    19.8, 21.8, 24.2, 26.9, 27.8, 29.0, 29.7, 30.6, 31.5, 32.7, 33.3, 35.0,
    37.0, 38.8, 40.8];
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
      '-i', source, '-map', '0:v:0', '-map', '1:a:0', '-frames:v', String(total), '-t', '42',
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p',
      '-af', 'loudnorm=I=-16:TP=-1.5:LRA=9,apad=whole_dur=42', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', output,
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

