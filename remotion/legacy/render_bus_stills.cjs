const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const stillsDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/qa_inspection';
  fs.mkdirSync(stillsDir, { recursive: true });

  console.log('Bundling Remotion project for Bus/Train reflection...');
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
    { frame: 1785, name: 'fixed_frame_1785_train_reflection.png' },
    { frame: 1835, name: 'fixed_frame_1835_train_shade_pulling.png' },
    { frame: 1850, name: 'fixed_frame_1850_train_shade_down.png' },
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

  console.log('Train reflection stills rendered successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
