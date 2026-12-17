import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.resolve(path.dirname(__filename), '..');

async function main() {
  const entryPoint = path.join(__dirname, 'src/index.ts');
  const rendersDir = path.join(__dirname, '../renders');
  fs.mkdirSync(rendersDir, { recursive: true });

  const finalVideoPath = path.join(rendersDir, 'marlon-looksmaxxing-ranking.mp4');

  console.log('Bundling Remotion project for Marlon final render...');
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

  console.log(`Rendering final video to ${finalVideoPath}...`);
  console.log(`Duration: ${composition.durationInFrames} frames @ ${composition.fps} FPS (${(composition.durationInFrames / composition.fps).toFixed(1)}s)`);

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: finalVideoPath,
    onProgress: ({ progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct % 10 === 0) {
        console.log(`Render progress: ${pct}%`);
      }
    },
  });

  console.log(`\n🎉 Final broadcast-ready video rendered successfully to: ${finalVideoPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
