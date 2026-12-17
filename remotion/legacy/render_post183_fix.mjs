import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderStill,selectComposition} from '@remotion/renderer';
const here=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stage=path.join(here,'public-render-final-180-184');
const entryPoint=path.join(here,'src/index.ts');
const outRoot='C:/Users/myoun/Desktop/codex-videogen/apps/Output';
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
console.log('Rebundling corrected Post 183 with its guide images enabled...');
const serveUrl=await bundle({entryPoint,publicDir:stage,onProgress:p=>{if(p%20===0||p===100)console.log(`Bundle ${p}%`)}});
console.log('Bundle ready, selecting Post 183.');
const composition=await selectComposition({serveUrl,id:'PotentialAIForwardHeadPosture183',browserExecutable:chrome});
if(composition.durationInFrames!==8)throw new Error(`Expected 8 slides, got ${composition.durationInFrames}`);
const outDir=path.join(outRoot,'Potential AI Post 183');
for(let frame=0;frame<8;frame++){
 const output=path.join(outDir,`slide-${String(frame+1).padStart(2,'0')}.png`);
 await renderStill({composition,serveUrl,output,frame,browserExecutable:chrome});
 console.log(`Post 183 slide ${frame+1}/8`);
}
console.log('Post 183 fully rerendered with interior illustrations.');
