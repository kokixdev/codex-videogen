const fs = require('fs');
const content = fs.readFileSync('src/glowup30days/CharacterMarlon.tsx', 'utf8');
const headIdx = content.indexOf('id="head-group"');
const lines = content.substring(headIdx).split('\n');
for (let i = 520; i < 535; i++) {
  console.log(`${i}: ${lines[i]}`);
}
