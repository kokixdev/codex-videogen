const fs = require('fs');
const path = require('path');

const targetFile = path.join(require('node:path').resolve(__dirname, '..'), 'src/glowup30days/CharacterMarlon.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// 1. Replace left-arm-raised-deodorant
const oldLeftArmRaisedPattern = /\{\/\* 1\. LEFT ARM RAISED: EXPOSING ARMPIT[\s\S]*?<\/g>\s*\n\s*\)\}/;

const newLeftArmRaised = `{/* 1. LEFT ARM RAISED: EXPOSING ARMPIT (apply_deodorant) - Heavy Volumetric Cartoon Arm */}
                {applyDeoWeight > 0.01 && (
                  <g id="left-arm-raised-deodorant" opacity={applyDeoWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (Minimum 70-85px width throughout) */}
                    <path
                      d="M 230,400
                         C 170,360 80,310 65,220
                         C 60,150 120,105 180,95
                         L 210,150
                         C 160,150 125,185 135,240
                         C 145,300 170,380 200,470
                         C 215,450 228,425 230,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep muscle shadow crease */}
                    <path d="M 105,250 Q 120,270 135,255" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />
                    {/* Arm hairs along bicep contour */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 80,260 L 73,256" />
                      <path d="M 68,220 L 61,216" />
                      <path d="M 75,180 L 68,176" />
                    </g>

                    {/* FULLY EXPOSED LEFT ARMPIT CAVITY WITH STUBBLE & WHITE CHALK STREAKS */}
                    <path
                      d="M 165,430 C 190,475 225,485 245,465 C 230,440 200,425 165,430 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Armpit hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 185,455 Q 189,448 193,456" />
                      <path d="M 198,460 Q 204,452 208,462" />
                      <path d="M 210,455 Q 216,449 220,458" />
                    </g>
                    {/* Applied White Chalk Streaks on skin */}
                    <path d="M 175,445 Q 200,460 228,450" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.88" />
                    <path d="M 180,460 Q 205,472 230,462" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.78" />

                    {/* Meaty cartoon hand resting proudly on head with 3 gold rings */}
                    <g transform="translate(195, 120) rotate(-15)">
                      <ellipse cx="0" cy="0" rx="24" ry="19" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -12,-8 Q 0,-18 12,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-10" y="-12" width="16" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="0" y="-10" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

if (!oldLeftArmRaisedPattern.test(content)) {
  console.error('Could not match oldLeftArmRaisedPattern');
  process.exit(1);
}
content = content.replace(oldLeftArmRaisedPattern, newLeftArmRaised);

// 2. Replace left-arm-pinch-nose
const oldPinchNosePattern = /\{\/\* 3\. LEFT ARM PINCH NOSE[\s\S]*?<\/g>\s*\n\s*\)\}/;

const newPinchNose = `{/* 3. LEFT ARM PINCH NOSE - Continuous Volumetric Cartoon Arm */}
                {pinchNoseWeight > 0.01 && (
                  <g id="left-arm-pinch-nose" opacity={pinchNoseWeight}>
                    {/* Solid continuous cartoon arm curving from shoulder down to elbow and up to nose */}
                    <path
                      d="M 200,405
                         C 130,420 85,465 75,520
                         C 70,570 110,610 160,590
                         C 210,570 270,480 300,385
                         L 260,360
                         C 235,430 190,500 155,515
                         C 145,465 170,430 200,405
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Elbow crease shadow arc */}
                    <path d="M 115,550 Q 135,575 155,555" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />
                    {/* Arm hair carets */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 85,490 L 78,487" />
                      <path d="M 80,530 L 73,527" />
                      <path d="M 95,565 L 88,562" />
                    </g>

                    {/* Chunky cartoon fist pinching nostrils with 3 gold rings */}
                    <g transform="translate(285, 370) rotate(-15)">
                      {/* Palm base */}
                      <ellipse cx="0" cy="0" rx="24" ry="19" fill={skin} stroke="#221C16" strokeWidth="5" />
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

if (!oldPinchNosePattern.test(content)) {
  console.error('Could not match oldPinchNosePattern');
  process.exit(1);
}
content = content.replace(oldPinchNosePattern, newPinchNose);

// 3. Replace right-arm-apply-deodorant
const oldRightArmApplyPattern = /\{\/\* 8\. RIGHT ARM APPLY DEODORANT[\s\S]*?<\/g>\s*\n\s*\)\}/;

const newRightArmApply = `{/* 8. RIGHT ARM APPLY DEODORANT (MASSIVE CONTINUOUS BENT ARM CROSSING CHEST) */}
                {applyDeoWeight > 0.01 && (
                  <g id="right-arm-apply-deodorant" opacity={applyDeoWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (Deltoid ~95px, Bicep ~85px, Forearm ~78px) */}
                    <path
                      d="M 430,400
                         C 520,410 580,455 580,520
                         C 580,590 460,600 290,545
                         L 270,470
                         C 390,500 470,490 500,500
                         C 485,450 460,420 430,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Elbow Crease Shadow Arc */}
                    <path d="M 530,515 Q 555,535 565,510" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />

                    {/* Forearm hair carets along top edge */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 440,515 L 444,508 L 448,515" />
                      <path d="M 380,510 L 384,503 L 388,510" />
                      <path d="M 320,500 L 324,493 L 328,500" />
                    </g>

                    {/* HAND & VINTAGE OLD SPICE DEODORANT STICK (Vigorous Rubbing Against Left Armpit) */}
                    {(() => {
                      const rubY = Math.sin(frame * 0.9) * 14;
                      const rubAngle = Math.cos(frame * 0.9) * 8;
                      return (
                        <g id="hand-holding-old-spice" transform={\`translate(255, \${485 + rubY}) rotate(\${15 + rubAngle})\`}>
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
                          <ellipse cx="4" cy="6" rx="26" ry="21" fill={skin} stroke="#221C16" strokeWidth="5" />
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

if (!oldRightArmApplyPattern.test(content)) {
  console.error('Could not match oldRightArmApplyPattern');
  process.exit(1);
}
content = content.replace(oldRightArmApplyPattern, newRightArmApply);

// 4. Replace right-arm-sniff
const oldRightArmSniffPattern = /\{\/\* 9\. RIGHT ARM SNIFF[\s\S]*?<\/g>\s*\n\s*\)\}/;

const newRightArmSniff = `{/* 9. RIGHT ARM SNIFF: DRAMATIC HIGH RAISED POSE & TEST SNIFF */}
                {sniffWeight > 0.01 && (
                  <g id="right-arm-sniff" opacity={sniffWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM (Minimum 70-85px width throughout) */}
                    <path
                      d="M 410,400
                         C 470,360 560,310 575,220
                         C 580,150 520,105 460,95
                         L 430,150
                         C 480,150 515,185 505,240
                         C 495,300 470,380 440,470
                         C 425,450 412,425 410,400
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep muscle shadow crease */}
                    <path d="M 535,250 Q 520,270 505,255" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />
                    {/* Arm hair carets */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 560,260 L 567,256" />
                      <path d="M 572,220 L 579,216" />
                      <path d="M 565,180 L 572,176" />
                    </g>

                    {/* FULLY EXPOSED RIGHT ARMPIT CAVITY WITH STINK SHADOW & STUBBLE */}
                    <path
                      d="M 475,430 C 450,475 415,485 395,465 C 410,440 440,425 475,430 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Armpit hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 455,455 Q 451,448 447,456" />
                      <path d="M 442,460 Q 436,452 432,462" />
                      <path d="M 430,455 Q 424,449 420,458" />
                    </g>
                    {/* Stink fumes rising from pit */}
                    <circle cx="445" cy="440" r="14" fill="#84CC16" opacity="0.35" />
                    <circle cx="430" cy="425" r="10" fill="#84CC16" opacity="0.4" />

                    {/* Meaty cartoon fist resting behind head with 3 gold rings */}
                    <g transform="translate(445, 120) rotate(15)">
                      <ellipse cx="0" cy="0" rx="24" ry="19" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -12,-8 Q 0,-18 12,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-6" y="-12" width="16" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="-8" y="-10" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

if (!oldRightArmSniffPattern.test(content)) {
  console.error('Could not match oldRightArmSniffPattern');
  process.exit(1);
}
content = content.replace(oldRightArmSniffPattern, newRightArmSniff);

fs.writeFileSync(targetFile, content, 'utf8');
console.log('Successfully applied perfect volumetric cartoon arms to CharacterMarlon.tsx!');
