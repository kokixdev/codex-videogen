import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.resolve(path.dirname(__filename), '..');

async function main() {
  const compId = 'PotentialAIStoryVideo';
  const outPath = path.resolve(
    __dirname,
    '../apps/potential-ai/exports/potential ai story/potential_ai_story.mp4'
  );

  console.log(`=======================================================`);
  console.log(`Starting Render: ${compId}`);
  console.log(`Target: ${outPath}`);
  console.log(`=======================================================`);

  const remotionRoot = path.resolve(__dirname, 'src/index.ts');

  console.log('1. Bundling Remotion project...');
  const bundleLocation = await bundle({
    entryPoint: remotionRoot,
    publicDir: path.resolve(__dirname, 'public_isolated'),
  });

  console.log(`2. Selecting composition: ${compId}...`);
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compId,
  });

  console.log(`Composition info: ${composition.width}x${composition.height} @ ${composition.fps}fps, ${composition.durationInFrames} frames (${(composition.durationInFrames / composition.fps).toFixed(1)}s)`);

  console.log('3. Rendering video with hardware acceleration...');
  const t0 = Date.now();
  let lastPct = -1;

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: outPath,
    crf: 18,
    pixelFormat: 'yuv420p',
    audioBitrate: '320k',
    concurrency: 2,
    overwrite: true,
    onProgress: ({ renderedFrames, encodedFrames, progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct % 5 === 0 && pct !== lastPct) {
        lastPct = pct;
        const elapsed = ((Date.now() - t0) / 1000).toFixed(0);
        console.log(`Render progress: ${pct}% | Rendered ${renderedFrames}/${composition.durationInFrames} frames | Elapsed: ${elapsed}s`);
      }
    },
  });

  const duration = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\nSuccessfully rendered video to: ${outPath} in ${duration}s!`);

  if (fs.existsSync(outPath)) {
    const stats = fs.statSync(outPath);
    console.log(`File size: ${(stats.size / (1024 * 1024)).toFixed(2)} MB`);
  }
}

main().catch((err) => {
  console.error('\nRender error:', err);
  process.exit(1);
});
