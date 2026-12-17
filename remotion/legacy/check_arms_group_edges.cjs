const fs = require('fs');
const content = fs.readFileSync('C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx', 'utf8');
const lines = content.split('\n');
console.log('Lines 865 to 885:');
console.log(lines.slice(865, 885).join('\n'));
console.log('---');
console.log('Lines 1315 to 1335:');
console.log(lines.slice(1315, 1335).join('\n'));
