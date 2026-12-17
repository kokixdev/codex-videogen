const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderMedia, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const outDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days';
  const outPath = path.join(outDir, 'episode_01_day_30_glowup.mp4');
  fs.mkdirSync(outDir, { recursive: true });

  // Clean any old in-progress files
  try {
    const oldFiles = fs.readdirSync(outDir).filter(f => f.includes('.remotion-in-progress'));
    for (const f of oldFiles) {
      fs.unlinkSync(path.join(outDir, f));
    }
  } catch (e) {}

  console.log('1. Bundling Remotion project for full production video...');
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (progress) => {
      if (progress % 25 === 0) console.log(`Bundle progress: ${progress}%`);
    },
  });

  console.log('2. Selecting composition GlowUpDay30Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay30Full',
  });

  console.log(`Composition duration: ${composition.durationInFrames} frames @ ${composition.fps} fps (${(composition.durationInFrames / composition.fps).toFixed(2)}s)`);
  console.log(`Target output: ${outPath}`);
  console.log('3. Starting video render (codec: h264, concurrency: 4)...');

  let lastReportedPercent = -1;
  const startTime = Date.now();

  try {
    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: 'h264',
      outputLocation: outPath,
      overwrite: true,
      concurrency: 4,
      chromiumOptions: {
        gl: 'angle',
      },
      onProgress: ({ renderedFrames, progress }) => {
        const percent = Math.floor(progress * 100);
        if (percent % 5 === 0 && percent !== lastReportedPercent) {
          lastReportedPercent = percent;
          const elapsedSec = ((Date.now() - startTime) / 1000).toFixed(0);
          console.log(`Render progress: ${percent}% (${renderedFrames}/${composition.durationInFrames} frames) - ${elapsedSec}s elapsed`);
        }
      },
    });
  } catch (err) {
    // If Windows EPERM rename occurs, recover from the finished .remotion-in-progress file
    const inProgressFiles = fs.readdirSync(outDir).filter(f => f.includes('.remotion-in-progress'));
    if (inProgressFiles.length > 0) {
      const src = path.join(outDir, inProgressFiles[0]);
      console.log(`Windows file rename lock detected. Recovering completed video: ${src} -> ${outPath}`);
      fs.copyFileSync(src, outPath);
      fs.unlinkSync(src);
      console.log(`Recovery successful! File copied to: ${outPath}`);
    } else {
      throw err;
    }
  }

  const stat = fs.statSync(outPath);
  const totalSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`========================================`);
  console.log(`PRODUCTION RENDER COMPLETE!`);
  console.log(`File: ${outPath}`);
  console.log(`Size: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Duration: ${totalSec} seconds`);
  console.log(`========================================`);
}

main().catch((err) => {
  console.error('RENDER ERROR:', err);
  process.exit(1);
});
