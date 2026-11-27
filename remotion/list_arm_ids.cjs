const fs = require('fs');
const content = fs.readFileSync('C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx', 'utf8');
const armMatches = content.match(/id="[^"]*arm[^"]*"/g);
console.log('Arm IDs:', armMatches);
