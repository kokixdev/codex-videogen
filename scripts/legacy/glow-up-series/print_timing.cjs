const data = require('../../../remotion/src/glowup30days/glowupDay27Timing.json');
data.segments.forEach(s => console.log(`${s.id}. [${s.startFrame}-${s.endFrame}] (${s.start.toFixed(1)}s-${s.end.toFixed(1)}s): ${s.text}`));
console.log('Total duration:', data.duration, 's, frames:', Math.ceil(data.duration * 30));
