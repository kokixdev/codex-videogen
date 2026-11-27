const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days';
const dstDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/Day 2 - Episode 02 (Story Day 29 - The Shower)/src';

fs.mkdirSync(dstDir, { recursive: true });

['CharacterMarlon.tsx', 'GlowUpDay29FullVideo.tsx'].forEach((file) => {
  const s = path.join(srcDir, file);
  const d = path.join(dstDir, file);
  fs.copyFileSync(s, d);
  console.log(`Copied ${file} to ${dstDir}`);
});
