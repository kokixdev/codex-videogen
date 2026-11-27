const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days';
const dstDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/Day 3 - Episode 03 (Story Day 28 - The Deodorant)/src';

fs.mkdirSync(dstDir, { recursive: true });

const filesToSync = [
  'CharacterMarlon.tsx',
  'DeodorantScene.tsx',
  'GlowUpHUD.tsx',
  'CommentStickerDay28.tsx',
  'PhoneChatSceneDay28.tsx',
  'SplitVotingSceneDay28.tsx',
  'KineticCaptionsDay28.tsx',
  'GlowUpDay28FullVideo.tsx',
  'glowupDay28Timing.json',
];

filesToSync.forEach((file) => {
  const s = path.join(srcDir, file);
  const d = path.join(dstDir, file);
  if (fs.existsSync(s)) {
    fs.copyFileSync(s, d);
    console.log(`Copied ${file} to Day 3 src/`);
  } else {
    console.log(`Warning: ${file} not found in ${srcDir}`);
  }
});
