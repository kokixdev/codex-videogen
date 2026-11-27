const fs = require('fs');
const p = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/Root.tsx';
let c = fs.readFileSync(p, 'utf8');

const isCrlf = c.includes('\r\n');
const nl = isCrlf ? '\r\n' : '\n';

const targetImport = "import { GlowUpDay29FullVideo } from './glowup30days/GlowUpDay29FullVideo';";
const newImport = `import { GlowUpDay29FullVideo } from './glowup30days/GlowUpDay29FullVideo';${nl}import { GlowUpDay28FullVideo } from './glowup30days/GlowUpDay28FullVideo';`;

if (c.includes(targetImport) && !c.includes('GlowUpDay28FullVideo')) {
  c = c.replace(targetImport, newImport);
}

const targetComp = `    <Composition${nl}      id="GlowUpDay29Full"`;
const newComp = `    <Composition${nl}      id="GlowUpDay28Full"${nl}      component={GlowUpDay28FullVideo}${nl}      durationInFrames={1980}${nl}      fps={30}${nl}      width={1080}${nl}      height={1920}${nl}    />${nl}    <Composition${nl}      id="GlowUpDay29Full"`;

if (c.includes(targetComp)) {
  c = c.replace(targetComp, newComp);
  fs.writeFileSync(p, c, 'utf8');
  console.log('Successfully registered GlowUpDay28Full in Root.tsx!');
} else {
  console.log('Target composition not found');
}
