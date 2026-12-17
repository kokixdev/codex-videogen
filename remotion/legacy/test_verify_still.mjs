import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.resolve(path.dirname(__filename), '..');

async function main() {
  const remotionRoot = path.resolve(__dirname, 'src/index.ts');
  console.log('Bundling...');
  const bundleLocation = await bundle({ entryPoint: remotionRoot });

  console.log('Selecting PatrickBatemanRankingVideo...');
  const comp = await selectComposition({
    serveUrl: bundleLocation,
    id: 'PatrickBatemanRankingVideo',
  });

  const outStill = path.resolve(__dirname, 'test_bateman_frame200.png');
  console.log(`Rendering still at frame 200 -> ${outStill}...`);
  await renderStill({
    composition: comp,
    serveUrl: bundleLocation,
    output: outStill,
    frame: 200,
  });
  console.log('Still frame 200 rendered successfully!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
