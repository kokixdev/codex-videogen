const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const stillsDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/qa_inspection';
  fs.mkdirSync(stillsDir, { recursive: true });

  console.log('Bundling Remotion project...');
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (progress) => {
      if (progress % 50 === 0) console.log(`Bundle progress: ${progress}%`);
    },
  });

  console.log('Selecting composition GlowUpDay30Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay30Full',
  });

  const framesToRender = [
    { frame: 1250, name: 'fixed_frame_1250_scene7_kitchen_eating.png' },
    { frame: 1320, name: 'fixed_frame_1320_scene7_kitchen_eating2.png' },
  ];

  for (const item of framesToRender) {
    const output = path.join(stillsDir, item.name);
    console.log(`Rendering frame ${item.frame} -> ${item.name}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output,
      frame: item.frame,
    });
    console.log(`Rendered: ${item.name}`);
  }

  console.log('Kitchen stills rendered successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
