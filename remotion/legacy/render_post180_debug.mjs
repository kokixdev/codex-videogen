import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderStill,selectComposition} from '@remotion/renderer';
const here=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entryPoint=path.join(here,'src/index.ts');
const outRoot='C:/Users/myoun/Desktop/codex-videogen/apps/Output';
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const posts=[[180,'PotentialAIPostureMuscles180',7]];
console.log('Starting bundle...');
const serveUrl=await bundle({entryPoint,publicDir:path.join(here,'public'),onProgress:p=>{if(p%10===0||p===100)console.log(`Bundle ${p}%`)}});
console.log(`Bundle resolved at ${serveUrl}`);
for(const [post,id,count] of posts){
 console.log(`Selecting composition for Post ${post}...`);
 const composition=await selectComposition({serveUrl,id,browserExecutable:chrome});
 console.log(`Composition selected, ${composition.durationInFrames} frames.`);
 if(composition.durationInFrames!==count)throw new Error(`Post ${post}: expected ${count}, got ${composition.durationInFrames}`);
 const outDir=path.join(outRoot,`Potential AI Post ${post}`);fs.mkdirSync(outDir,{recursive:true});
 for(let frame=0;frame<count;frame++){
  const output=path.join(outDir,`slide-${String(frame+1).padStart(2,'0')}.png`);
  console.log(`Rendering Post ${post} slide ${frame+1}/${count}...`);
  await renderStill({composition,serveUrl,output,frame,browserExecutable:chrome});
 }
}
console.log('Finished Post 180.');
