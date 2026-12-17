const fs = require('fs');
const p = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx';
let c = fs.readFileSync(p, 'utf8');

const oldTag = '<g id="arms-group">';
const newTag = '<g id="arms-group" transform={`scale(${chestBreatheScaleX}, ${chestBreatheScaleY}) translateY(${shoulderLiftY}px)`} style={{ transformOrigin: \'320px 480px\' }}>';

if (c.includes(oldTag)) {
  c = c.replace(oldTag, newTag);
  fs.writeFileSync(p, c, 'utf8');
  console.log('arms-group transform added successfully!');
} else {
  console.log('oldTag not found (may already be updated)');
}
