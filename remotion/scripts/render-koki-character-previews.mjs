import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const scriptPath = fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptPath);
const remotionRoot = path.resolve(scriptDir, '..');
const entryPoint = path.join(remotionRoot, 'src', 'koki30days', 'entry.tsx');
const outputDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/30 day koki looksmax/renders';
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const variantJobs = [
  {id: 'KokiConceptCozy', file: 'koki-option-01-cozy.png'},
  {id: 'KokiConceptLanky', file: 'koki-option-02-lanky.png'},
  {id: 'KokiConceptSporty', file: 'koki-option-03-sporty.png'},
  {id: 'KokiConceptCreative', file: 'koki-option-04-creative.png'},
  {id: 'KokiConceptStreet', file: 'koki-option-05-streetwear.png'},
];
const sportyOnly = process.argv.includes('--sporty-only');
const jobsToRender = sportyOnly ? [variantJobs[2]] : variantJobs;

fs.mkdirSync(outputDir, {recursive: true});
console.log('Bundling the Koki Remotion compositions...');
const serveUrl = await bundle({
  entryPoint,
  onProgress: (progress) => {
    if (progress % 20 === 0) console.log('Bundle progress: ' + progress + '%');
  },
});

if (!process.argv.includes('--gallery-only')) {
for (const job of jobsToRender) {
  console.log('Selecting ' + job.id + '...');
  const composition = await selectComposition({
    serveUrl,
    id: job.id,
    browserExecutable: chrome,
  });
  console.log('Composition selected.');
  const output = path.join(outputDir, job.file);
  console.log('Rendering ' + job.id + ' to ' + output);
  await renderStill({
    composition,
    serveUrl,
    output,
    frame: 110,
    browserExecutable: chrome,
  });
}


}
if (!process.argv.includes('--gallery-only')) {
  const renderedSporty = path.join(outputDir, 'koki-option-03-sporty.png');
  const canonicalImage = path.resolve(outputDir, '..', 'characters', 'koki-canonical-sporty.png');
  fs.copyFileSync(renderedSporty, canonicalImage);
  console.log('Updated canonical Koki reference at ' + canonicalImage);
}
if (sportyOnly) {
  process.exit(0);
}
const gallery = await selectComposition({
  serveUrl,
  id: 'KokiCharacterGallery',
  browserExecutable: chrome,
});
const galleryStill = path.join(outputDir, 'koki-character-gallery.png');
console.log('Rendering gallery still...');
await renderStill({
  composition: gallery,
  serveUrl,
  output: galleryStill,
  frame: 110,
  browserExecutable: chrome,
});

const galleryVideo = path.join(outputDir, 'koki-character-gallery.mp4');
let lastPercent = -1;
console.log('Rendering the animated character gallery...');
await renderMedia({
  composition: gallery,
  serveUrl,
  codec: 'h264',
  outputLocation: galleryVideo,
  muted: true,
  browserExecutable: chrome,
  concurrency: 2,
  imageFormat: 'jpeg',
  jpegQuality: 95,
  onProgress: ({progress}) => {
    const percent = Math.floor(progress * 100);
    if (percent % 10 === 0 && percent !== lastPercent) {
      lastPercent = percent;
      console.log('Video render: ' + percent + '%');
    }
  },
});

console.log('Koki character previews are ready in ' + outputDir);
process.exit(0);


