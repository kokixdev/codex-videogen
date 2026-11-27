import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const remotionRoot = path.resolve('src/index.ts');
const outDir = path.resolve('../renders');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Bundling Remotion project for Kokoro renders...');
const bundleLocation = await bundle({
  entryPoint: remotionRoot,
});

const compositions = [
  { id: 'JohnModelRankingVideo', filename: 'marlon-looksmaxxing-ranking.mp4', label: 'Video 1 (Marlon AI Model)' },
  { id: 'LeonardoModelRankingVideo', filename: 'leonardo-looksmaxxing-ranking.mp4', label: 'Video 2 (Leonardo 90s Aesthetic)' },
  { id: 'MarlonStreamerRankingVideo', filename: 'marlon-streamer-ranking.mp4', label: 'Video 3 (Marlon Streamer Red Carpet)' },
];

for (const compInfo of compositions) {
  const outPath = path.join(outDir, compInfo.filename);
  console.log(`\n========================================`);
  console.log(`STARTING RENDER: ${compInfo.label}`);
  console.log(`Composition: ${compInfo.id} -> ${outPath}`);
  console.log(`========================================`);

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compInfo.id,
  });

  const startTime = Date.now();
  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: outPath,
    onProgress: ({ progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct % 20 === 0) {
        console.log(`[${compInfo.id}] Render progress: ${pct}%`);
      }
    },
  });
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`COMPLETED: ${compInfo.label} in ${elapsed}s -> ${outPath}`);
}

console.log('\nALL 3 KOKORO VIDEOS RENDERED SUCCESSFULLY!');
