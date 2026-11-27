const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Inspiration/glowup-30days/stills';
if (fs.existsSync(dir)) {
  const files = fs.readdirSync(dir);
  console.log('Stills found:', files.length);
  console.log(files.slice(0, 30));
} else {
  console.log('Directory does not exist:', dir);
}
