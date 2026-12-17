import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const remotionRoot = path.resolve('src/index.ts');
const outDir = path.resolve('public/marlon-streamer-ranking/stills');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Bundling Marlon Streamer composition...');
const bundleLocation = await bundle({
  entryPoint: remotionRoot,
});

console.log('Selecting MarlonStreamerRankingVideo composition...');
const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: 'MarlonStreamerRankingVideo',
});

const frames = [
  { frame: 100, name: '01_hook_baseline_callouts.png' },
  { frame: 750, name: '02_tier_c_skin_callout.png' },
  { frame: 1250, name: '03_tier_b_jawline_callouts.png' },
  { frame: 1700, name: '04_tier_a_hunter_eyes_callouts.png' },
  { frame: 2200, name: '05_tier_s_peak_model_callouts.png' },
  { frame: 2650, name: '06_summary_tier_glide.png' },
  { frame: 2900, name: '07_outro_potential_ai_cta.png' },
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

console.log('All Marlon Streamer stills rendered successfully!');
