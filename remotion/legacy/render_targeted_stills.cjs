const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const outDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/Day 3 - Episode 03 (Story Day 28 - The Deodorant)/Scene Assets';
  const chromeExe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

  console.log('Bundling composition...');
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (p) => {
      if (p % 20 === 0 || p === 100) console.log(`Bundle progress: ${p}%`);
    }
  });

  console.log('Selecting composition GlowUpDay28Full with local Chrome...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay28Full',
    browserExecutable: chromeExe,
  });

  const frames = [
    { frame: 240, name: 'scene2_sniff_recoil.png' },
    { frame: 360, name: 'scene2_pinch_nose.png' },
    { frame: 900, name: 'scene4_apply_deodorant.png' },
  ];

  for (const item of frames) {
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

  console.log('Done rendering targeted stills!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
