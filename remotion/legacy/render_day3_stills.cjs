const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const outDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/Day 3 - Episode 03 (Story Day 28 - The Deodorant)/Scene Assets';
  fs.mkdirSync(outDir, { recursive: true });

  const chromeExe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

  console.log('Bundling composition for Day 3 Stills...');
  const bundleLocation = await bundle({ entryPoint });

  console.log('Selecting composition GlowUpDay28Full with local Chrome...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay28Full',
    browserExecutable: chromeExe,
  });

  const framesToRender = [
    { frame: 30, name: 'scene1_comment_sticker.png' },
    { frame: 240, name: 'scene2_sniff_recoil.png' },
    { frame: 360, name: 'scene2_pinch_nose.png' },
    { frame: 520, name: 'scene3_sink_excavation.png' },
    { frame: 700, name: 'scene3_old_spice_stick.png' },
    { frame: 900, name: 'scene4_apply_deodorant.png' },
    { frame: 1080, name: 'scene4_fly_frozen_drop.png' },
    { frame: 1320, name: 'scene5_mirror_level_up.png' },
    { frame: 1560, name: 'scene6_maya_text_warning.png' },
    { frame: 1850, name: 'scene7_split_voting_dilemma.png' },
  ];

  for (const item of framesToRender) {
    const outFile = path.join(outDir, item.name);
    console.log(`Rendering frame ${item.frame} -> ${item.name}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: outFile,
      frame: item.frame,
      browserExecutable: chromeExe,
    });
  }

  console.log('All Day 3 milestone stills rendered successfully!');
}

main().catch((err) => {
  console.error('Error rendering Day 3 stills:', err);
  process.exit(1);
});
