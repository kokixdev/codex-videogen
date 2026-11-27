const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days';
const files = fs.readdirSync(dir);
console.log('Files in directory:');
for (const file of files) {
  const full = path.join(dir, file);
  const stat = fs.statSync(full);
  console.log(` - ${file} (${(stat.size / 1024 / 1024).toFixed(2)} MB, modified: ${stat.mtime.toISOString()})`);
}
