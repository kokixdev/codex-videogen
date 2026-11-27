const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const videoPath = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/episode_01_day_30_glowup.mp4';

console.log('Verifying video file at:', videoPath);
const stat = fs.statSync(videoPath);
console.log(`File size: ${(stat.size / 1024 / 1024).toFixed(2)} MB (${stat.size} bytes)`);

try {
  const probeOutput = execSync(`ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,nb_frames -of json "${videoPath}"`, { encoding: 'utf8' });
  const info = JSON.parse(probeOutput);
  console.log('FFprobe Video Info:');
  console.log(JSON.stringify(info, null, 2));
} catch (e) {
  console.log('ffprobe not available directly or exited with:', e.message);
}
