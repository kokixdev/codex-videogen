const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const outDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/Day 2 - Episode 02 (Story Day 29 - The Shower)/Scene Assets';
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Bundling composition...');
  const bundleLocation = await bundle({ entryPoint });

  console.log('Selecting composition GlowUpDay29Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay29Full',
  });

  const framesToRender = [
    { frame: 40, name: 'improved_01_point_sticker.png' },
    { frame: 150, name: 'improved_02_sniff_armpit.png' },
    { frame: 200, name: 'improved_03_pinch_nose_gag.png' },
    { frame: 280, name: 'improved_04_shivering_knees.png' },
    { frame: 400, name: 'improved_05_touch_curtain.png' },
    { frame: 480, name: 'improved_06_swat_flies.png' },
    { frame: 600, name: 'improved_07_pull_rigid_shirt.png' },
    { frame: 820, name: 'improved_08_socks_stay_on.png' },
    { frame: 1150, name: 'improved_09_18in1_motor_oil.png' },
    { frame: 1280, name: 'improved_10_irish_spring_fossil.png' },
    { frame: 1700, name: 'improved_11_shower_stream.png' },
    { frame: 2040, name: 'improved_12_exhaust_fan_dying.png' },
    { frame: 2250, name: 'improved_13_clean_towel_reflection.png' },
  ];

  for (const item of framesToRender) {
    const outFile = path.join(outDir, item.name);
    console.log(`Rendering frame ${item.frame} -> ${item.name}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: outFile,
      frame: item.frame,
    });
  }

  console.log('All milestone frames rendered successfully!');
}

main().catch((err) => {
  console.error('Error rendering stills:', err);
  process.exit(1);
});
