const fs = require('fs');
const path = require('path');

const targetPath = path.resolve(require('node:path').resolve(__dirname, '..'), 'src/glowup30days/CharacterMarlon.tsx');
let content = fs.readFileSync(targetPath, 'utf8');

// 1. Fix imports
content = content.replace(
  "import { interpolate, useCurrentFrame } from 'remotion';",
  "import { Easing, interpolate, spring, useCurrentFrame } from 'remotion';"
);

// 2. Replace animation variables block (lines 65 to 124)
const animStartMarker = '  // 1. Natural Eye Blinking (blink lasts ~4 frames every ~85 frames)';
const animEndMarker = '  const isShirtless = outfit === \'towel\' || outfit === \'shirtless\' || showTowel;';

const animStartIndex = content.indexOf(animStartMarker);
const animEndIndex = content.indexOf(animEndMarker);

if (animStartIndex === -1 || animEndIndex === -1) {
  console.error('Failed to locate animation variables markers in CharacterMarlon.tsx');
  process.exit(1);
}

const newAnimVariables = `  // 1. Natural Cartoon Respiratory Breathing (~3.5 second cycle, 105 frames at 30fps)
  const breatheCycle = (Math.sin(frame * 0.06) + 1) / 2; // 0 to 1
  const chestBreatheScaleY = interpolate(breatheCycle, [0, 1], [0.995, 1.015], {
    easing: Easing.inOut(Easing.quad),
  });
  const chestBreatheScaleX = interpolate(breatheCycle, [0, 1], [1.005, 0.995], {
    easing: Easing.inOut(Easing.quad),
  });
  const shoulderLiftY = interpolate(breatheCycle, [0, 1], [1.0, -2.5], {
    easing: Easing.inOut(Easing.quad),
  });
  const bellyBreathe = interpolate(breatheCycle, [0, 1], [-1.0, 2.2], {
    easing: Easing.inOut(Easing.quad),
  });
  const headBreatheY = interpolate(Math.sin(frame * 0.06 - 0.4), [-1, 1], [1.0, -1.8]);
  const headIdleTilt = Math.sin(frame * 0.03) * 1.2;

  // 2. Natural Eyelid Blinking (smooth 5-frame blink cycle)
  const blinkCycle = frame % 80;
  const blinkProgress = interpolate(blinkCycle, [73, 76, 79], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const curScaleY = 1 - blinkProgress * 0.92;

  // 3. Smooth Eye Gaze Movements (Looking at sticker, camera, socks)
  let curGazeX = 0;
  let curGazeY = 0;
  if (frame < 72) {
    // Glancing up-left at comment sticker
    curGazeX = interpolate(frame, [0, 15, 58, 72], [0, -5, -5, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    curGazeY = interpolate(frame, [0, 15, 58, 72], [0, -4, -4, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
  } else if (frame >= 774 && frame < 872) {
    // Glancing down at tube socks
    curGazeY = interpolate(frame, [774, 790, 855, 872], [0, 5, 5, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    curGazeX = interpolate(frame, [774, 790, 855, 872], [0, 3, 3, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
  }

  // 4. Smooth Head Motion (Continuous Bezier & Spring tracking)
  let headRot = headIdleTilt;
  let headTransX = 0;
  let headTransY = headBreatheY;

  if (frame < 72) {
    // Leaning toward comment sticker
    const p = interpolate(frame, [0, 15, 58, 72], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.back(1.2)),
    });
    headRot += -5 * p;
    headTransX += -8 * p;
    headTransY += -6 * p;
  } else if (frame >= 72 && frame < 124) {
    // Friendly waving head tilt
    headRot += Math.sin((frame - 72) * 0.15) * 2.5;
  } else if (frame >= 170 && frame < 222) {
    // Sniff armpit: smooth tilt into armpit, then comedy recoil!
    if (frame < 205) {
      const p = interpolate(frame, [170, 185], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      });
      headRot += 12 * p;
      headTransX += 14 * p;
      headTransY += 10 * p;
    } else {
      // Comedy disgust recoil spring!
      const recoil = spring({
        frame: frame - 205,
        fps: 30,
        config: { damping: 9, mass: 0.5, stiffness: 180 },
      });
      headRot += interpolate(recoil, [0, 1], [12, -8]);
      headTransX += interpolate(recoil, [0, 1], [14, -6]);
      headTransY += interpolate(recoil, [0, 1], [10, -12]);
    }
  } else if (frame >= 222 && frame < 338) {
    // Pinch nose: head pulled back in disgust
    const p = interpolate(frame, [222, 235, 325, 338], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    headRot += -5 * p;
    headTransX += -6 * p;
    headTransY += -12 * p;
  } else if (frame >= 338 && frame < 427) {
    // Shivering cold outside tub: organic tremor bursts
    const shiverBurst = Math.sin((frame - 338) * 0.8) > 0.15 ? Math.sin(frame * 1.6) * 2.5 : 0;
    headTransX += shiverBurst;
    headTransY += Math.abs(shiverBurst) * 0.5;
  } else if (frame >= 427 && frame < 480) {
    // Touching curtain: curious forward lean
    const p = interpolate(frame, [427, 440, 468, 480], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    headRot += -4 * p;
    headTransX += -8 * p;
    headTransY += 4 * p;
  } else if (frame >= 480 && frame < 540) {
    // Swatting flies: head turns and tracks swat
    const swatCycle = (frame - 480) % 30;
    const swatTurn = interpolate(swatCycle, [0, 8, 14, 25, 30], [0, 6, -4, 2, 0], {
      easing: Easing.inOut(Easing.quad),
    });
    headRot += swatTurn;
  } else if (frame >= 774 && frame < 872) {
    // Looking down at socks: smooth tilt
    const p = interpolate(frame, [774, 790, 855, 872], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    headRot += 8 * p;
    headTransY += 12 * p;
  } else if (frame >= 1650 && frame < 2005) {
    // Cold shower shock reaction spring
    const shockSpring = spring({
      frame: frame - 1650,
      fps: 30,
      config: { damping: 10, mass: 0.6, stiffness: 140 },
    });
    headTransY += interpolate(shockSpring, [0, 1], [0, -10]);
  }

  // 5. Dynamic Unibrow Easing & Shock Spring
  let unibrowY = 0;
  let unibrowRot = 0;
  if (expression === 'shocked' || (frame >= 1650 && frame < 2005)) {
    const shockProgress = frame >= 1650 && frame < 2005
      ? spring({ frame: frame - 1650, fps: 30, config: { damping: 10, mass: 0.5, stiffness: 140 } })
      : 1;
    unibrowY = -12 * shockProgress;
  } else if (expression === 'awkward') {
    unibrowRot = -2.5;
    unibrowY = -3;
  } else if (expression === 'scared' || expression === 'cringe') {
    unibrowY = -4 + Math.sin(frame * 0.4) * 1.5;
  }

  // 6. Smooth Arm Transition Progress (0 = resting at side, 1 = full action pose)
  const pointStickerWeight = interpolate(frame, [0, 14, 60, 72], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.2)),
  });

  const pinchNoseWeight = interpolate(frame, [222, 235, 325, 338], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.2)),
  });

  const touchCurtainWeight = interpolate(frame, [427, 440, 468, 480], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const waveWeight = isWaving
    ? interpolate(frame, [72, 82, 114, 124], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.3)),
      })
    : 0;

  const sniffWeight = interpolate(frame, [170, 185, 210, 222], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const swatWeight = interpolate(frame, [480, 490, 530, 540], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  const pointSocksWeight = interpolate(frame, [774, 788, 856, 872], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.2)),
  });

  // Swat fly comedic cycle (two distinct, punchy swat strokes)
  let swatAngle = 0;
  if (frame >= 480 && frame < 540) {
    const cycle = (frame - 480) % 30;
    swatAngle = interpolate(cycle, [0, 6, 11, 20, 30], [0, 25, -45, -10, 0], {
      easing: Easing.inOut(Easing.quad),
    });
  }

  // Waving pendulum oscillation with natural secondary delay
  const waveOsc = Math.sin((frame - 72) * 0.2) * 12;

  // Shivering knees (organic cold tremolo, 4Hz)
  const isShivering = frame >= 338 && frame < 427;
  const shiverIntensity = isShivering
    ? interpolate(frame, [338, 350, 415, 427], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;
  const shiverX = isShivering ? Math.sin((frame - 338) * 0.9) * Math.sin((frame - 338) * 0.25) * 5 * shiverIntensity : 0;

  // Stiff T-shirt pull strain & smooth pop-off
  const isPullingShirt = frame >= 540 && frame < 647;
  const shirtPullY = isPullingShirt
    ? interpolate(frame, [540, 560, 585, 615, 640, 647], [0, -18, -12, -35, -55, -70], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.quad),
      })
    : 0;

  // Steady Iconic Mouth & Syllable Talking
  const mouthOpen = isTalking ? Math.max(0, Math.sin(frame * 0.2)) * 3 : 0;
  const jawDrop = 0;

  // Fly Count & Stink Opacity
  const flyCount = (glowUpPercent >= 3 || outfit === 'towel') ? 1 : 3;
  const stinkOpacity = (glowUpPercent >= 3 || outfit === 'towel') ? 0.35 : 0.7;

  // Flies Organic Lissajous Flight
  const fly1X = 405 + Math.sin(frame * 0.25) * 16 + Math.cos(frame * 0.11) * 8;
  const fly1Y = 210 + Math.cos(frame * 0.3) * 14;
  const fly1Wing = Math.sin(frame * 1.8) * 18;

  const fly2X = 495 + Math.sin(frame * 0.28 + 1) * 20;
  const fly2Y = 430 + Math.cos(frame * 0.22 + 2) * 16;
  const fly2Wing = Math.sin(frame * 1.8 + 1) * 18;

  const fly3X = 165 + Math.cos(frame * 0.26 + 3) * 18;
  const fly3Y = 550 + Math.sin(frame * 0.2 + 1) * 15;
  const fly3Wing = Math.sin(frame * 1.8 + 2) * 18;

  // Stink Aura Floating Drift
  const stinkFloat1 = Math.sin(frame * 0.07) * 5;
  const stinkFloat2 = Math.cos(frame * 0.08 + 1) * 6;
  const stinkFloat3 = Math.sin(frame * 0.09 + 2) * 5;

  // Cohesive warm cartoon color palette matching reference frame_001.png
  const skin = '#F5CCA6';
  const skinShadow = '#DEAA7E';
  const skinDeepShadow = '#C58F63';
  const hair = '#3E2A1B';
  const shirt = '#AEA696';
  const shirtShadow = '#918979';
  const shorts = '#837764';
  const sock = '#E4DFD6';
  const shoe = '#634E3B';
  const shoeSole = '#322318';
  const isShirtless = outfit === 'towel' || outfit === 'shirtless' || showTowel;`;

content = content.substring(0, animStartIndex) + newAnimVariables + content.substring(animEndIndex + animEndMarker.length);
console.log('Updated animation variables and continuous curves!');

// 3. Update bare-torso and shirt-group breathing transforms
content = content.replace(
  '<g id="bare-torso">',
  '<g id="bare-torso" transform={`scale(${chestBreatheScaleX}, ${chestBreatheScaleY}) translateY(${shoulderLiftY}px)`} style={{ transformOrigin: \'320px 480px\' }}>'
);
content = content.replace(
  '<g id="shirt-group" transform={shirtPullY ? `translate(0, ${shirtPullY})` : undefined}>',
  '<g id="shirt-group" transform={`translate(0, ${shirtPullY + shoulderLiftY}) scale(${chestBreatheScaleX}, ${chestBreatheScaleY})`} style={{ transformOrigin: \'320px 480px\' }}>'
);

// 4. Update head-group transform
const oldHeadGroupPattern = /<g\s+id="head-group"[\s\S]*?>\s*\{\/\* Head Shape/;
const newHeadGroupTag = `<g
          id="head-group"
          transform={\`rotate(\${headRot} 320 340) translate(\${headTransX}, \${headTransY})\`}
        >
          {/* Head Shape`;

content = content.replace(oldHeadGroupPattern, newHeadGroupTag);

// 5. Update neck-group transform
content = content.replace(
  '<g id="neck-group">',
  '<g id="neck-group" transform={`translate(${headTransX * 0.3}, ${headTransY * 0.3 + shoulderLiftY * 0.4})`}>'
);

// 6. Update unibrow transform
const oldUnibrowPattern = /<g\s+id="unibrow"[\s\S]*?>\s*<path\s+d="M 258,275/;
const newUnibrowTag = `<g
            id="unibrow"
            transform={\`translate(0, \${unibrowY}) rotate(\${unibrowRot} 320 270)\`}
          >
            <path
              d="M 258,275`;
content = content.replace(oldUnibrowPattern, newUnibrowTag);

// 7. Update arms-group to render with smooth rotation and opacity transitions
const armsStart = '        {/* 6. ARTICULATED CARTOON HANDS & ARMS (Seamlessly connected shoulders & natural comic gestures) */}';
const armsEnd = '        {/* 7. SHORT WIDE NECK & DOUBLE CHIN */}';

const aStart = content.indexOf(armsStart);
const aEnd = content.indexOf(armsEnd);

if (aStart === -1 || aEnd === -1) {
  console.error('Failed to locate arms markers!');
} else {
  const newArmsJSX = `        {/* 6. ARTICULATED CARTOON HANDS & ARMS (Seamlessly connected shoulders & natural comic gestures) */}
        <g id="arms-group">
          {/* Active weights for smooth crossfade */}
          {(() => {
            const leftActive = Math.max(pointStickerWeight, pinchNoseWeight, touchCurtainWeight, isPullingShirt ? 1 : 0, showSoap ? 1 : 0);
            const rightActive = Math.max(waveWeight, sniffWeight, swatWeight, pointSocksWeight, isPullingShirt ? 1 : 0, showPhone ? 1 : 0);
            return (
              <>
                {/* --- LEFT ARM GESTURES --- */}
                {pointStickerWeight > 0.01 && (
                  <g id="left-arm-point-sticker" transform={\`rotate(\${(1 - pointStickerWeight) * 40} 188 416)\`} opacity={pointStickerWeight}>
                    <path
                      d={
                        isShirtless
                          ? "M 188,416 C 160,410 134,380 110,330 C 90,290 80,260 70,240 L 105,230 C 120,310 148,390 178,450 C 186,462 188,440 188,416 Z"
                          : "M 148,460 C 120,400 90,320 70,240 L 105,230 C 120,310 148,390 178,450 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(70, 230) rotate(-25)">
                      <ellipse cx="6" cy="6" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <rect x="-6" y="-38" width="12" height="38" rx="6" fill={skin} stroke="#221C16" strokeWidth="4" />
                      <rect x="-6" y="-12" width="12" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}

                {pinchNoseWeight > 0.01 && (
                  <g id="left-arm-pinch-nose" transform={\`rotate(\${(1 - pinchNoseWeight) * -35} 188 416)\`} opacity={pinchNoseWeight}>
                    <path
                      d={
                        isShirtless
                          ? "M 188,416 C 166,424 150,442 148,465 C 150,420 180,360 270,330 L 280,355 C 200,380 180,430 175,475 C 184,460 188,440 188,416 Z"
                          : "M 148,465 C 150,420 180,360 270,330 L 280,355 C 200,380 180,430 175,475 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(280, 325)">
                      <ellipse cx="0" cy="0" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <path d="M-8,-14 Q0,-22 8,-14 Q0,-6 -8,-14" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                      <rect x="-8" y="-2" width="16" height="5.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}

                {touchCurtainWeight > 0.01 && (
                  <g id="left-arm-touch-curtain" transform={\`rotate(\${(1 - touchCurtainWeight) * 30} 188 416)\`} opacity={touchCurtainWeight}>
                    <path
                      d={
                        isShirtless
                          ? "M 188,416 C 160,424 134,444 116,470 C 100,485 85,495 70,490 C 100,450 130,440 170,450 C 182,455 188,435 188,416 Z"
                          : "M 148,465 C 130,460 110,480 90,500 L 70,490 C 100,450 130,440 170,450 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform={\`translate(\${80 + Math.sin(frame * 2.0) * 4}, 495)\`}>
                      <ellipse cx="0" cy="0" rx="12" ry="10" fill={skin} stroke="#221C16" strokeWidth="4" />
                      <line x1="0" y1="0" x2="-26" y2="12" stroke={skin} strokeWidth="8" strokeLinecap="round" />
                      <line x1="0" y1="0" x2="-26" y2="12" stroke="#221C16" strokeWidth="4.5" strokeLinecap="round" />
                      <path d="M-30,12 L-40,5 L-36,15 L-48,12" stroke="#FACC15" strokeWidth="3" fill="none" />
                    </g>
                  </g>
                )}

                {isPullingShirt && (
                  <g id="left-arm-pull-shirt">
                    <path
                      d={
                        isShirtless
                          ? "M 188,416 C 166,424 150,442 148,465 C 160,480 180,485 210,485 L 210,460 C 185,460 170,455 160,445 C 176,435 188,425 188,416 Z"
                          : "M 148,465 C 160,480 180,485 210,485 L 210,460 C 185,460 170,455 160,445 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(210, 475)">
                      <ellipse cx="0" cy="0" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <rect x="-8" y="-4" width="16" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}

                {showSoap && (
                  <g id="left-arm-soap">
                    <path
                      d={
                        isShirtless
                          ? "M 188,416 C 152,422 126,448 108,485 C 94,514 80,535 76,548 C 82,560 102,558 114,546 C 136,528 160,502 178,480 C 190,458 192,434 188,416 Z"
                          : "M 148,465 C 120,490 95,512 80,535 C 76,548 90,556 104,548 C 125,532 152,505 174,480 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <path d="M 142,476 Q 152,492 164,484" stroke={skinShadow} strokeWidth="3" fill="none" strokeLinecap="round" />
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 120,470 L 114,467" />
                      <path d="M 115,505 L 118,498 L 122,505" />
                      <path d="M 140,488 L 143,481 L 147,488" />
                    </g>
                    <g transform="translate(74, 532)">
                      <ellipse cx="6" cy="6" rx="15" ry="13" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <g transform="rotate(-15)">
                        <rect x="-32" y="-12" width="46" height="30" rx="8" fill="#064E3B" opacity="0.4" />
                        <rect x="-34" y="-14" width="46" height="30" rx="8" fill="#047857" stroke="#064E3B" strokeWidth="3" />
                        <rect x="-30" y="-11" width="38" height="6" rx="3" fill="#10B981" opacity="0.8" />
                        <path d="M -24 0 Q -10 6 2 -2" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                        <text x="-12" y="8" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ECFDF5" fontFamily="Arial Black, Impact, sans-serif">IRISH</text>
                        <path d="M -8 -4 Q 0 -8 -4 -1" stroke="#1E1B18" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                        <circle cx="8" cy="-6" r="4.5" fill="#FFFFFF" opacity="0.9" />
                        <circle cx="12" cy="0" r="3.5" fill="#FFFFFF" opacity="0.85" />
                        <circle cx="-28" cy="10" r="4" fill="#FFFFFF" opacity="0.8" />
                        <circle cx="-22" cy="14" r="3" fill="#FFFFFF" opacity="0.75" />
                        <circle cx="2" cy="12" r="3" fill="#FFFFFF" opacity="0.8" />
                      </g>
                      <g stroke="#221C16" strokeWidth="4" strokeLinecap="round">
                        <path d="M -16,4 C -18,12 -12,18 -4,16" fill={skin} />
                        <path d="M -4,6 C -6,14 0,20 8,18" fill={skin} />
                        <path d="M 6,6 C 4,14 10,20 18,18" fill={skin} />
                      </g>
                      <rect x="-14" y="11" width="6" height="4.5" rx="1.2" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                      <rect x="-2" y="13" width="6" height="4.5" rx="1.2" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                      <rect x="8" y="13" width="6" height="4.5" rx="1.2" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                    </g>
                  </g>
                )}

                {/* Resting Left Arm (fades in smoothly when not active) */}
                {leftActive < 0.99 && (
                  <g id="left-arm-resting" opacity={1 - leftActive}>
                    <path
                      d={
                        isShirtless
                          ? "M 188,416 C 152,422 126,442 118,472 C 106,508 106,540 128,575 L 164,575 C 178,540 178,502 186,480 C 192,458 192,434 188,416 Z"
                          : "M 126,470 C 108,505 106,540 128,575 L 164,575 C 178,540 178,500 186,480 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {isShirtless && (
                      <path d="M 160,436 Q 146,458 152,476" stroke={skinShadow} strokeWidth="3" fill="none" strokeLinecap="round" />
                    )}
                    <path d="M 120,526 Q 134,530 144,522" stroke={skinShadow} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      {isShirtless && (
                        <>
                          <path d="M 132,452 L 124,449" />
                          <path d="M 126,472 L 118,469" />
                        </>
                      )}
                      <path d="M 114,505 L 106,502" />
                      <path d="M 111,525 L 103,522" />
                      <path d="M 114,545 L 106,542" />
                      <path d="M 120,565 L 112,562" />
                    </g>
                    <g id="left-hand">
                      <path
                        d="M 128,575 C 110,578 104,592 106,606 C 108,620 124,624 138,624 C 152,624 162,616 162,598 C 162,580 150,574 128,575 Z"
                        fill={skin}
                        stroke="#221C16"
                        strokeWidth="5"
                        strokeLinejoin="round"
                      />
                      <path d="M 120,605 L 120,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                      <path d="M 132,605 L 132,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                      <path d="M 144,603 L 144,618" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                      <path d="M 148,582 C 158,586 160,596 152,604" fill={skin} stroke="#221C16" strokeWidth="4" strokeLinecap="round" />
                      <rect x="110" y="605" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="122" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="134" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                    </g>
                  </g>
                )}

                {/* --- RIGHT ARM GESTURES --- */}
                {sniffWeight > 0.01 && (
                  <g id="right-arm-sniff" transform={\`rotate(\${(1 - sniffWeight) * -40} 452 416)\`} opacity={sniffWeight}>
                    <path
                      d={
                        isShirtless
                          ? "M 452,416 C 476,420 500,400 514,350 C 525,320 500,240 500,240 L 460,250 C 480,310 460,370 435,420 C 445,435 450,425 452,416 Z"
                          : "M 456,430 C 490,400 525,320 500,240 L 460,250 C 480,310 460,370 435,420 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(485, 230)">
                      <ellipse cx="0" cy="0" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <rect x="-8" y="-4" width="16" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}

                {swatWeight > 0.01 && (
                  <g id="right-arm-swat" transform={\`translate(450, 430) rotate(\${swatAngle}) translate(-450, -430)\`} opacity={swatWeight}>
                    <path
                      d={
                        isShirtless
                          ? "M 452,416 C 440,390 390,350 300,320 L 310,290 C 380,310 450,360 480,420 C 466,425 456,420 452,416 Z"
                          : "M 450,430 C 420,380 360,340 300,320 L 310,290 C 380,310 450,360 480,420 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(295, 305)">
                      <ellipse cx="0" cy="0" rx="18" ry="14" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <path d="M-10,-12 L-14,-26 M-2,-14 L-2,-30 M6,-12 L8,-28 M14,-8 L20,-22" stroke="#221C16" strokeWidth="4" strokeLinecap="round" />
                      <path d="M-25,10 Q-35,-10 -20,-25" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
                    </g>
                  </g>
                )}

                {pointSocksWeight > 0.01 && (
                  <g id="right-arm-point-socks" transform={\`rotate(\${(1 - pointSocksWeight) * -30} 452 416)\`} opacity={pointSocksWeight}>
                    <path
                      d={
                        isShirtless
                          ? "M 452,416 C 484,424 504,450 500,490 C 496,540 488,600 470,660 L 440,655 C 452,580 450,510 454,480 C 454,455 452,434 452,416 Z"
                          : "M 456,460 C 475,510 480,580 470,660 L 440,655 C 450,580 445,510 435,465 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(455, 670)">
                      <ellipse cx="0" cy="0" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <rect x="-5" y="0" width="10" height="34" rx="5" fill={skin} stroke="#221C16" strokeWidth="4" />
                      <rect x="-7" y="6" width="14" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}

                {isPullingShirt && (
                  <g id="right-arm-pull-shirt">
                    <path
                      d={
                        isShirtless
                          ? "M 452,416 C 444,435 434,445 424,460 C 419,460 410,470 394,485 L 394,460 C 419,460 434,455 444,445 C 450,435 452,425 452,416 Z"
                          : "M 456,465 C 444,480 424,485 394,485 L 394,460 C 419,460 434,455 444,445 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(394, 475)">
                      <ellipse cx="0" cy="0" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <rect x="-8" y="-4" width="16" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}

                {waveWeight > 0.01 && (
                  <g id="right-arm-waving" transform={\`rotate(\${(1 - waveWeight) * -40} 452 416)\`} opacity={waveWeight}>
                    <path
                      d={
                        isShirtless
                          ? "M 452,416 C 476,420 508,426 524,412 C 536,388 534,342 532,320 L 492,314 C 492,350 488,388 474,412 C 462,432 448,452 452,480 C 452,455 450,434 452,416 Z"
                          : "M 456,465 C 488,446 512,434 524,412 C 536,388 534,342 532,320 L 492,314 C 492,350 488,388 474,412 C 462,432 445,446 438,460 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <path d="M 500,410 Q 514,418 522,408" stroke={skinShadow} strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M495 375 L498 368 L502 375" />
                      <path d="M512 355 L515 348 L519 355" />
                    </g>
                    <g id="waving-hand" transform={\`translate(512, 312) rotate(\${-6 + waveOsc})\`}>
                      <path
                        d="M -16,-2 C -18,-14 -10,-24 2,-26 C 16,-28 24,-16 22,0 C 20,14 14,18 4,18 C -6,18 -14,10 -16,-2 Z"
                        fill={skin}
                        stroke="#221C16"
                        strokeWidth="5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M -12,-6 C -22,-10 -26,-2 -20,6 C -14,12 -8,8 -4,10"
                        fill={skin}
                        stroke="#221C16"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M -8,-22 L -10,-42 C -10,-47 -2,-47 -2,-42 L -1,-24" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />
                      <path d="M 0,-24 L 1,-46 C 1,-51 9,-51 9,-46 L 7,-24" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />
                      <path d="M 8,-23 L 11,-43 C 11,-48 19,-48 19,-43 L 15,-20" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />
                      <path d="M 16,-16 L 21,-36 C 21,-41 28,-40 27,-35 L 20,-12" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />
                      <rect x="1" y="-33" width="8" height="6" rx="1.5" fill="#FACC15" stroke="#92400E" strokeWidth="1.2" />
                      <rect x="10" y="-30" width="8" height="6" rx="1.5" fill="#FACC15" stroke="#92400E" strokeWidth="1.2" />
                      <path d="M 34,-40 Q 44,-30 36,-20" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" />
                      <path d="M 42,-46 Q 54,-30 44,-14" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" />
                    </g>
                  </g>
                )}

                {showPhone && (
                  <g id="arm-phone">
                    <path
                      d={
                        isShirtless
                          ? "M 452,416 C 480,422 510,442 518,470 C 530,495 532,525 515,538 C 498,548 468,535 442,485 C 430,460 418,435 408,405 L 392,390 C 406,420 422,450 442,475 C 458,495 474,500 484,490 C 488,475 470,470 454,480 C 450,455 448,435 452,416 Z"
                          : "M 514,470 C 530,495 532,525 515,538 C 498,548 468,535 442,485 C 430,460 418,435 408,405 L 392,390 C 406,420 422,450 442,475 C 458,495 474,500 484,490 C 488,475 470,470 454,480 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <path d="M 495,510 Q 480,505 472,488" stroke={skinShadow} strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 522,505 L 530,502" />
                      <path d="M 516,525 L 524,522" />
                      <path d="M 475,532 L 478,540" />
                      <path d="M 445,502 L 442,510" />
                    </g>
                    <g transform="translate(378, 335) rotate(-12)">
                      <rect x="2" y="4" width="46" height="82" rx="10" fill="rgba(0,0,0,0.25)" />
                      <rect x="0" y="0" width="46" height="82" rx="10" fill="#0F172A" stroke="#334155" strokeWidth="2" />
                      <rect x="3" y="4" width="40" height="74" rx="7" fill="#60A5FA" />
                      <rect x="8" y="10" width="24" height="8" rx="4" fill="#E2E8F0" />
                      <rect x="14" y="24" width="24" height="8" rx="4" fill="#2563EB" />
                      <rect x="8" y="38" width="20" height="8" rx="4" fill="#E2E8F0" />
                      <path d="M 3,4 L 43,44 L 43,24 L 23,4 Z" fill="rgba(255,255,255,0.25)" />
                    </g>
                    <g id="hand-holding-phone">
                      <ellipse cx="408" cy="396" rx="16" ry="14" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M 396,388 C 390,380 394,370 404,368 C 412,366 416,374 412,384" fill={skin} stroke="#221C16" strokeWidth="4" strokeLinecap="round" />
                      <path d="M 404,376 C 396,376 392,372 392,368 C 392,364 396,362 404,362" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                      <rect x="396" y="363" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                      <path d="M 408,386 C 398,386 394,382 394,378 C 394,374 398,372 408,372" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                      <rect x="398" y="373" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                      <path d="M 410,396 C 400,396 396,392 396,388 C 396,384 400,382 410,382" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                      <rect x="400" y="383" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                    </g>
                  </g>
                )}

                {/* Resting Right Arm (fades in smoothly when not active) */}
                {rightActive < 0.99 && (
                  <g id="right-arm-resting" opacity={1 - rightActive}>
                    <path
                      d={
                        isShirtless
                          ? "M 452,416 C 488,422 514,442 522,472 C 534,508 534,540 512,575 L 476,575 C 462,540 462,502 454,480 C 448,458 448,434 452,416 Z"
                          : "M 514,470 C 532,505 534,540 512,575 L 476,575 C 462,540 462,500 454,480 Z"
                      }
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {isShirtless && (
                      <path d="M 480,436 Q 494,458 488,476" stroke={skinShadow} strokeWidth="3" fill="none" strokeLinecap="round" />
                    )}
                    <path d="M 520,526 Q 506,530 496,522" stroke={skinShadow} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      {isShirtless && (
                        <>
                          <path d="M 508,452 L 516,449" />
                          <path d="M 514,472 L 522,469" />
                        </>
                      )}
                      <path d="M 526,505 L 534,502" />
                      <path d="M 529,525 L 537,522" />
                      <path d="M 526,545 L 534,542" />
                      <path d="M 520,565 L 528,562" />
                    </g>
                    <g id="right-hand">
                      <path
                        d="M 512,575 C 530,578 536,592 534,606 C 532,620 516,624 502,624 C 488,624 478,616 478,598 C 478,580 490,574 512,575 Z"
                        fill={skin}
                        stroke="#221C16"
                        strokeWidth="5"
                        strokeLinejoin="round"
                      />
                      <path d="M 520,605 L 520,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                      <path d="M 508,605 L 508,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                      <path d="M 496,603 L 496,618" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                      <path d="M 492,582 C 482,586 480,596 488,604" fill={skin} stroke="#221C16" strokeWidth="4" strokeLinecap="round" />
                      <rect x="522" y="605" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="510" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="498" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                    </g>
                  </g>
                )}
              </>
            );
          })()}
        </g>\n`;

  content = content.substring(0, aStart) + newArmsJSX + content.substring(aEnd);
  console.log('Updated arms-group with smooth rotational & opacity blend transitions!');
}

fs.writeFileSync(targetPath, content, 'utf8');
console.log('Successfully updated CharacterMarlon.tsx!');
