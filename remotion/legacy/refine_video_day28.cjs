const fs = require('fs');
const path = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/GlowUpDay28FullVideo.tsx';

let content = fs.readFileSync(path, 'utf8');

// Update caption visibility
content = content.replace(
  '<KineticCaptionsDay28 />',
  '{frame < 1727 && <KineticCaptionsDay28 />}'
);

fs.writeFileSync(path, content, 'utf8');
console.log('Updated KineticCaptionsDay28 visibility for Scene 7!');
