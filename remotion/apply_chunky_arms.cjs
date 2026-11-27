const fs = require('fs');

const filePath = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Target the arms-group block
const startMarker = '<g id="arms-group" transform={`scale(${chestBreatheScaleX}, ${chestBreatheScaleY}) translateY(${shoulderLiftY}px)`} style={{ transformOrigin: \'320px 480px\' }}>';
const endMarker = '{/* 7. SHORT WIDE NECK & DOUBLE CHIN */}';

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not find arm boundaries! start:', startIdx, 'end:', endIdx);
  process.exit(1);
}

console.log('Found boundaries! Replacing arms-group block...');

// Read the replacement snippet from a raw txt file to avoid escaping issues
const replacementSnippet = fs.readFileSync('C:/Users/myoun/Desktop/codex-videogen/remotion/arms_replacement_snippet.txt', 'utf8');

content = content.substring(0, startIdx) + replacementSnippet + '\n        ' + content.substring(endIdx);
fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated CharacterMarlon.tsx with hefty volumetric cartoon arms!');
