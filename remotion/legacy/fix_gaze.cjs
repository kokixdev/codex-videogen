const fs = require('fs');
const path = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx';

let content = fs.readFileSync(path, 'utf8');

const oldGazeBlock = `          {/* Sclera & Pupils with Blink & Live Gaze */}
          {(() => {
            const isDrinking = expression === 'drinking';
            const curGazeX = isDrinking ? -3 : gazeShiftX;
            const curGazeY = isDrinking ? 4.5 : gazeShiftY;
            const curScaleY = expression === 'blush' ? 0.08 : isDrinking ? 0.65 : blinkScaleY;
            return (
              <>
                <g transform={\`scale(1, \${curScaleY})\`} style={{ transformOrigin: '288px 296px' }}>
                  <ellipse cx="288" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={290 + curGazeX} cy={294 + curGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={293 + curGazeX} cy={291 + curGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>

                <g transform={\`scale(1, \${curScaleY})\`} style={{ transformOrigin: '352px 296px' }}>
                  <ellipse cx="352" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={350 + curGazeX} cy={294 + curGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={353 + curGazeX} cy={291 + curGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>
              </>
            );
          })()}`;

const newGazeBlock = `          {/* Sclera & Pupils with Blink & Live Gaze */}
          {(() => {
            const isDrinking = expression === 'drinking';
            const eyeGazeX = isDrinking ? -3 : curGazeX;
            const eyeGazeY = isDrinking ? 4.5 : curGazeY;
            const eyeScaleY = expression === 'blush' ? 0.08 : isDrinking ? 0.65 : curScaleY;
            return (
              <>
                <g transform={\`scale(1, \${eyeScaleY})\`} style={{ transformOrigin: '288px 296px' }}>
                  <ellipse cx="288" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={290 + eyeGazeX} cy={294 + eyeGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={293 + eyeGazeX} cy={291 + eyeGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>

                <g transform={\`scale(1, \${eyeScaleY})\`} style={{ transformOrigin: '352px 296px' }}>
                  <ellipse cx="352" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={350 + eyeGazeX} cy={294 + eyeGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={353 + eyeGazeX} cy={291 + eyeGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>
              </>
            );
          })()}`;

// Normalize line endings for replacement
const normalize = (s) => s.replace(/\r\n/g, '\n');

if (normalize(content).includes(normalize(oldGazeBlock))) {
  content = normalize(content).replace(normalize(oldGazeBlock), normalize(newGazeBlock));
  fs.writeFileSync(path, content, 'utf8');
  console.log('Successfully updated gaze block!');
} else {
  console.error('Target gaze block not found in file!');
}
