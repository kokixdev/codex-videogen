import { spawnSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const project = fileURLToPath(new URL('.', import.meta.url));
const frameDirectory = fileURLToPath(new URL('../../work/threejs-push-up-test-qa/', import.meta.url));
const output = join(project, 'threejs-push-up-test.mp4');
const fps = 30;
const duration = 5;
await mkdir(frameDirectory, { recursive: true });

const server = await createServer({ root: project, server: { host: '127.0.0.1', port: 0 } });
await server.listen();
let browser;
try {
  browser = await chromium.launch({
    channel: 'chrome',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  await page.goto(new URL('?capture', server.resolvedUrls.local[0]).href);
  await page.waitForFunction(() => typeof window.renderAt === 'function');
  for (let frame = 0; frame < fps * duration; frame++) {
    await page.evaluate(seconds => window.renderAt(seconds), frame / fps);
    const name = 'frame-' + String(frame).padStart(3, '0') + '.png';
    await page.screenshot({ path: join(frameDirectory, name) });
  }
  if (errors.length) throw new AggregateError(errors, 'Scene failed to render');
} finally {
  await browser?.close();
  await server.close();
}

const encode = spawnSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y', '-framerate', String(fps),
  '-i', join(frameDirectory, 'frame-%03d.png'), '-frames:v', String(fps * duration),
  '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', output,
], { stdio: 'inherit' });
if (encode.error) throw encode.error;
if (encode.status !== 0) throw new Error('FFmpeg failed with exit code ' + encode.status);
console.log(output);
