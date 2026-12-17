import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const remotionRoot = path.resolve('src/index.ts');
const outDir = path.resolve('../renders');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}
const outPath = path.join(outDir, 'leonardo-looksmaxxing-ranking.mp4');

console.log('Bundling Leonardo composition...');
const bundleLocation = await bundle({
  entryPoint: remotionRoot,
});

console.log('Selecting LeonardoModelRankingVideo composition...');
const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: 'LeonardoModelRankingVideo',
});

console.log(`Rendering ${composition.durationInFrames} frames to ${outPath}...`);
const startTime = Date.now();

await renderMedia({
  composition,
  serveUrl: bundleLocation,
  codec: 'h264',
  outputLocation: outPath,
  onProgress: ({ progress }) => {
    const percent = Math.floor(progress * 100);
    if (percent % 10 === 0) {
      console.log(`Render progress: ${percent}%`);
    }
  },
});

const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
console.log(`Video rendered successfully in ${elapsed}s: ${outPath}`);
