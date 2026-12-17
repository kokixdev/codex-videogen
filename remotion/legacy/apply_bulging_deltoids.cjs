const fs = require('fs');
const path = require('path');

const targetFile = path.join(require('node:path').resolve(__dirname, '..'), 'src/glowup30days/CharacterMarlon.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

// 1. Bulging Deltoid Left Arm Raised (apply_deodorant)
const oldLeftRaisedPattern = /\{\/\* 1\. LEFT ARM RAISED: EXPOSING ARMPIT[\s\S]*?<\/g>\s*\n\s*\)\}/;

const newLeftRaised = `{/* 1. LEFT ARM RAISED: EXPOSING ARMPIT (apply_deodorant) - Heavy Bulging Cartoon Arm */}
                {applyDeoWeight > 0.01 && (
                  <g id="left-arm-raised-deodorant" opacity={applyDeoWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM WITH MASSIVE DELTOID BULGE */}
                    <path
                      d="M 215,405
                         C 160,395 105,365 75,310
                         C 55,270 50,220 70,165
                         C 85,125 130,105 180,105
                         L 210,165
                         C 165,160 135,185 140,235
                         C 145,280 165,340 195,430
                         C 205,455 215,470 235,465
                         C 225,440 220,420 215,405
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep muscle shadow crease */}
                    <path d="M 105,270 Q 120,295 140,275" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />
                    {/* Arm hairs along bicep contour */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 85,290 L 78,286" />
                      <path d="M 68,245 L 61,241" />
                      <path d="M 62,200 L 55,196" />
                    </g>

                    {/* FULLY EXPOSED LEFT ARMPIT CAVITY WITH STUBBLE & WHITE CHALK STREAKS */}
                    <path
                      d="M 165,420 C 190,465 225,475 245,455 C 230,430 200,415 165,420 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Armpit hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 185,445 Q 189,438 193,446" />
                      <path d="M 198,450 Q 204,442 208,452" />
                      <path d="M 210,445 Q 216,439 220,448" />
                    </g>
                    {/* Applied White Chalk Streaks on skin */}
                    <path d="M 175,435 Q 200,450 228,440" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.88" />
                    <path d="M 180,450 Q 205,462 230,452" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.78" />

                    {/* Meaty cartoon hand resting proudly on head with 3 gold rings */}
                    <g transform="translate(195, 130) rotate(-15)">
                      <ellipse cx="0" cy="0" rx="24" ry="19" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -12,-8 Q 0,-18 12,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-10" y="-12" width="16" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="0" y="-10" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

if (!oldLeftRaisedPattern.test(content)) {
  console.error('Could not match oldLeftRaisedPattern');
  process.exit(1);
}
content = content.replace(oldLeftRaisedPattern, newLeftRaised);

// 2. Bulging Deltoid Right Arm Sniff (sniff_armpit)
const oldRightSniffPattern = /\{\/\* 9\. RIGHT ARM SNIFF[\s\S]*?<\/g>\s*\n\s*\)\}/;

const newRightSniff = `{/* 9. RIGHT ARM SNIFF: DRAMATIC HIGH RAISED POSE - Heavy Bulging Cartoon Arm */}
                {sniffWeight > 0.01 && (
                  <g id="right-arm-sniff" opacity={sniffWeight}>
                    {/* SINGLE CONTINUOUS SOLID VOLUMETRIC CARTOON ARM WITH MASSIVE DELTOID BULGE */}
                    <path
                      d="M 425,405
                         C 480,395 535,365 565,310
                         C 585,270 590,220 570,165
                         C 555,125 510,105 460,105
                         L 430,165
                         C 475,160 505,185 500,235
                         C 495,280 475,340 445,430
                         C 435,455 425,470 405,465
                         C 415,440 420,420 425,405
                         Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Bicep muscle shadow crease */}
                    <path d="M 535,270 Q 520,295 500,275" stroke={skinShadow} strokeWidth="4" fill="none" strokeLinecap="round" />
                    {/* Arm hair carets */}
                    <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 555,290 L 562,286" />
                      <path d="M 572,245 L 579,241" />
                      <path d="M 578,200 L 585,196" />
                    </g>

                    {/* FULLY EXPOSED RIGHT ARMPIT CAVITY WITH STINK SHADOW & STUBBLE */}
                    <path
                      d="M 475,420 C 450,465 415,475 395,455 C 410,430 440,415 475,420 Z"
                      fill="rgba(80, 40, 20, 0.45)"
                    />
                    {/* Armpit hair stubble */}
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 455,445 Q 451,438 447,446" />
                      <path d="M 442,450 Q 436,442 432,452" />
                      <path d="M 430,445 Q 424,439 420,448" />
                    </g>
                    {/* Stink fumes rising from pit */}
                    <circle cx="445" cy="430" r="14" fill="#84CC16" opacity="0.35" />
                    <circle cx="430" cy="415" r="10" fill="#84CC16" opacity="0.4" />

                    {/* Meaty cartoon fist resting behind head with 3 gold rings */}
                    <g transform="translate(445, 130) rotate(15)">
                      <ellipse cx="0" cy="0" rx="24" ry="19" fill={skin} stroke="#221C16" strokeWidth="5" />
                      <path d="M -12,-8 Q 0,-18 12,-8" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-6" y="-12" width="16" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="-8" y="-10" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                    </g>
                  </g>
                )}`;

if (!oldRightSniffPattern.test(content)) {
  console.error('Could not match oldRightSniffPattern');
  process.exit(1);
}
content = content.replace(oldRightSniffPattern, newRightSniff);

fs.writeFileSync(targetFile, content, 'utf8');
console.log('Successfully applied bulging deltoids to CharacterMarlon.tsx!');
