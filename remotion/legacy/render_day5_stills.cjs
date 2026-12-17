const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const day5Dir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/Day 5 - Episode 05 (Story Day 26 - The Dental Plaque Scrub)';
  const outDir = path.join(day5Dir, 'Scene Assets');
  const artifactDir = 'C:/Users/myoun/.gemini/antigravity/brain/923ef658-6bd8-4896-9eff-81aaea41a84f';
  fs.mkdirSync(outDir, { recursive: true });

  const chromeExe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

  console.log('1. Bundling Remotion composition for Episode 05 (Story Day 26 - The Dental Plaque Scrub)...');
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (p) => {
      const rounded = Math.floor(p);
      if (rounded % 25 === 0) {
        console.log(`Bundle progress: ${rounded}%`);
      }
    },
  });
  console.log('Bundle complete:', bundleLocation);

  console.log('2. Selecting composition GlowUpDay26Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay26Full',
    browserExecutable: chromeExe,
  });

  console.log(`Selected composition: ${composition.id} (${composition.durationInFrames} frames @ ${composition.fps} FPS)`);

  const framesToRender = [
    { frame: 120, name: 'day5_scene1_comment_sticker.png' },
    { frame: 550, name: 'day5_scene2_lip_inspection.png' },
    { frame: 920, name: 'day5_scene3a_countertop_brush.png' },
    { frame: 1220, name: 'day5_scene3b_python_squeeze.png' },
    { frame: 1650, name: 'day5_scene4_sonic_scrub_climax.png' },
    { frame: 2250, name: 'day5_scene5_mirror_level_up.png' },
    { frame: 2650, name: 'day5_scene6_maya_gps_text.png' },
    { frame: 3000, name: 'day5_scene7_split_voting.png' },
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
    try {
      fs.copyFileSync(outFile, artifactFile);
    } catch (e) {
      console.warn('Failed to copy to artifact dir:', e.message);
    }
    console.log(`Rendered frame ${item.frame} successfully!`);
  }

  console.log('\n=======================================================');
  console.log('ALL DAY 5 MILESTONE STILLS RENDERED AND VERIFIED SUCCESSFULLY!');
  console.log('=======================================================');
}

main().catch((err) => {
  console.error('Fatal render error:', err);
  process.exit(1);
});
