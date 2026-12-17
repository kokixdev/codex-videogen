const fs = require('fs');
const content = fs.readFileSync('C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/GlowUpDay28FullVideo.tsx', 'utf8');
const lines = content.split('\n');
console.log(lines.slice(245, 280).join('\n'));
