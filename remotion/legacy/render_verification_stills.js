const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const stillsDir = path.join(require('node:path').resolve(__dirname, '..'), 'public/john-model-ranking/stills');
  fs.mkdirSync(stillsDir, { recursive: true });

  console.log('Bundling Remotion project once...');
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
    { frame: 500, name: '02_tier_c_skin_callout.png' },
    { frame: 850, name: '03_tier_b_jawline_callouts.png' },
    { frame: 1180, name: '04_tier_a_hunter_eyes_callouts.png' },
    { frame: 1560, name: '05_tier_s_peak_model_callouts.png' },
    { frame: 1900, name: '06_summary_tier_glide.png' },
    { frame: 2150, name: '07_outro_potential_ai_cta.png' },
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

  console.log('All verification stills rendered successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
