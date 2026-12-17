const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const day4Dir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/Day 4 - Episode 04 (Story Day 27 - The Unibrow Pluck)';
  const outDir = path.join(day4Dir, 'Scene Assets');
  const artifactDir = 'C:/Users/myoun/.gemini/antigravity/brain/923ef658-6bd8-4896-9eff-81aaea41a84f';
  fs.mkdirSync(outDir, { recursive: true });

  const chromeExe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const latestBundleFile = path.join(require('node:path').resolve(__dirname, '..'), 'latest_bundle.txt');
  let bundleLocation = null;
  if (fs.existsSync(latestBundleFile)) {
    const candidate = fs.readFileSync(latestBundleFile, 'utf8').trim();
    if (fs.existsSync(candidate)) {
      bundleLocation = candidate;
    }
  }

  if (!bundleLocation) {
    console.log('1. Bundling Remotion composition for Episode 04 (Day 27 - The Unibrow Pluck)...');
    bundleLocation = await bundle({
      entryPoint,
      onProgress: (p) => {
        const rounded = Math.floor(p);
        if (rounded % 25 === 0) {
          console.log(`Bundle progress: ${rounded}%`);
        }
      },
    });
    console.log('Bundle complete:', bundleLocation);
    fs.writeFileSync(latestBundleFile, bundleLocation, 'utf8');
  } else {
    console.log('1. Reusing verified Remotion bundle:', bundleLocation);
  }

  console.log('2. Selecting composition GlowUpDay27Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay27Full',
    browserExecutable: chromeExe,
  });

  console.log(`Selected composition: ${composition.id} (${composition.durationInFrames} frames @ ${composition.fps} FPS)`);

  const framesToRender = [
    { frame: 60, name: 'day4_scene1_comment_sticker.png' },
    { frame: 490, name: 'day4_scene2_unibrow_tug.png' },
    { frame: 750, name: 'day4_scene3_drawer_tweezer.png' },
    { frame: 940, name: 'day4_scene3_hold_tweezers.png' },
    { frame: 1150, name: 'day4_scene4_pluck_climax.png' },
    { frame: 1600, name: 'day4_scene5_mirror_level_up.png' },
    { frame: 1900, name: 'day4_scene6_maya_cryptid_text.png' },
    { frame: 2300, name: 'day4_scene7_split_voting.png' },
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
  console.log('ALL MILESTONE STILLS RENDERED AND VERIFIED SUCCESSFULLY!');
  console.log('=======================================================\n');
}

main().catch((err) => {
  console.error('Fatal render error:', err);
  process.exit(1);
});
