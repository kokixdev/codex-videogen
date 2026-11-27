const { execSync } = require('child_process');

const src = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Inspiration/glowup-30days/stills/frame_009.png';
const out = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/qa_inspection/insp_crop_009.png';

try {
  execSync(`ffmpeg -y -i "${src}" -filter:v "crop=360:400:110:350" "${out}"`);
  console.log('Cropped successfully!');
} catch (e) {
  console.error('ffmpeg crop error:', e.message);
}
