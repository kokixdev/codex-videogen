import { createRequire } from 'node:module';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const projectRoot = path.resolve(path.dirname(__filename), '../../..');
const require = createRequire(path.join(projectRoot, 'remotion/package.json'));
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const remotionRoot = path.resolve(projectRoot, 'remotion/src/index.ts');
  const stillsDir = path.resolve(projectRoot, 'remotion/public/captain-america-ranking/stills');
  fs.mkdirSync(stillsDir, { recursive: true });

  console.log('1. Bundling...');
  const bundleLocation = await bundle({ entryPoint: remotionRoot });

  console.log('2. Selecting composition...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'CaptainAmericaRankingVideo',
  });

  console.log(`Composition duration: ${composition.durationInFrames} frames`);

  const timingData = JSON.parse(fs.readFileSync('remotion/src/captain_americaRankingTiming.json', 'utf8'));
  const scenes = timingData.scenes;

  const stillsFrames = [
    { name: '01_hook_baseline_callouts.png', frame: 120 },
    { name: '02_tier_c_skin_callout.png', frame: scenes.find(s => s.tier === 'C').start + 60 },
    { name: '03_tier_b_jawline_callouts.png', frame: scenes.find(s => s.tier === 'B').start + 60 },
    { name: '04_tier_a_hunter_eyes_callouts.png', frame: scenes.find(s => s.tier === 'A').start + 60 },
    { name: '05_tier_s_peak_model_callouts.png', frame: scenes.find(s => s.tier === 'S').start + 60 },
  ];

  for (const sf of stillsFrames) {
    const stillOut = path.join(stillsDir, sf.name);
    console.log(`Extracting ${sf.name} at frame ${sf.frame}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: stillOut,
      frame: sf.frame,
    });
  }

  console.log('All test stills extracted successfully!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
