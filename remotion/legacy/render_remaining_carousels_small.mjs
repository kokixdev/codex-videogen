import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderStill,selectComposition} from '@remotion/renderer';
const here=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stage=path.join(here,'public-render-final-180-184');
const source=path.join(here,'public');
for(const n of [180,181,182,183,184]){
 const dir=`potential-ai-post${n}`;
 fs.cpSync(path.join(source,dir),path.join(stage,dir),{recursive:true,force:true});
}
const entryPoint=path.join(here,'src/index.ts');
const outRoot='C:/Users/myoun/Desktop/codex-videogen/apps/Output';
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const posts=[[180,'PotentialAIPostureMuscles180',7],[181,'PotentialAIThreePostureHabits181',5],[182,'PotentialAIRoundedShoulders182',8],[183,'PotentialAIForwardHeadPosture183',8],[184,'PotentialAIPostureMistakes184',7]];
console.log('Bundling only the Post 180-184 asset folders...');
const serveUrl=await bundle({entryPoint,publicDir:stage,onProgress:p=>{if(p%20===0||p===100)console.log(`Bundle ${p}%`)}});
console.log(`Bundle ready: ${serveUrl}`);
for(const [post,id,count] of posts){
 console.log(`Selecting Post ${post}...`);
 const composition=await selectComposition({serveUrl,id,browserExecutable:chrome});
 if(composition.durationInFrames!==count)throw new Error(`Post ${post}: expected ${count}, got ${composition.durationInFrames}`);
 const outDir=path.join(outRoot,`Potential AI Post ${post}`);fs.mkdirSync(outDir,{recursive:true});
 for(let frame=0;frame<count;frame++){
  const output=path.join(outDir,`slide-${String(frame+1).padStart(2,'0')}.png`);
  await renderStill({composition,serveUrl,output,frame,browserExecutable:chrome});
  console.log(`Post ${post} slide ${frame+1}/${count}`);
 }
}
console.log('Finished Posts 180-184.');
