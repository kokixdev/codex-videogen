import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const remotionRoot = path.resolve('src/index.ts');
const outDir = path.resolve('public/leonardo-model-ranking/stills');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Bundling Leonardo composition...');
const bundleLocation = await bundle({
  entryPoint: remotionRoot,
});

console.log('Selecting LeonardoModelRankingVideo composition...');
const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: 'LeonardoModelRankingVideo',
});

const frames = [
  { frame: 100, name: '01_hook_baseline_callouts.png' },
  { frame: 750, name: '02_tier_c_skin_callout.png' },
  { frame: 1200, name: '03_tier_b_jawline_callouts.png' },
  { frame: 1650, name: '04_tier_a_hunter_eyes_callouts.png' },
  { frame: 2150, name: '05_tier_s_peak_model_callouts.png' },
  { frame: 2600, name: '06_summary_tier_glide.png' },
  { frame: 2850, name: '07_outro_potential_ai_cta.png' },
];

for (const item of frames) {
  const outPath = path.join(outDir, item.name);
  console.log(`Rendering frame ${item.frame} -> ${item.name}...`);
  await renderStill({
    composition,
    serveUrl: bundleLocation,
    output: outPath,
    frame: item.frame,
  });
  console.log(`Saved: ${outPath}`);
}

console.log('All Leonardo stills rendered successfully!');
