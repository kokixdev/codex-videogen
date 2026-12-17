const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');
const path = require('path');
const fs = require('fs');

async function main() {
  console.log('Bundling Remotion project for PhoneChat stills...');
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

  // Key frames in Scene 11B (starts at frame 1930):
  // 1930: Scene begins, relativeFrame 0
  // 1950: Typing paragraph, relativeFrame 20
  // 1970: Deleting / backspacing, relativeFrame 40
  // 2005: Typing "k", relativeFrame 75
  // 2025: Sent "k", relativeFrame 95
  // 2100: Maya replies "lol ok", relativeFrame 170
  const frames = [1950, 1970, 2005, 2025, 2100];

  for (const f of frames) {
    const outPath = path.resolve(outDir, `phone_frame_${f}.png`);
    console.log(`Rendering still frame ${f}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      frame: f,
      output: outPath,
    });
    console.log(`Saved: ${outPath}`);
  }

  console.log('All phone stills rendered successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
