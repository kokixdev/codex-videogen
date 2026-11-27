const path = require('path');
const fs = require('fs');
const { bundle } = require('C:/Users/myoun/Desktop/codex-videogen/remotion/node_modules/@remotion/bundler');
const { renderStill, selectComposition } = require('C:/Users/myoun/Desktop/codex-videogen/remotion/node_modules/@remotion/renderer');

async function main() {
  const entryPoint = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/index.ts';
  const outDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/Day 3 - Episode 03 (Story Day 28 - The Deodorant)/Scene Assets';
  const artifactDir = 'C:/Users/myoun/.gemini/antigravity/brain/923ef658-6bd8-4896-9eff-81aaea41a84f';
  fs.mkdirSync(outDir, { recursive: true });

  const chromeExe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

  console.log('Bundling Remotion composition...');
  let lastProgress = -1;
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (p) => {
      const rounded = Math.floor(p);
      if (rounded % 25 === 0 && rounded !== lastProgress) {
        lastProgress = rounded;
        console.log(`Bundle progress: ${rounded}%`);
      }
    },
  });
  console.log('Bundle complete:', bundleLocation);

  console.log('Selecting composition GlowUpDay28Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay28Full',
    browserExecutable: chromeExe,
  });

  const framesToRender = [
    { frame: 30, name: 'scene1_comment_sticker.png' },
    { frame: 240, name: 'scene2_sniff_armpit.png' },
    { frame: 360, name: 'scene2_pinch_nose.png' },
    { frame: 510, name: 'scene3_sink_excavation.png' },
    { frame: 550, name: 'scene3_relic_found.png' },
    { frame: 580, name: 'scene3_hold_relic.png' },
    { frame: 700, name: 'scene3_old_spice_stick.png' },
    { frame: 900, name: 'scene4_apply_deodorant.png' },
    { frame: 1080, name: 'scene4_fly_frozen_drop.png' },
    { frame: 1320, name: 'scene5_mirror_level_up.png' },
    { frame: 1560, name: 'scene6_maya_text_warning.png' },
    { frame: 1850, name: 'scene7_split_voting_dilemma.png' },
  ];

  for (const item of framesToRender) {
    const outFile = path.join(outDir, item.name);
    const artifactFile = path.join(artifactDir, item.name);
    console.log(`Rendering frame ${item.frame} (${item.name})...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: outFile,
      frame: item.frame,
      browserExecutable: chromeExe,
    });
    // Copy to artifact directory for immediate viewing
    try {
      fs.copyFileSync(outFile, artifactFile);
    } catch (e) {
      console.warn('Failed to copy to artifact dir:', e.message);
    }
    console.log(`Rendered frame ${item.frame} successfully!`);
  }

  console.log('ALL MILESTONE STILLS RENDERED AND COPIED SUCCESSFULLY!');
}

main().catch((err) => {
  console.error('Fatal render error:', err);
  process.exit(1);
});
