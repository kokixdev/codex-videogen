import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const project = fileURLToPath(new URL('.', import.meta.url));
const qa = 'C:/Users/myoun/Desktop/codex-videogen/work/sit-ups-qa';
const output = join(project, 'musclemaxx-situps-sample.mp4');

const frameRate = 30;
const durationSeconds = 8.0;
const total = Math.round(durationSeconds * frameRate); // 240 frames

await mkdir(qa, { recursive: true });

console.log('Starting Vite server...');
const server = await createServer({
  root: project,
  server: {
    host: '127.0.0.1',
    port: 0,
    fs: {
      allow: ['C:/Users/myoun/Desktop/codex-videogen'],
    },
  },
});
await server.listen();
const serverUrl = server.resolvedUrls.local[0];
console.log('Vite server running at:', serverUrl);

let browser;
let encoder;

try {
  console.log('Launching headless Chrome via Playwright...');
  browser = await chromium.launch({
    channel: 'chrome',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });

  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  const errors = [];
  page.on('pageerror', err => {
    errors.push(err);
    console.error('Page error:', err.message);
  });
  page.on('console', msg => {
    if (msg.type() === 'error') console.error('Browser log error:', msg.text());
  });

  await page.goto(new URL('index.html?capture', serverUrl).href);
  await page.waitForFunction(() => typeof window.getFullFrame === 'function', { timeout: 30000 });
  console.log('Scene initialized successfully in browser.');

  // Render representative QA frames
  const checkpoints = [0.2, 1.25, 2.3, 3.45, 4.6, 5.65, 7.2];
  console.log('Capturing ' + checkpoints.length + ' QA checkpoint frames...');
  const samples = await page.evaluate(times => times.map(window.getFullFrame), checkpoints);

  for (const [i, sample] of samples.entries()) {
    const name = `sample-${String(i).padStart(2, '0')}-${checkpoints[i].toFixed(1)}s.jpg`;
    await writeFile(join(qa, name), Buffer.from(sample, 'base64'));
  }
  console.log(`Saved ${samples.length} QA frames to ${qa}`);

  // FFmpeg video encoder
  console.log(`Starting FFmpeg encoding for ${total} frames (${durationSeconds}s)...`);
  encoder = spawn(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'warning',
      '-y',
      '-f',
      'image2pipe',
      '-framerate',
      String(frameRate),
      '-c:v',
      'mjpeg',
      '-i',
      'pipe:0',
      '-f',
      'lavfi',
      '-i',
      'anullsrc=channel_layout=stereo:sample_rate=44100',
      '-map',
      '0:v:0',
      '-map',
      '1:a:0',
      '-frames:v',
      String(total),
      '-t',
      String(durationSeconds),
      '-c:v',
      'libx264',
      '-preset',
      'fast',
      '-crf',
      '18',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-movflags',
      '+faststart',
      output,
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] }
  );

  const done = once(encoder, 'close');

  for (let first = 0; first < total; first += 10) {
    const batchSize = Math.min(10, total - first);
    const times = Array.from({ length: batchSize }, (_, i) => (first + i) / frameRate);
    const frames = await page.evaluate(tList => tList.map(window.getFullFrame), times);

    for (const frame of frames) {
      if (!encoder.stdin.write(Buffer.from(frame, 'base64'))) {
        await once(encoder.stdin, 'drain');
      }
    }

    if ((first + batchSize) % 40 === 0 || first + batchSize === total) {
      console.log(`Rendered ${first + batchSize} / ${total} frames (${Math.round(((first + batchSize) / total) * 100)}%)`);
    }

    if (errors.length) {
      throw new AggregateError(errors, 'Scene encountered browser runtime errors.');
    }
  }

  encoder.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error('FFmpeg exited with error code ' + code);

  console.log('Video render completed successfully!');
  console.log('Output file:', output);
} catch (err) {
  console.error('Render process failed:', err);
  throw err;
} finally {
  if (encoder && encoder.exitCode === null) encoder.kill();
  if (browser) await browser.close();
  await server.close();
}
