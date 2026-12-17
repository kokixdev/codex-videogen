const fs = require('fs');
const path = require('path');

const targetFile = path.join(require('node:path').resolve(__dirname, '..'), 'src/glowup30days/CharacterMarlon.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// 1. Replace the arm weight calculations
const oldWeightsTarget = `  // 6. Smooth Arm Transition Progress (0 = resting at side, 1 = full action pose)
  const applyDeoWeight = action === 'apply_deodorant' || showDeodorant ? 1 : 0;
  const isSniffingAction = action === 'sniff_armpit';

  const pointStickerWeight = action === 'point_sticker'
    ? 1
    : interpolate(frame, [0, 14, 60, 72], [0, 1, 1, 0], {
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

  const sniffWeight = isSniffingAction ? 1 : interpolate(frame, [170, 185, 210, 222], [0, 1, 1, 0], {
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
  });`;

const newWeights = `  // 6. Smooth Arm Transition Progress (0 = resting at side, 1 = full action pose)
  const isExplicitAction = action !== undefined && action !== 'idle';
  const applyDeoWeight = action === 'apply_deodorant' || showDeodorant ? 1 : 0;
  const isSniffingAction = action === 'sniff_armpit';
  const isPinchingNose = action === 'pinch_nose';
  const isPointingSticker = action === 'point_sticker';
  const isTouchingCurtain = action === 'touch_curtain';
  const isSwatting = action === 'swat_flies';
  const isPointingSocks = action === 'point_socks';
  const isPullingShirt = action === 'pull_shirt' ? true : (!isExplicitAction && frame >= 540 && frame < 647);

  const pointStickerWeight = isPointingSticker
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [0, 14, 60, 72], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.2)),
      })
    : 0;

  const pinchNoseWeight = isPinchingNose
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [222, 235, 325, 338], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.2)),
      })
    : 0;

  const touchCurtainWeight = isTouchingCurtain
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [427, 440, 468, 480], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  const waveWeight = (action === 'wave' || (!isExplicitAction && isWaving))
    ? interpolate(frame, [72, 82, 114, 124], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.3)),
      })
    : 0;

  const sniffWeight = isSniffingAction
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [170, 185, 210, 222], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      })
    : 0;

  const swatWeight = isSwatting
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [480, 490, 530, 540], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.quad),
      })
    : 0;

  const pointSocksWeight = isPointingSocks
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [774, 788, 856, 872], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.2)),
      })
    : 0;`;

if (!content.includes(oldWeightsTarget)) {
  console.error('Could not find oldWeightsTarget');
  process.exit(1);
}
content = content.replace(oldWeightsTarget, newWeights);

// Also remove duplicate isPullingShirt around line 300 if present
const oldPullShirt = `  // Stiff T-shirt pull strain & smooth pop-off
  const isPullingShirt = frame >= 540 && frame < 647;
  const shirtPullY = isPullingShirt`;

const newPullShirt = `  // Stiff T-shirt pull strain & smooth pop-off
  const shirtPullY = isPullingShirt`;

if (content.includes(oldPullShirt)) {
  content = content.replace(oldPullShirt, newPullShirt);
}

// 2. Replace left-arm-raised-deodorant with perfectly proportioned heavy cartoon arm
const oldLeftArmRaised = `{/* 1. LEFT ARM RAISED: EXPOSING ARMPIT (apply_deodorant) */}
                {applyDeoWeight > 0.01 && (
                  <g id="left-arm-raised-deodorant" opacity={applyDeoWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (Zero seams, zero thin sticks) */}
                    <path
                      d="M 200,390
                         C 150,370 105,335 75,290
                         C 95,250 140,225 190,200
                         L 230,240
                         C 185,265 155,295 150,330
                         C 160,370 180,420 195,475
                         C 205,450 205,420 200,390
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep muscle shadow crease */}
                    <path d="M 120,315 Q 135,335 145,325" stroke={skinShadow} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    {/* Arm hairs along bicep contour */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 98,280 L 91,277" />
                      <path d="M 130,245 L 124,241" />
                    </g>

                    {/* FULLY EXPOSED LEFT ARMPIT CAVITY WITH STUBBLE & WHITE CHALK STREAKS */}
                    <path
                      d="M 175,435 C 195,470 225,485 245,465 C 230,440 205,430 175,435 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Armpit hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 190,455 Q 194,448 198,456" />
                      <path d="M 200,460 Q 206,452 210,462" />
                      <path d="M 208,455 Q 214,449 218,458" />
                    </g>
                    {/* Applied White Chalk Streaks on skin */}
                    <path d="M 185,445 Q 205,460 228,450" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.88" />
                    <path d="M 190,460 Q 210,472 230,462" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.78" />

                    {/* Meaty cartoon hand resting proudly on head */}
                    <g transform="translate(205, 220)">
                      <ellipse cx="0" cy="0" rx="20" ry="16" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -12,-8 Q 0,-18 12,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-8" y="-12" width="14" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

const newLeftArmRaised = `{/* 1. LEFT ARM RAISED: EXPOSING ARMPIT (apply_deodorant) */}
                {applyDeoWeight > 0.01 && (
                  <g id="left-arm-raised-deodorant" opacity={applyDeoWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (~90px bicep, ~80px forearm) */}
                    <path
                      d="M 205,400
                         C 150,380 95,335 75,260
                         C 65,210 95,150 150,135
                         L 200,185
                         C 155,200 135,235 145,275
                         C 155,315 175,380 200,450
                         C 208,435 210,415 205,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep muscle shadow crease */}
                    <path d="M 115,275 Q 130,295 145,285" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />
                    {/* Arm hairs along bicep contour */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 92,295 L 85,291" />
                      <path d="M 80,260 L 73,256" />
                      <path d="M 88,220 L 81,216" />
                    </g>

                    {/* FULLY EXPOSED LEFT ARMPIT CAVITY WITH STUBBLE & WHITE CHALK STREAKS */}
                    <path
                      d="M 175,435 C 195,470 225,485 245,465 C 230,440 205,430 175,435 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Armpit hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 190,455 Q 194,448 198,456" />
                      <path d="M 200,460 Q 206,452 210,462" />
                      <path d="M 208,455 Q 214,449 218,458" />
                    </g>
                    {/* Applied White Chalk Streaks on skin */}
                    <path d="M 185,445 Q 205,460 228,450" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.88" />
                    <path d="M 190,460 Q 210,472 230,462" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.78" />

                    {/* Meaty cartoon hand resting proudly on head with 3 gold rings */}
                    <g transform="translate(180, 160) rotate(-25)">
                      <ellipse cx="0" cy="0" rx="22" ry="18" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -12,-8 Q 0,-18 12,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-8" y="-12" width="16" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="-9" y="-10" width="7" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

if (!content.includes(oldLeftArmRaised)) {
  console.error('Could not find oldLeftArmRaised');
  process.exit(1);
}
content = content.replace(oldLeftArmRaised, newLeftArmRaised);

// 3. Replace left-arm-pinch-nose
const oldPinchNose = `{/* 3. LEFT ARM PINCH NOSE (pinch_nose) */}
                {pinchNoseWeight > 0.01 && (
                  <g id="left-arm-pinch-nose" transform={\`rotate(\${(1 - pinchNoseWeight) * -35} 188 416)\`} opacity={pinchNoseWeight}>
                    <path
                      d="M 188,416 C 160,420 140,445 135,475 C 145,430 175,370 260,330 L 285,365 C 205,395 185,445 180,485 C 188,460 188,440 188,416 Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(285, 335)">
                      <ellipse cx="0" cy="0" rx="18" ry="15" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M-10,-16 Q0,-26 10,-16 Q0,-8 -10,-16" fill={skin} stroke="#221C16" strokeWidth="4" />
                      <rect x="-10" y="-3" width="18" height="7" rx="1.8" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                    </g>
                  </g>
                )}`;

const newPinchNose = `{/* 3. LEFT ARM PINCH NOSE (Continuous volumetric cartoon limb ~85px bicep, ~75px forearm) */}
                {pinchNoseWeight > 0.01 && (
                  <g id="left-arm-pinch-nose" opacity={pinchNoseWeight}>
                    {/* Solid continuous cartoon arm curving from shoulder down to elbow and up to nose */}
                    <path
                      d="M 188,416
                         C 145,430 112,475 110,520
                         C 108,565 135,595 175,585
                         C 215,575 255,485 275,385
                         L 230,360
                         C 205,440 175,505 160,520
                         C 150,530 140,510 145,475
                         C 152,440 170,425 188,416
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Elbow crease shadow arc */}
                    <path d="M 135,545 Q 155,565 170,540" stroke={skinShadow} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    {/* Arm hair carets */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 115,485 L 108,482" />
                      <path d="M 112,515 L 105,512" />
                      <path d="M 120,545 L 113,542" />
                    </g>

                    {/* Chunky cartoon fist pinching nostrils with 3 gold rings */}
                    <g transform="translate(285, 365) rotate(-20)">
                      {/* Palm base */}
                      <ellipse cx="0" cy="0" rx="22" ry="18" fill={skin} stroke="#221C16" strokeWidth="5" />
                      {/* Thumb & Index Finger pinching nose */}
                      <path
                        d="M -12,-10 C -18,-24 0,-30 6,-18 C 12,-6 4,4 -2,6 Z"
                        fill={skin}
                        stroke="#221C16"
                        strokeWidth="4"
                      />
                      {/* Curled fingers with 3 Gold Knuckle Rings */}
                      <path d="M -10,8 C -12,16 -4,22 6,20" stroke="#221C16" strokeWidth="4" fill="none" />
                      <rect x="-8" y="10" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                      <rect x="2" y="11" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                      <rect x="11" y="9" width="7" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

if (!content.includes(oldPinchNose)) {
  console.error('Could not find oldPinchNose');
  process.exit(1);
}
content = content.replace(oldPinchNose, newPinchNose);

// 4. Replace right-arm-apply-deodorant
const oldRightArmApply = `{/* 8. RIGHT ARM APPLY DEODORANT (MASSIVE CONTINUOUS BENT ARM CROSSING CHEST) */}
                {applyDeoWeight > 0.01 && (
                  <g id="right-arm-apply-deodorant" opacity={applyDeoWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (Deltoid -> Bicep -> Elbow -> Forearm -> Wrist) */}
                    <path
                      d="M 452,400
                         C 530,430 550,480 540,530
                         C 530,565 420,575 280,510
                         L 230,470
                         L 215,395
                         C 330,420 420,440 450,470
                         C 455,450 455,420 452,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Elbow Crease Shadow Arc */}
                    <path d="M 490,520 Q 510,540 525,515" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />

                    {/* Forearm hair carets along top edge */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 390,460 L 394,453 L 398,460" />
                      <path d="M 340,445 L 344,438 L 348,445" />
                      <path d="M 290,430 L 294,423 L 298,430" />
                    </g>

                    {/* HAND & VINTAGE OLD SPICE DEODORANT STICK (Vigorous Rubbing Against Left Armpit) */}
                    {(() => {
                      const rubY = Math.sin(frame * 0.9) * 14;
                      const rubAngle = Math.cos(frame * 0.9) * 8;
                      return (
                        <g id="hand-holding-old-spice" transform={\`translate(210, \${435 + rubY}) rotate(\${15 + rubAngle})\`}>
                          {/* The Old Spice Deodorant Stick */}
                          {/* Royal Blue Main Barrel */}
                          <rect x="-24" y="-35" width="48" height="74" rx="10" fill="#1D4ED8" stroke="#0F172A" strokeWidth="4" />
                          {/* Red Center Old Spice Emblem Band */}
                          <rect x="-20" y="-18" width="40" height="24" rx="4" fill="#DC2626" />
                          {/* Golden Sailboat Icon */}
                          <path d="M-8,-6 L0,-15 L0,-4 Z" fill="#FACC15" />
                          <path d="M2,-12 L8,-6 L2,-6 Z" fill="#FACC15" />
                          <text x="0" y="2" textAnchor="middle" fontSize="6" fontWeight="900" fill="#FFFFFF" fontFamily="Arial Black, Impact, sans-serif">
                            OLD SPICE
                          </text>
                          {/* White Petrified Chalk Stick Protruding Out Top */}
                          <path d="M-18,-35 C-18,-52 18,-52 18,-35 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="3" />
                          {/* Chalk Crack Line */}
                          <path d="M-6,-45 L2,-39 L-2,-35" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
                          {/* Bottom Dial Wheel */}
                          <rect x="-18" y="39" width="36" height="12" rx="3" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />

                          {/* Massive Cartoon Fist Wrapping Around Stick */}
                          <ellipse cx="4" cy="6" rx="25" ry="20" fill={skin} stroke="#221C16" strokeWidth="5" />
                          {/* 4 Thick Cartoon Fingers Gripping Barrel with 3 Gold Rings */}
                          <path d="M -16,-2 C -18,6 -12,12 -4,10" stroke="#221C16" strokeWidth="4" fill={skin} />
                          <path d="M -16,8 C -18,16 -12,22 -4,20" stroke="#221C16" strokeWidth="4" fill={skin} />
                          <path d="M -14,18 C -16,26 -10,32 -2,30" stroke="#221C16" strokeWidth="4" fill={skin} />
                          <rect x="-12" y="3" width="7.5" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                          <rect x="-12" y="13" width="7.5" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                          <rect x="-10" y="23" width="7.5" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />

                          {/* Flying Chalk Dust Motes & Frost Particles */}
                          <circle cx="-26" cy="-48" r="4.5" fill="#FFFFFF" opacity="0.9" />
                          <circle cx="-32" cy="-35" r="3" fill="#BAE6FD" opacity="0.85" />
                          <circle cx="-20" cy="-60" r="3.5" fill="#FFFFFF" opacity="0.9" />
                        </g>
                      );
                    })()}
                  </g>
                )}`;

const newRightArmApply = `{/* 8. RIGHT ARM APPLY DEODORANT (MASSIVE CONTINUOUS BENT ARM CROSSING CHEST) */}
                {applyDeoWeight > 0.01 && (
                  <g id="right-arm-apply-deodorant" opacity={applyDeoWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (~90px bicep, ~80px forearm) */}
                    <path
                      d="M 452,400
                         C 525,415 565,465 560,525
                         C 555,580 430,575 295,525
                         L 280,450
                         C 380,470 450,460 475,470
                         C 470,440 465,415 452,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Elbow Crease Shadow Arc */}
                    <path d="M 510,515 Q 535,535 545,510" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />

                    {/* Forearm hair carets along top edge */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 420,480 L 424,473 L 428,480" />
                      <path d="M 370,475 L 374,468 L 378,475" />
                      <path d="M 320,470 L 324,463 L 328,470" />
                    </g>

                    {/* HAND & VINTAGE OLD SPICE DEODORANT STICK (Vigorous Rubbing Against Left Armpit) */}
                    {(() => {
                      const rubY = Math.sin(frame * 0.9) * 14;
                      const rubAngle = Math.cos(frame * 0.9) * 8;
                      return (
                        <g id="hand-holding-old-spice" transform={\`translate(260, \${470 + rubY}) rotate(\${15 + rubAngle})\`}>
                          {/* The Old Spice Deodorant Stick */}
                          {/* Royal Blue Main Barrel */}
                          <rect x="-24" y="-35" width="48" height="74" rx="10" fill="#1D4ED8" stroke="#0F172A" strokeWidth="4" />
                          {/* Red Center Old Spice Emblem Band */}
                          <rect x="-20" y="-18" width="40" height="24" rx="4" fill="#DC2626" />
                          {/* Golden Sailboat Icon */}
                          <path d="M-8,-6 L0,-15 L0,-4 Z" fill="#FACC15" />
                          <path d="M2,-12 L8,-6 L2,-6 Z" fill="#FACC15" />
                          <text x="0" y="2" textAnchor="middle" fontSize="6" fontWeight="900" fill="#FFFFFF" fontFamily="Arial Black, Impact, sans-serif">
                            OLD SPICE
                          </text>
                          {/* White Petrified Chalk Stick Protruding Out Top */}
                          <path d="M-18,-35 C-18,-52 18,-52 18,-35 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="3" />
                          {/* Chalk Crack Line */}
                          <path d="M-6,-45 L2,-39 L-2,-35" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
                          {/* Bottom Dial Wheel */}
                          <rect x="-18" y="39" width="36" height="12" rx="3" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />

                          {/* Massive Cartoon Fist Wrapping Around Stick */}
                          <ellipse cx="4" cy="6" rx="25" ry="20" fill={skin} stroke="#221C16" strokeWidth="5" />
                          {/* 4 Thick Cartoon Fingers Gripping Barrel with 3 Gold Rings */}
                          <path d="M -16,-2 C -18,6 -12,12 -4,10" stroke="#221C16" strokeWidth="4" fill={skin} />
                          <path d="M -16,8 C -18,16 -12,22 -4,20" stroke="#221C16" strokeWidth="4" fill={skin} />
                          <path d="M -14,18 C -16,26 -10,32 -2,30" stroke="#221C16" strokeWidth="4" fill={skin} />
                          <rect x="-12" y="3" width="7.5" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                          <rect x="-12" y="13" width="7.5" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                          <rect x="-10" y="23" width="7.5" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />

                          {/* Flying Chalk Dust Motes & Frost Particles */}
                          <circle cx="-26" cy="-48" r="4.5" fill="#FFFFFF" opacity="0.9" />
                          <circle cx="-32" cy="-35" r="3" fill="#BAE6FD" opacity="0.85" />
                          <circle cx="-20" cy="-60" r="3.5" fill="#FFFFFF" opacity="0.9" />
                        </g>
                      );
                    })()}
                  </g>
                )}`;

if (!content.includes(oldRightArmApply)) {
  console.error('Could not find oldRightArmApply');
  process.exit(1);
}
content = content.replace(oldRightArmApply, newRightArmApply);

// 5. Replace right-arm-sniff
const oldRightArmSniff = `{/* 9. RIGHT ARM SNIFF: DRAMATIC RAISED POSE & TEST SNIFF (sniff_armpit) */}
                {sniffWeight > 0.01 && (
                  <g id="right-arm-sniff" opacity={sniffWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM */}
                    <path
                      d="M 435,400
                         C 480,370 520,340 555,295
                         C 540,265 510,220 445,170
                         L 400,215
                         C 435,245 460,280 475,315
                         C 470,350 460,400 450,470
                         C 445,450 440,420 435,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep shadow crease */}
                    <path d="M 505,315 Q 495,335 485,325" stroke={skinShadow} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    {/* Exposed Right Armpit Cavity with Dark Stink Shadow */}
                    <path
                      d="M 465,435 C 445,470 415,485 395,465 C 410,440 435,430 465,435 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Stink hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 450,455 Q 446,448 442,456" />
                      <path d="M 440,460 Q 434,452 430,462" />
                    </g>
                    {/* Meaty fist behind head */}
                    <g transform="translate(425, 205)">
                      <ellipse cx="0" cy="0" rx="20" ry="16" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -10,-8 Q 0,-18 10,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-8" y="-4" width="16" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                    </g>
                  </g>
                )}`;

const newRightArmSniff = `{/* 9. RIGHT ARM SNIFF: DRAMATIC HIGH RAISED POSE & TEST SNIFF */}
                {sniffWeight > 0.01 && (
                  <g id="right-arm-sniff" opacity={sniffWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (~90px bicep, ~80px forearm) */}
                    <path
                      d="M 435,400
                         C 490,380 545,335 565,260
                         C 575,210 545,150 490,135
                         L 440,185
                         C 485,200 505,235 495,275
                         C 485,315 465,380 440,450
                         C 432,435 430,415 435,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep muscle shadow crease */}
                    <path d="M 525,275 Q 510,295 495,285" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />
                    {/* Arm hair carets */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 548,295 L 555,291" />
                      <path d="M 560,260 L 567,256" />
                      <path d="M 552,220 L 559,216" />
                    </g>

                    {/* FULLY EXPOSED RIGHT ARMPIT CAVITY WITH STINK SHADOW & STUBBLE */}
                    <path
                      d="M 465,435 C 445,470 415,485 395,465 C 410,440 435,430 465,435 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Armpit hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 450,455 Q 446,448 442,456" />
                      <path d="M 440,460 Q 434,452 430,462" />
                      <path d="M 432,455 Q 426,449 422,458" />
                    </g>
                    {/* Stink fumes rising from pit */}
                    <circle cx="435" cy="440" r="14" fill="#84CC16" opacity="0.35" />
                    <circle cx="420" cy="425" r="10" fill="#84CC16" opacity="0.4" />

                    {/* Meaty cartoon fist resting behind head with 3 gold rings */}
                    <g transform="translate(460, 160) rotate(25)">
                      <ellipse cx="0" cy="0" rx="22" ry="18" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -12,-8 Q 0,-18 12,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-8" y="-12" width="16" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="2" y="-10" width="7" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

if (!content.includes(oldRightArmSniff)) {
  console.error('Could not find oldRightArmSniff');
  process.exit(1);
}
content = content.replace(oldRightArmSniff, newRightArmSniff);

fs.writeFileSync(targetFile, content, 'utf8');
console.log('Successfully updated CharacterMarlon.tsx with volumetric arms & strict action isolation!');
