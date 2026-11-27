const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days';
const target = path.join(dir, 'episode_01_day_30_glowup.mp4');
const inProgressFiles = fs.readdirSync(dir).filter(f => f.includes('.remotion-in-progress'));

console.log('In-progress files found:', inProgressFiles);

if (inProgressFiles.length === 0) {
  console.log('No in-progress files found!');
  process.exit(1);
}

// Find the latest in-progress file
const latestFile = inProgressFiles
  .map(f => ({ name: f, time: fs.statSync(path.join(dir, f)).mtime.getTime() }))
  .sort((a, b) => b.time - a.time)[0].name;

const source = path.join(dir, latestFile);
console.log(`Source file: ${source} (${(fs.statSync(source).size / 1024 / 1024).toFixed(2)} MB)`);

// If target exists, try to remove or backup
if (fs.existsSync(target)) {
  const backup = path.join(dir, `episode_01_day_30_glowup_prev_${Date.now()}.mp4.bak`);
  try {
    fs.unlinkSync(target);
    console.log('Unlinked existing target file successfully.');
  } catch (err) {
    console.warn('Could not unlink directly (might be open), attempting rename to backup:', err.message);
    try {
      fs.renameSync(target, backup);
      console.log('Renamed old target to backup successfully.');
    } catch (err2) {
      console.error('Failed to move existing target:', err2.message);
    }
  }
}

// Copy file
try {
  fs.copyFileSync(source, target);
  console.log(`Copied ${latestFile} to episode_01_day_30_glowup.mp4 successfully!`);
  const finalStat = fs.statSync(target);
  console.log(`Target file verified: ${(finalStat.size / 1024 / 1024).toFixed(2)} MB`);
  
  // Clean up source file
  try {
    fs.unlinkSync(source);
    console.log('Cleaned up in-progress temp file.');
  } catch (e) {
    console.log('Temp file clean up notice:', e.message);
  }
} catch (copyErr) {
  console.error('Copy failed:', copyErr.message);
  process.exit(1);
}
