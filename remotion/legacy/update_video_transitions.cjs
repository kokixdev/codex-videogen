const fs = require('fs');
const path = require('path');

// -------------------------------------------------------------
// 1. UPDATE GlowUpDay29FullVideo.tsx with continuous camera & stable position
// -------------------------------------------------------------
const videoPath = path.resolve(require('node:path').resolve(__dirname, '..'), 'src/glowup30days/GlowUpDay29FullVideo.tsx');
let videoContent = fs.readFileSync(videoPath, 'utf8');

// Replace Camera Controller block
const cameraStartMarker = '  // -------------------------------------------------------------\n  // CAMERA CONTROLLER: Continuous, smooth easing with NO jumps\n  // -------------------------------------------------------------';
const cameraEndMarker = '  // -------------------------------------------------------------\n  // TIMING TRIGGERS & VALUES';

const cameraStartIndex = videoContent.indexOf(cameraStartMarker);
const cameraEndIndex = videoContent.indexOf(cameraEndMarker);

if (cameraStartIndex === -1 || cameraEndIndex === -1) {
  console.error('Could not find camera controller markers in GlowUpDay29FullVideo.tsx');
} else {
  const newCameraController = `  // -------------------------------------------------------------
  // CAMERA CONTROLLER: Continuous, smooth easing with ZERO sudden jumps
  // -------------------------------------------------------------
  let cameraScale = 1.0;
  let cameraTranslateX = 0;
  let cameraTranslateY = 0;

  if (frame < 540) {
    // SCENE 1: TUB STANDOFF & COMMENT STICKER (Frames 0 - 540)
    // f0-40: Wide shot (Comment sticker pops in with spring)
    // f40-180: Gentle breathing push-in toward Marlon as he points and waves
    // f180-325: Smooth cinematic push-in on sniffing armpit
    // f325-520: Medium shot on shivering & touching curtain
    // f520-540: Smooth transition into Scene 2
    if (frame < 40) {
      cameraScale = 1.0;
      cameraTranslateY = 0;
    } else if (frame < 180) {
      cameraScale = interpolate(frame, [40, 180], [1.0, 1.06], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [40, 180], [0, -12], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 325) {
      cameraScale = interpolate(frame, [180, 325], [1.06, 1.15], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [180, 325], [-12, -35], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 520) {
      cameraScale = 1.15;
      cameraTranslateY = -35;
    } else {
      cameraScale = interpolate(frame, [520, 540], [1.15, 1.18], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [520, 540], [-35, -40], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else if (frame >= 540 && frame < 1030) {
    // SCENE 2: CRUNCHY T-SHIRT & SOCKS (Frames 540 - 1030)
    // Seamless match from Scene 1 at frame 540: scale 1.18, translateY -40
    if (frame < 760) {
      cameraScale = 1.18;
      cameraTranslateY = -40;
    } else if (frame < 870) {
      // Smooth tilt down to tube socks
      cameraScale = interpolate(frame, [760, 870], [1.18, 1.10], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [760, 870], [-40, 75], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 980) {
      // Tilt back up to Marlon's face & the 3 flies
      cameraScale = interpolate(frame, [870, 980], [1.10, 1.18], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [870, 980], [75, -30], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else {
      // Smooth cinematic pan toward shower ledge artifacts
      cameraScale = interpolate(frame, [980, 1030], [1.18, 1.20], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [980, 1030], [0, 60], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [980, 1030], [-30, -60], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else if (frame >= 1030 && frame < 1530) {
    // SCENE 3: SHOWER LEDGE ARTIFACTS (Frames 1030 - 1530)
    // Seamless match from Scene 2 at frame 1030: scale 1.20, translateX 60, translateY -60
    if (frame < 1220) {
      cameraScale = 1.20;
      cameraTranslateX = 60;
      cameraTranslateY = -60;
    } else if (frame < 1280) {
      // Smooth pan from 18-in-1 bottle over to petrified Irish Spring fossil
      cameraScale = interpolate(frame, [1220, 1280], [1.20, 1.25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1220, 1280], [60, -90], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1220, 1280], [-60, -40], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 1340) {
      cameraScale = 1.25;
      cameraTranslateX = -90;
      cameraTranslateY = -40;
    } else if (frame < 1400) {
      // Smooth pan to loofah
      cameraScale = interpolate(frame, [1340, 1400], [1.25, 1.22], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1340, 1400], [-90, 0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1340, 1400], [-40, -25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 1460) {
      cameraScale = 1.22;
      cameraTranslateX = 0;
      cameraTranslateY = -25;
    } else if (frame < 1505) {
      // Smooth pan to screeching faucet knob
      cameraScale = interpolate(frame, [1460, 1505], [1.22, 1.26], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1460, 1505], [0, -65], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1460, 1505], [-25, -50], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else {
      // Smooth pan back to center as shower turns on
      cameraScale = interpolate(frame, [1505, 1530], [1.26, 1.15], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1505, 1530], [-65, 0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1505, 1530], [-50, -30], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else if (frame >= 1530 && frame < 2085) {
    // SCENE 4: SHOWER STREAM & FAN DEATH (Frames 1530 - 2085)
    // Seamless match from Scene 3 at frame 1530: scale 1.15, translateX 0, translateY -30
    if (frame < 1750) {
      cameraScale = 1.15;
      cameraTranslateY = -30;
    } else if (frame < 1840) {
      // Smooth cinematic tilt down to sediment swirling down circular drain
      cameraScale = interpolate(frame, [1750, 1840], [1.15, 1.25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1750, 1840], [-30, 150], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 1985) {
      cameraScale = 1.25;
      cameraTranslateY = 150;
    } else if (frame < 2005) {
      // Smooth transition up to exhaust fan
      cameraScale = interpolate(frame, [1985, 2005], [1.25, 1.0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1985, 2005], [150, 0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 2065) {
      // Centered fan closeup
      cameraScale = 1.0;
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    } else {
      // Smooth transition into towel scene
      cameraScale = interpolate(frame, [2065, 2085], [1.0, 1.05], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    }
  } else if (frame >= 2085 && frame < 2695) {
    // SCENE 5: TOWEL & STEAMY MIRROR REVELATION (Frames 2085 - 2695)
    // Seamless match from Scene 4 at frame 2085: scale 1.05, translateY 0
    if (frame < 2195) {
      cameraScale = 1.05;
      cameraTranslateY = 0;
    } else if (frame < 2260) {
      cameraScale = interpolate(frame, [2195, 2260], [1.05, 1.25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [2195, 2260], [0, -50], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 2630) {
      cameraScale = 1.25;
      cameraTranslateY = -50;
    } else {
      // Level-up celebration subtle pulse
      const pulse = Math.sin((frame - 2630) * 0.15) * 0.02;
      cameraScale = 1.25 + pulse;
      cameraTranslateY = -50;
    }
  } else if (frame >= 2695 && frame < 3135) {
    // SCENE 6: MAYA TEXTS TUXEDO LEAK (Frames 2695 - 3135)
    if (frame < 2970) {
      cameraScale = 1.0;
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    } else {
      cameraScale = interpolate(frame, [2970, 3010], [1.0, 1.35], {
        easing: Easing.out(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [2970, 3010], [0, -80], {
        easing: Easing.out(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else {
    // SCENE 7: INTERACTIVE SPLIT SCREEN VOTE (Frames 3135 - 3550)
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  }
\n`;

  videoContent = videoContent.substring(0, cameraStartIndex) + newCameraController + videoContent.substring(cameraEndIndex);
  console.log('Updated camera controller in GlowUpDay29FullVideo.tsx');
}

// Ensure Marlon position is stably at 40% in Scene 1 and Scene 2
videoContent = videoContent.replace(
  "                top: 480,\n                left: '38%',",
  "                top: 480,\n                left: '40%',"
);
videoContent = videoContent.replace(
  "                top: 480,\n                left: '42%',",
  "                top: 480,\n                left: '40%',"
);

fs.writeFileSync(videoPath, videoContent, 'utf8');
console.log('Successfully updated GlowUpDay29FullVideo.tsx!');
