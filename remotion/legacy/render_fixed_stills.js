const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const stillsDir = path.join('C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/qa_inspection');
  fs.mkdirSync(stillsDir, { recursive: true });

  console.log('Bundling Remotion project...');
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (progress) => {
      if (progress % 25 === 0) console.log(`Bundle progress: ${progress}%`);
    },
  });

  console.log('Selecting composition GlowUpDay30Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay30Full',
  });

  const framesToRender = [
    { frame: 50, name: 'fixed_frame_0050_scene1_bedroom_grounded.png' },
    { frame: 180, name: 'fixed_frame_0180_scene1_face_zoom.png' },
    { frame: 340, name: 'fixed_frame_0340_scene1_fullbody_crocs.png' },
    { frame: 1620, name: 'fixed_frame_1620_scene9_tux_grounded.png' },
    { frame: 2250, name: 'fixed_frame_2250_scene12_split_grounded.png' },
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

  console.log('All QA test stills rendered successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
