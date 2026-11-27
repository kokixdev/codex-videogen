const fs = require('fs');
const content = fs.readFileSync('src/glowup30days/CharacterMarlon.tsx', 'utf8');
const headIdx = content.indexOf('id="head-group"');
console.log('headIdx:', headIdx);
const lines = content.substring(headIdx).split('\n');
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('{/*')) {
    console.log('Line', i, lines[i]);
  }
}
