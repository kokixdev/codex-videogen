const fs = require('fs');
const path = require('path');

const targetPath = path.resolve(require('node:path').resolve(__dirname, '..'), 'src/glowup30days/CharacterMarlon.tsx');
let content = fs.readFileSync(targetPath, 'utf8');

// 1. Add isShirtless declaration
if (!content.includes('const isShirtless =')) {
  content = content.replace(
    "  const shoeSole = '#322318';",
    "  const shoeSole = '#322318';\n  const isShirtless = outfit === 'towel' || outfit === 'shirtless' || showTowel;"
  );
  console.log('Added isShirtless declaration');
}

// 2. Remove stray shower-fixture from shower-cap
const oldShowerHeadStr = `{/* Shower head spraying water on Dale's shower cap */}
              <g id="shower-fixture">
                <path d="M 120,130 L 220,130 L 250,155" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" fill="none" />
                <polygon points="242,142 272,166 250,188" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1={265 + i * 4}
                    y1={172 + i * 3}
                    x2={280 + i * 16}
                    y2={220 + ((frame * 12 + i * 20) % 45)}
                    stroke="#60A5FA"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                ))}
              </g>`;

const newShowerCapSplash = `{/* Bouncing water splash droplets from overhead stream */}
              {[0, 1, 2, 3].map((b) => (
                <circle
                  key={b}
                  cx={280 + b * 28 + Math.sin(frame * 0.8 + b) * 8}
                  cy={175 - ((frame * 6 + b * 15) % 25)}
                  r={3.5}
                  fill="#E0F2FE"
                  opacity={0.8}
                />
              ))}`;

if (content.includes(oldShowerHeadStr)) {
  content = content.replace(oldShowerHeadStr, newShowerCapSplash);
  console.log('Successfully removed stray shower-fixture from shower cap!');
} else {
  console.log('Warning: exact oldShowerHeadStr not found, searching with regex...');
  const rgx = /\{\/\* Shower head spraying water on Dale\'s shower cap \*\/\}[\s\S]*?<\/g>/;
  if (rgx.test(content)) {
    content = content.replace(rgx, newShowerCapSplash);
    console.log('Regex successfully replaced shower-fixture!');
  }
}

// 3. Replace the entire <g id="arms-group">...</g> block with seamless anatomical arms
const armsStartMarker = '        {/* 6. ARTICULATED CARTOON HANDS & ARMS (Physical actions & comedy gestures) */}';
const armsEndMarker = '        {/* 7. SHORT WIDE NECK & DOUBLE CHIN */}';

const startIndex = content.indexOf(armsStartMarker);
const endIndex = content.indexOf(armsEndMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Failed to locate arms markers!');
  process.exit(1);
}

const newArmsGroup = `        {/* 6. ARTICULATED CARTOON HANDS & ARMS (Seamlessly connected shoulders & natural comic gestures) */}
        <g id="arms-group">
          {/* --- LEFT ARM --- */}
          {action === 'point_sticker' ? (
            <g id="left-arm-point-sticker">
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
          ) : action === 'pinch_nose' ? (
            <g id="left-arm-pinch-nose">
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
          ) : action === 'touch_curtain' ? (
            <g id="left-arm-touch-curtain">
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
          ) : action === 'pull_shirt' ? (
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
          ) : showSoap ? (
            <g id="left-arm-soap">
              {/* Seamless connected arm starting directly from left shoulder */}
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
              {/* Deltoid / bicep shadow and arm hair */}
              <path d="M 142,476 Q 152,492 164,484" stroke={skinShadow} strokeWidth="3" fill="none" strokeLinecap="round" />
              <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                <path d="M 120,470 L 114,467" />
                <path d="M 115,505 L 118,498 L 122,505" />
                <path d="M 140,488 L 143,481 L 147,488" />
              </g>
              {/* Hand holding Green Irish Spring soap bar with white foam bubbles */}
              <g transform="translate(74, 532)">
                {/* Hand palm backing */}
                <ellipse cx="6" cy="6" rx="15" ry="13" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                
                {/* Emerald Green Irish Spring Soap Bar */}
                <g transform="rotate(-15)">
                  {/* Soap Drop Shadow */}
                  <rect x="-32" y="-12" width="46" height="30" rx="8" fill="#064E3B" opacity="0.4" />
                  {/* Main Emerald Green Bar */}
                  <rect x="-34" y="-14" width="46" height="30" rx="8" fill="#047857" stroke="#064E3B" strokeWidth="3" />
                  {/* Top Edge Highlight */}
                  <rect x="-30" y="-11" width="38" height="6" rx="3" fill="#10B981" opacity="0.8" />
                  {/* White Swirl Groove & IRISH text */}
                  <path d="M -24 0 Q -10 6 2 -2" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <text x="-12" y="8" textAnchor="middle" fontSize="7" fontWeight="900" fill="#ECFDF5" fontFamily="Arial Black, Impact, sans-serif">IRISH</text>
                  {/* Coarse Black Hair stuck to soap */}
                  <path d="M -8 -4 Q 0 -8 -4 -1" stroke="#1E1B18" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  {/* Rich Foamy White Lather Suds */}
                  <circle cx="8" cy="-6" r="4.5" fill="#FFFFFF" opacity="0.9" />
                  <circle cx="12" cy="0" r="3.5" fill="#FFFFFF" opacity="0.85" />
                  <circle cx="-28" cy="10" r="4" fill="#FFFFFF" opacity="0.8" />
                  <circle cx="-22" cy="14" r="3" fill="#FFFFFF" opacity="0.75" />
                  <circle cx="2" cy="12" r="3" fill="#FFFFFF" opacity="0.8" />
                </g>

                {/* Chubby Fingers Gripping Front of Soap */}
                <g stroke="#221C16" strokeWidth="4" strokeLinecap="round">
                  <path d="M -16,4 C -18,12 -12,18 -4,16" fill={skin} />
                  <path d="M -4,6 C -6,14 0,20 8,18" fill={skin} />
                  <path d="M 6,6 C 4,14 10,20 18,18" fill={skin} />
                </g>
                {/* Yellow Cartoon Fingernails with Grime */}
                <rect x="-14" y="11" width="6" height="4.5" rx="1.2" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                <rect x="-2" y="13" width="6" height="4.5" rx="1.2" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                <rect x="8" y="13" width="6" height="4.5" rx="1.2" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
              </g>
            </g>
          ) : (
            <g id="left-arm-resting">
              {/* Seamless connected resting arm */}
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
              {/* Deltoid muscle shading when shirtless */}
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
                  d="M 128,575
                     C 110,578 104,592 106,606
                     C 108,620 124,624 138,624
                     C 152,624 162,616 162,598
                     C 162,580 150,574 128,575
                     Z"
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

          {/* --- RIGHT ARM --- */}
          {action === 'sniff_armpit' ? (
            <g id="right-arm-sniff">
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
          ) : action === 'swat_flies' ? (
            <g id="right-arm-swat" transform={\`translate(450, 430) rotate(\${swatAngle}) translate(-450, -430)\`}>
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
          ) : action === 'point_socks' ? (
            <g id="right-arm-point-socks">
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
          ) : action === 'pull_shirt' ? (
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
          ) : action === 'hold_bottle' ? (
            <g id="right-arm-hold-bottle">
              <path
                d={
                  isShirtless
                    ? "M 452,416 C 476,430 482,460 470,490 C 460,515 440,525 420,530 L 415,500 C 440,490 450,470 435,455 C 444,435 448,425 452,416 Z"
                    : "M 456,465 C 480,480 470,520 420,530 L 415,500 C 440,490 450,470 435,455 Z"
                }
                fill={skin}
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              <g transform="translate(370, 460) scale(0.4)">
                <rect x="0" y="50" width="130" height="190" rx="20" fill="#DC2626" stroke="#0F172A" strokeWidth="7" />
                <rect x="40" y="10" width="50" height="40" fill="#0F172A" />
                <rect x="15" y="80" width="100" height="130" rx="10" fill="#F8FAFC" />
                <text x="65" y="125" textAnchor="middle" fontWeight="900" fontSize="24" fill="#B91C1C">18-IN-1</text>
              </g>
              <g transform="translate(415, 520)">
                <ellipse cx="0" cy="0" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                <rect x="-8" y="-4" width="16" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
              </g>
            </g>
          ) : isWaving ? (
            <g id="right-arm-waving">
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
              <g id="waving-hand" transform={\`translate(512, 312) rotate(\${-6 + waveAngle})\`}>
                <path
                  d="M -16,-2
                     C -18,-14 -10,-24 2,-26
                     C 16,-28 24,-16 22,0
                     C 20,14 14,18 4,18
                     C -6,18 -14,10 -16,-2
                     Z"
                  fill={skin}
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M -12,-6
                     C -22,-10 -26,-2 -20,6
                     C -14,12 -8,8 -4,10"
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
          ) : showPhone ? (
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
                <path
                  d="M 396,388 C 390,380 394,370 404,368 C 412,366 416,374 412,384"
                  fill={skin}
                  stroke="#221C16"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path d="M 404,376 C 396,376 392,372 392,368 C 392,364 396,362 404,362" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                <rect x="396" y="363" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                <path d="M 408,386 C 398,386 394,382 394,378 C 394,374 398,372 408,372" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                <rect x="398" y="373" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                <path d="M 410,396 C 400,396 396,392 396,388 C 396,384 400,382 410,382" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                <rect x="400" y="383" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
              </g>
            </g>
          ) : expression === 'drinking' ? null : (
            <g id="right-arm-resting">
              {/* Seamless connected resting arm */}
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
              {/* Deltoid muscle shading when shirtless */}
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
                  d="M 512,575
                     C 530,578 536,592 534,606
                     C 532,620 516,624 502,624
                     C 488,624 478,616 478,598
                     C 478,580 490,574 512,575
                     Z"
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
        </g>\n\n`;

content = content.substring(0, startIndex) + newArmsGroup + content.substring(endIndex);
fs.writeFileSync(targetPath, content, 'utf8');
console.log('ALL ARM FIXES APPLIED SUCCESSFULLY!');
