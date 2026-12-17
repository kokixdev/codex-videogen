const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');
const path = require('path');
const fs = require('fs');

async function main() {
  const bundleLocation = await bundle({
    entryPoint: path.resolve(require('node:path').resolve(__dirname, '..'), 'src/index.ts'),
    webpackOverride: (config) => config,
  });

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay30Full',
  });

  const outDir = path.resolve(require('node:path').resolve(__dirname, '..'), 'output_stills');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const frames = [2150];

  for (const f of frames) {
    const outPath = path.resolve(outDir, `dale_frame_${f}.png`);
    console.log(`Rendering still frame ${f}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      frame: f,
      output: outPath,
    });
    console.log(`Saved: ${outPath}`);
  }

  console.log('Dale test stills rendered successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
