const fs = require('fs');
const filePath = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Update action type prop
const oldActionProp = `  action?:
    | 'idle'
    | 'point_sticker'
    | 'sniff_armpit'
    | 'pinch_nose'
    | 'shiver_knees'
    | 'touch_curtain'
    | 'swat_flies'
    | 'pull_shirt'
    | 'point_socks'
    | 'hold_bottle'
    | 'apply_deodorant';`;

const newActionProp = `  action?:
    | 'idle'
    | 'point_sticker'
    | 'sniff_armpit'
    | 'pinch_nose'
    | 'shiver_knees'
    | 'touch_curtain'
    | 'swat_flies'
    | 'pull_shirt'
    | 'point_socks'
    | 'hold_bottle'
    | 'apply_deodorant'
    | 'reach_cabinet'
    | 'hold_relic'
    | 'wave';`;

content = content.replace(oldActionProp, newActionProp);

// 2. Update head animation
const headSearchStart = '  let headRot = headIdleTilt;';
const headSearchEnd = '  // 5. Dynamic Unibrow Easing & Shock Spring';

const headStartIndex = content.indexOf(headSearchStart);
const headEndIndex = content.indexOf(headSearchEnd);

if (headStartIndex === -1 || headEndIndex === -1) {
  console.error('Could not find head animation section');
  process.exit(1);
}

const newHeadAnimation = `  // 4. Dynamic Head Rotation & Translation (Organic secondary motion & action reactions)
  let headRot = Math.sin(frame * 0.04) * 0.8;
  let headTransX = 0;
  let headTransY = Math.sin(frame * 0.08) * 1.5;

  if (action === 'sniff_armpit') {
    // Smooth cartoon tilt into exposed left armpit
    headRot += 15;
    headTransX += -10;
    headTransY += 8;
  } else if (action === 'pinch_nose') {
    // Violent comedy disgust recoil! Head jerks back and right away from fumes
    headRot += -10;
    headTransX += 10;
    headTransY += -12;
  } else if (action === 'reach_cabinet') {
    // Bending down and peering intently into dark under-sink cabinet
    headRot += 16;
    headTransX += 16;
    headTransY += 22;
  } else if (action === 'hold_relic') {
    // Proud discovery! Standing tall, holding ancient relic up to light
    headRot += -4;
    headTransX += 0;
    headTransY += -6;
  } else if (action === 'point_sticker' || (frame >= 0 && frame < 72 && !action)) {
    // Looking up-left at comment sticker
    const p = interpolate(frame, [0, 14, 60, 72], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.back(1.1)),
    });
    headRot += -5 * p;
    headTransX += -8 * p;
    headTransY += -6 * p;
  } else if (action === 'wave' || (frame >= 72 && frame < 124 && !action)) {
    // Friendly waving head tilt
    headRot += Math.sin((frame - 72) * 0.15) * 2.5;
  } else if (frame >= 170 && frame < 222 && !action) {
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
      const recoil = spring({
        frame: frame - 205,
        fps: 30,
        config: { damping: 9, mass: 0.5, stiffness: 180 },
      });
      headRot += interpolate(recoil, [0, 1], [12, -8]);
      headTransX += interpolate(recoil, [0, 1], [14, -6]);
      headTransY += interpolate(recoil, [0, 1], [10, -12]);
    }
  } else if (frame >= 222 && frame < 338 && !action) {
    const p = interpolate(frame, [222, 235, 325, 338], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    headRot += -5 * p;
    headTransX += -6 * p;
    headTransY += -12 * p;
  } else if (frame >= 338 && frame < 427 && !action) {
    const shiverBurst = Math.sin((frame - 338) * 0.8) > 0.15 ? Math.sin(frame * 1.6) * 2.5 : 0;
    headTransX += shiverBurst;
    headTransY += Math.abs(shiverBurst) * 0.5;
  } else if (frame >= 427 && frame < 480 && !action) {
    const p = interpolate(frame, [427, 440, 468, 480], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    headRot += -4 * p;
    headTransX += -8 * p;
    headTransY += 4 * p;
  } else if (frame >= 480 && frame < 540 && !action) {
    const swatCycle = (frame - 480) % 30;
    const swatTurn = interpolate(swatCycle, [0, 8, 14, 25, 30], [0, 6, -4, 2, 0], {
      easing: Easing.inOut(Easing.quad),
    });
    headRot += swatTurn;
  } else if (frame >= 774 && frame < 872 && !action) {
    const p = interpolate(frame, [774, 790, 855, 872], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    headRot += 8 * p;
    headTransY += 12 * p;
  } else if (frame >= 1650 && frame < 2005 && !action) {
    const shockSpring = spring({
      frame: frame - 1650,
      fps: 30,
      config: { damping: 10, mass: 0.6, stiffness: 140 },
    });
    headTransY += interpolate(shockSpring, [0, 1], [0, -10]);
  }
\n`;

content = content.substring(0, headStartIndex) + newHeadAnimation + content.substring(headEndIndex);

// 3. Update arm kinematics & split background/foreground layers
const armSearchStart = '{/* 6. ARTICULATED 3-JOINT CARTOON LIMBS';
const armSearchEnd = '{/* 7. SHORT WIDE NECK & DOUBLE CHIN */}';

const armStartIndex = content.indexOf(armSearchStart);
const armEndIndex = content.indexOf(armSearchEnd);

if (armStartIndex === -1 || armEndIndex === -1) {
  console.error('Could not find arm section');
  process.exit(1);
}

const newArmSection = `{/* 6. ARTICULATED 3-JOINT CARTOON LIMBS (Shoulder -> Elbow -> Wrist) */}
        {(() => {
          const leftShoulderPivot = { x: 200, y: 410 };
          const rightShoulderPivot = { x: 440, y: 410 };

          // Default Idle Poses with natural respiratory breathing sway
          const idleBreatheLeft = Math.sin(frame * 0.06) * 1.5;
          const idleBreatheRight = Math.sin(frame * 0.06 + 0.2) * 1.5;

          // Rest naturally at sides: Left tilted slightly +8 deg (left), Right tilted slightly -8 deg (right)
          let leftShoulderAngle = 8 + idleBreatheLeft;
          let leftElbowAngle = -6;
          let leftWristAngle = 0;
          let leftHandPose: 'fist' | 'point' | 'hold_deodorant' | 'pinch' | 'open' | 'scratch' | 'reach' = 'fist';
          let leftChalk = false;
          let leftFrost = false;
          let showLeftArmpit = false;

          let rightShoulderAngle = -8 - idleBreatheRight;
          let rightElbowAngle = 6;
          let rightWristAngle = 0;
          let rightHandPose: 'fist' | 'point' | 'hold_deodorant' | 'pinch' | 'open' | 'scratch' | 'reach' = 'fist';
          let rightChalk = false;
          let rightFrost = false;
          let showRightArmpit = false;

          let isRightArmForeground = false;
          let isLeftArmForeground = false;

          if (action === 'reach_cabinet') {
            // SCENE 3A: REACHING DOWN INTO UNDER-SINK CABINET
            // Left arm braced on hip/thigh for balance
            leftShoulderAngle = 24;
            leftElbowAngle = 45;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm reaching down-right deeply into the cabinet
            rightShoulderAngle = -55;
            rightElbowAngle = -28;
            rightWristAngle = 18;
            rightHandPose = 'reach';
            isRightArmForeground = true;
          } else if (action === 'hold_relic') {
            // SCENE 3A/3B: TRIUMPHANTLY HOLDING UP ANCIENT OLD SPICE STICK
            leftShoulderAngle = 10;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm held high in front of chest holding relic stick
            rightShoulderAngle = -75;
            rightElbowAngle = 95;
            rightWristAngle = -15;
            rightHandPose = 'hold_deodorant';
            rightChalk = true;
            rightFrost = true;
            isRightArmForeground = true;
          } else if (action === 'pinch_nose' || pinchNoseWeight > 0.01) {
            // SCENE 2: PINCH NOSE (Disgust Recoil!)
            // Left arm drops down in revulsion
            leftShoulderAngle = 14;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm sweeps up across chest in tight V-bend directly to nostrils at (320, 345)
            rightShoulderAngle = 69;
            rightElbowAngle = 106;
            rightWristAngle = -10;
            rightHandPose = 'pinch';
            isRightArmForeground = true; // FOREGROUND: IN FRONT OF FACE & NECK!
          } else if (action === 'sniff_armpit' || sniffWeight > 0.01) {
            // SCENE 2: SNIFF ARMPIT (Screen-Left arm raised high, hand behind head, exposing armpit)
            showLeftArmpit = true;
            leftShoulderAngle = 145;
            leftElbowAngle = 95;
            leftWristAngle = 15;
            leftHandPose = 'fist';

            // Right arm resting at side
            rightShoulderAngle = -8;
            rightElbowAngle = 6;
            rightWristAngle = 0;
            rightHandPose = 'fist';
          } else if (applyDeoWeight > 0.01) {
            // SCENE 4: APPLY DEODORANT (The Climax)
            // Left Arm: Raised high up-left (+145 deg), forearm bending over head (+95 deg)
            showLeftArmpit = true;
            leftShoulderAngle = interpolate(applyDeoWeight, [0, 1], [8, 145]);
            leftElbowAngle = interpolate(applyDeoWeight, [0, 1], [-6, 95]);
            leftWristAngle = interpolate(applyDeoWeight, [0, 1], [0, 15]);
            leftHandPose = 'fist';

            // Right Arm: Reaching across chest (+72 deg) with forearm pointing directly onto left armpit (+15 deg)
            const rubOsc = Math.sin(frame * 0.5) * 8;
            rightShoulderAngle = interpolate(applyDeoWeight, [0, 1], [-8, 72 + rubOsc * 0.4]);
            rightElbowAngle = interpolate(applyDeoWeight, [0, 1], [6, 15 + rubOsc]);
            rightWristAngle = interpolate(applyDeoWeight, [0, 1], [0, -10 + rubOsc * 0.4]);
            rightHandPose = 'hold_deodorant';
            rightChalk = true;
            rightFrost = true;
            isRightArmForeground = true;
          } else if (pointStickerWeight > 0.01) {
            // SCENE 1: POINT AT COMMENT STICKER
            leftShoulderAngle = interpolate(pointStickerWeight, [0, 1], [8, 158]);
            leftElbowAngle = interpolate(pointStickerWeight, [0, 1], [-6, -5]);
            leftWristAngle = interpolate(pointStickerWeight, [0, 1], [0, 0]);
            if (pointStickerWeight > 0.4) leftHandPose = 'point';
          } else if (waveWeight > 0.01) {
            // FRIENDLY WAVING GESTURE
            rightShoulderAngle = interpolate(waveWeight, [0, 1], [-8, -135]);
            rightElbowAngle = interpolate(waveWeight, [0, 1], [6, 60]);
            rightWristAngle = Math.sin((frame - 72) * 0.25) * 22;
            if (waveWeight > 0.4) rightHandPose = 'open';
          } else if (swatWeight > 0.01) {
            // SWATTING FLIES
            rightShoulderAngle = interpolate(swatWeight, [0, 1], [-8, -45 + swatAngle]);
            rightElbowAngle = interpolate(swatWeight, [0, 1], [6, 38]);
            rightWristAngle = interpolate(swatWeight, [0, 1], [0, -14]);
            if (swatWeight > 0.4) rightHandPose = 'open';
          } else if (pointSocksWeight > 0.01) {
            // POINTING DOWN AT TUBE SOCKS
            rightShoulderAngle = interpolate(pointSocksWeight, [0, 1], [-8, 28]);
            rightElbowAngle = interpolate(pointSocksWeight, [0, 1], [6, -15]);
            rightWristAngle = interpolate(pointSocksWeight, [0, 1], [0, -10]);
            if (pointSocksWeight > 0.4) rightHandPose = 'point';
          } else if (touchCurtainWeight > 0.01) {
            // TOUCHING CURTAIN
            leftShoulderAngle = interpolate(touchCurtainWeight, [0, 1], [8, 60]);
            leftElbowAngle = interpolate(touchCurtainWeight, [0, 1], [-6, -30]);
            leftWristAngle = interpolate(touchCurtainWeight, [0, 1], [0, 15]);
            if (touchCurtainWeight > 0.4) leftHandPose = 'open';
          }

          // Save to module/scope for foreground render after head
          armGlobals = {
            leftShoulderPivot,
            leftShoulderAngle,
            leftElbowAngle,
            leftWristAngle,
            leftHandPose,
            leftChalk,
            leftFrost,
            rightShoulderPivot,
            rightShoulderAngle,
            rightElbowAngle,
            rightWristAngle,
            rightHandPose,
            rightChalk,
            rightFrost,
            isRightArmForeground,
            isLeftArmForeground,
          };

          return (
            <g id="arms-group" transform={\`scale(\${chestBreatheScaleX}, \${chestBreatheScaleY}) translateY(\${shoulderLiftY}px)\`} style={{ transformOrigin: '320px 480px' }}>
              {/* Exposed Left Armpit Cavity with Hair Stubble & Applied Chalk */}
              {showLeftArmpit && (
                <g id="left-armpit-exposed">
                  <path
                    d="M 165,410 C 185,455 225,465 240,442 C 230,418 200,405 165,410 Z"
                    fill="rgba(90, 45, 20, 0.45)"
                  />
                  <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                    <path d="M 188,435 Q 192,428 196,436" />
                    <path d="M 200,440 Q 206,432 210,442" />
                    <path d="M 212,435 Q 218,429 222,438" />
                  </g>
                  {applyDeoWeight > 0.1 && (
                    <>
                      <path d="M 176,430 Q 200,446 226,436" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
                      <path d="M 182,442 Q 204,455 228,445" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
                    </>
                  )}
                </g>
              )}

              {/* Background Left 3-Joint Articulated Arm */}
              {!isLeftArmForeground && (
                <ArticulatedArm
                  side="left"
                  shoulderPivot={leftShoulderPivot}
                  shoulderAngle={leftShoulderAngle}
                  elbowAngle={leftElbowAngle}
                  wristAngle={leftWristAngle}
                  handPose={leftHandPose}
                  skinTone={skin}
                  skinShadow={skinShadow}
                  outlineColor="#221C16"
                  strokeWidth={5.5}
                  chalkTrails={leftChalk}
                  frostSparkles={leftFrost}
                  frame={frame}
                />
              )}

              {/* Background Right 3-Joint Articulated Arm */}
              {!isRightArmForeground && (
                <ArticulatedArm
                  side="right"
                  shoulderPivot={rightShoulderPivot}
                  shoulderAngle={rightShoulderAngle}
                  elbowAngle={rightElbowAngle}
                  wristAngle={rightWristAngle}
                  handPose={rightHandPose}
                  skinTone={skin}
                  skinShadow={skinShadow}
                  outlineColor="#221C16"
                  strokeWidth={5.5}
                  chalkTrails={rightChalk}
                  frostSparkles={rightFrost}
                  frame={frame}
                />
              )}
            </g>
          );
        })()}
\n`;

content = content.substring(0, armStartIndex) + newArmSection + content.substring(armEndIndex);

// Add declaration of armGlobals before return
const returnStart = '  return (\n    <div';
const newReturnStart = `  let armGlobals: any = null;\n\n  return (\n    <div`;
content = content.replace(returnStart, newReturnStart);

// 4. Add foreground arms before buzzing flies
const endHeadMarker = '        {/* 9. BUZZING FLIES (Foreground with Lissajous organic flight) */}';
const headGroupCloseIdx = content.indexOf(endHeadMarker);

if (headGroupCloseIdx === -1) {
  console.error('Could not find buzzing flies marker');
  process.exit(1);
}

const foregroundArmsSvg = `        {/* 8B. FOREGROUND ARTICULATED ARMS (In Front of Torso, Neck & Face for Nose Pinch & Props) */}
        {armGlobals && (
          <g id="foreground-arms" transform={\`scale(\${chestBreatheScaleX}, \${chestBreatheScaleY}) translateY(\${shoulderLiftY}px)\`} style={{ transformOrigin: '320px 480px' }}>
            {armGlobals.isLeftArmForeground && (
              <ArticulatedArm
                side="left"
                shoulderPivot={armGlobals.leftShoulderPivot}
                shoulderAngle={armGlobals.leftShoulderAngle}
                elbowAngle={armGlobals.leftElbowAngle}
                wristAngle={armGlobals.leftWristAngle}
                handPose={armGlobals.leftHandPose}
                skinTone={skin}
                skinShadow={skinShadow}
                outlineColor="#221C16"
                strokeWidth={5.5}
                chalkTrails={armGlobals.leftChalk}
                frostSparkles={armGlobals.leftFrost}
                frame={frame}
              />
            )}
            {armGlobals.isRightArmForeground && (
              <ArticulatedArm
                side="right"
                shoulderPivot={armGlobals.rightShoulderPivot}
                shoulderAngle={armGlobals.rightShoulderAngle}
                elbowAngle={armGlobals.rightElbowAngle}
                wristAngle={armGlobals.rightWristAngle}
                handPose={armGlobals.rightHandPose}
                skinTone={skin}
                skinShadow={skinShadow}
                outlineColor="#221C16"
                strokeWidth={5.5}
                chalkTrails={armGlobals.rightChalk}
                frostSparkles={armGlobals.rightFrost}
                frame={frame}
              />
            )}
          </g>
        )}

        {/* 9. BUZZING FLIES (Foreground with Lissajous organic flight) */}`;

content = content.substring(0, headGroupCloseIdx) + foregroundArmsSvg + content.substring(headGroupCloseIdx + endHeadMarker.length);

// 5. Add badges for reach_cabinet and hold_relic
const pinchBadge = `        {action === 'pinch_nose' && (
          <g transform="translate(390, 310)">
            <ellipse cx="0" cy="0" rx="30" ry="24" fill="#84CC16" opacity="0.75" />
            <text x="0" y="8" textAnchor="middle" fontSize="24">💀</text>
            <text x="0" y="34" textAnchor="middle" fill="#14532D" fontSize="14" fontWeight="900">*GAAAG*</text>
          </g>
        )}`;

const newBadges = `        {action === 'pinch_nose' && (
          <g transform="translate(420, 290)">
            <ellipse cx="0" cy="0" rx="34" ry="26" fill="#84CC16" opacity="0.8" />
            <text x="0" y="8" textAnchor="middle" fontSize="26">💀</text>
            <text x="0" y="34" textAnchor="middle" fill="#14532D" fontSize="15" fontWeight="900">*GAAAG!*</text>
          </g>
        )}

        {action === 'sniff_armpit' && (
          <g transform="translate(190, 330)">
            <ellipse cx="0" cy="0" rx="42" ry="22" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" opacity="0.9" />
            <text x="0" y="6" textAnchor="middle" fill="#713F12" fontSize="15" fontWeight="900">*TEST SNIFF*</text>
            {/* Comic sniff wisps entering nostril */}
            <path d="M -15,18 Q -5,12 10,22" stroke="#166534" strokeWidth="2.5" fill="none" strokeDasharray="3 3" />
          </g>
        )}

        {action === 'reach_cabinet' && (
          <g transform="translate(480, 520)">
            <rect x="-110" y="-18" width="220" height="36" rx="10" fill="#1E293B" stroke="#FDE047" strokeWidth="2.5" opacity="0.92" />
            <text x="0" y="6" textAnchor="middle" fill="#FDE047" fontSize="14" fontWeight="900">🔍 EXCAVATING SINK...</text>
          </g>
        )}

        {action === 'hold_relic' && (
          <g transform="translate(480, 340)">
            <rect x="-115" y="-20" width="230" height="40" rx="12" fill="#78350F" stroke="#FACC15" strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="900">🏺 RELIC UNEARTHED!</text>
          </g>
        )}`;

content = content.replace(pinchBadge, newBadges);

fs.writeFileSync(filePath, content, 'utf8');
console.log('CharacterMarlon.tsx updated successfully with 3-joint kinematics, foreground layering, and reach/relic actions!');
