import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderStill,selectComposition} from '@remotion/renderer';
const here=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stage=path.join(here,'public-render-final-180-184');
const entryPoint=path.join(here,'src/index.ts');
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const out='C:/Users/myoun/Desktop/codex-videogen/apps/Output';
const jobs=[['PotentialAIPostureMuscles180',180,7,[4]],['PotentialAIForwardHeadPosture183',183,8,[1,4,5]]];
console.log('Bundling the final Post 180 and 183 fixes...');
const serveUrl=await bundle({entryPoint,publicDir:stage,onProgress:p=>{if(p%20===0||p===100)console.log(`Bundle ${p}%`)}});
for(const [id,post,count,frames] of jobs){
 console.log(`Selecting Post ${post}...`);
 const composition=await selectComposition({serveUrl,id,browserExecutable:chrome,timeoutInMilliseconds:180000});
 if(composition.durationInFrames!==count)throw new Error(`Post ${post}: expected ${count}, got ${composition.durationInFrames}`);
 for(const frame of frames){
  const output=path.join(out,`Potential AI Post ${post}`,`slide-${String(frame+1).padStart(2,'0')}.png`);
  await renderStill({composition,serveUrl,output,frame,browserExecutable:chrome,timeoutInMilliseconds:180000});
  console.log(`Updated Post ${post} slide ${frame+1}`);
 }
}
console.log('Final Post 180 and 183 slides updated.');
