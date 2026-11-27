const fs = require('fs');
const path = require('path');

const baseDir = 'C:/Users/myoun/Desktop/codex-videogen';
const renderedVideo = path.join(baseDir, 'apps/Potential AI/Ready to Post Videos/glowup 30 days/episode_01_day_30_glowup.mp4');

// 1. Copy to day 1/video/
const day1VideoDir = path.join(baseDir, 'day 1/video');
fs.mkdirSync(day1VideoDir, { recursive: true });
const day1Video = path.join(day1VideoDir, 'episode_01_day_30_glowup.mp4');
fs.copyFileSync(renderedVideo, day1Video);
console.log('Copied final video to: ' + day1Video);

// 2. Also replicate to apps/Potential AI/Ready to Post Videos/day 1/
const readyDay1 = path.join(baseDir, 'apps/Potential AI/Ready to Post Videos/day 1');
fs.mkdirSync(readyDay1, { recursive: true });
fs.copyFileSync(renderedVideo, path.join(readyDay1, 'episode_01_day_30_glowup.mp4'));

// Also copy README to Ready to Post Videos/day 1/
const readmeSrc = path.join(baseDir, 'day 1/README.md');
if (fs.existsSync(readmeSrc)) {
  fs.copyFileSync(readmeSrc, path.join(readyDay1, 'README.md'));
}
console.log('Replicated to: ' + readyDay1);

// 3. Update day 1/src/GlowUpDay30FullVideo.tsx to ensure it has the latest version without scan
const mainSrc = path.join(baseDir, 'remotion/src/glowup30days/GlowUpDay30FullVideo.tsx');
fs.copyFileSync(mainSrc, path.join(baseDir, 'day 1/src/GlowUpDay30FullVideo.tsx'));
console.log('Updated day 1/src/GlowUpDay30FullVideo.tsx');

// Stat checks
const s1 = fs.statSync(day1Video);
console.log(`Verified video in day 1: ${(s1.size / (1024 * 1024)).toFixed(2)} MB`);
