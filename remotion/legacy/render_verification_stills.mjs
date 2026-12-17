import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.resolve(path.dirname(__filename), '..');

async function main() {
  const entryPoint = path.join(__dirname, 'src/index.ts');
  const stillsDir = path.join(__dirname, 'public/john-model-ranking/stills');
  fs.mkdirSync(stillsDir, { recursive: true });

  console.log('Bundling Remotion project for Marlon verification...');
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (progress) => {
      if (progress % 25 === 0) console.log(`Bundle progress: ${progress}%`);
    },
  });

  console.log('Selecting composition JohnModelRankingVideo...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'JohnModelRankingVideo',
  });

  const framesToRender = [
    { frame: 140, name: '01_hook_baseline_callouts.png' },
    { frame: 550, name: '02_tier_c_skin_callout.png' },
    { frame: 920, name: '03_tier_b_jawline_callouts.png' },
    { frame: 1350, name: '04_tier_a_hunter_eyes_callouts.png' },
    { frame: 1750, name: '05_tier_s_peak_model_callouts.png' },
    { frame: 2090, name: '06_summary_tier_glide.png' },
    { frame: 2320, name: '07_outro_potential_ai_cta.png' },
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
    console.log(`Rendered ${output}`);
  }

  console.log('All Marlon verification stills rendered successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
