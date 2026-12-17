import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const __dirname=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entryPoint=path.join(__dirname,'src/index.ts');
const outRoot='C:/Users/myoun/Desktop/codex-videogen/apps/Output';
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const posts=[
[156,'PotentialAIEyebrowDesignCarousel156',12],
[157,'PotentialAIForwardGrowthCarousel157',9],
[163,'PotentialAIInsulinFaceCarousel163',9],
[168,'PotentialAIBoneStructureCarousel168',13],
[180,'PotentialAIPostureMuscles180',7],
[181,'PotentialAIThreePostureHabits181',5],
[182,'PotentialAIRoundedShoulders182',8],
[183,'PotentialAIForwardHeadPosture183',8],
[184,'PotentialAIPostureMistakes184',7],
];
console.log('Bundling Remotion with post-specific Potential AI assets...');
const serveUrl=await bundle({entryPoint,publicDir:path.join(__dirname,'public'),onProgress:p=>{if(p%20===0||p===100)console.log(`Bundle ${p}%`)}});
for(const [post,id,count] of posts){
 const composition=await selectComposition({serveUrl,id,browserExecutable:chrome});
 if(composition.durationInFrames!==count)throw new Error(`Post ${post}: expected ${count} frames, got ${composition.durationInFrames}`);
 const outDir=path.join(outRoot,`Potential AI Post ${post}`);
 fs.mkdirSync(outDir,{recursive:true});
 console.log(`Rendering Post ${post} (${count} stills)...`);
 for(let frame=0;frame<count;frame++){
  const output=path.join(outDir,`slide-${String(frame+1).padStart(2,'0')}.png`);
  await renderStill({composition,serveUrl,output,frame,browserExecutable:chrome});
  console.log(`Rendered Post ${post} slide ${frame+1}/${count}`);
 }
}
console.log('Finished all affected stills.');
