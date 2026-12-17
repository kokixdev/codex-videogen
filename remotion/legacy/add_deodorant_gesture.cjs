const fs = require('fs');
const path = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx';

let content = fs.readFileSync(path, 'utf8');

// 1. Add showDeodorant to props interface
content = content.replace(
  "showSoap?: boolean;",
  "showSoap?: boolean;\n  showDeodorant?: boolean;"
);

// 2. Add apply_deodorant to action union
content = content.replace(
  "| 'hold_bottle';",
  "| 'hold_bottle'\n    | 'apply_deodorant';"
);

// 3. Add default prop value
content = content.replace(
  "showSoap = false,",
  "showSoap = false,\n  showDeodorant = false,"
);

// 4. Add applyDeoWeight in gesture weights
const oldWeightMarker = "const pointStickerWeight = interpolate(frame, [0, 14, 60, 72]";
const newWeightBlock = `const applyDeoWeight = action === 'apply_deodorant' || showDeodorant ? 1 : 0;
  const isSniffingAction = action === 'sniff_armpit';

  const pointStickerWeight = action === 'point_sticker'
    ? 1
    : interpolate(frame, [0, 14, 60, 72]`;

content = content.replace(oldWeightMarker, newWeightBlock);

// 5. Update sniffWeight to also respond to action === 'sniff_armpit'
content = content.replace(
  "const sniffWeight = interpolate(frame, [170, 185, 210, 222]",
  "const sniffWeight = isSniffingAction ? 1 : interpolate(frame, [170, 185, 210, 222]"
);

// 6. Add apply_deodorant gesture to left arm and right arm
const leftArmMarker = "{/* --- LEFT ARM GESTURES --- */}";
const newLeftArmDeo = `{/* --- LEFT ARM GESTURES --- */}
                {applyDeoWeight > 0.01 && (
                  <g id="left-arm-raised-deodorant" opacity={applyDeoWeight}>
                    <path
                      d="M 188,416 C 158,390 125,320 115,250 C 110,200 145,190 165,210 C 185,230 170,300 180,350 C 185,385 188,405 188,416 Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(145, 195) rotate(-20)">
                      <ellipse cx="0" cy="0" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <path d="M-8,-4 Q0,-12 8,-4" fill={skin} stroke="#221C16" strokeWidth="3" />
                    </g>
                  </g>
                )}`;

content = content.replace(leftArmMarker, newLeftArmDeo);

const rightArmMarker = "{/* --- RIGHT ARM GESTURES --- */}";
const newRightArmDeo = `{/* --- RIGHT ARM GESTURES --- */}
                {applyDeoWeight > 0.01 && (
                  <g id="right-arm-apply-deodorant" opacity={applyDeoWeight} transform={\`translate(0, \${Math.sin(frame * 0.8) * 10})\`}>
                    <path
                      d="M 452,416 C 410,430 350,440 260,430 C 230,425 210,440 215,465 C 220,490 250,495 290,485 C 360,470 420,450 452,416 Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    <g id="hand-holding-old-spice" transform="translate(210, 440)">
                      <rect x="-18" y="-45" width="36" height="58" rx="8" fill="#1D4ED8" stroke="#0F172A" strokeWidth="3.5" />
                      <rect x="-14" y="-32" width="28" height="16" rx="3" fill="#DC2626" />
                      <path d="M -14,-45 C -14,-58 14,-58 14,-45 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
                      <ellipse cx="0" cy="0" rx="16" ry="14" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                      <path d="M -12,-6 Q 0,-14 12,-6" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <path d="M -10,4 Q 0,-4 10,4" stroke="#221C16" strokeWidth="3.5" fill="none" />
                      <rect x="-6" y="-8" width="12" height="5" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                    </g>
                  </g>
                )}`;

content = content.replace(rightArmMarker, newRightArmDeo);

// 7. Update leftActive and rightActive to include applyDeoWeight
content = content.replace(
  "const leftActive = Math.max(pointStickerWeight, pinchNoseWeight, touchCurtainWeight, isPullingShirt ? 1 : 0, showSoap ? 1 : 0);",
  "const leftActive = Math.max(pointStickerWeight, pinchNoseWeight, touchCurtainWeight, isPullingShirt ? 1 : 0, showSoap ? 1 : 0, applyDeoWeight);"
);
content = content.replace(
  "const rightActive = Math.max(waveWeight, sniffWeight, swatWeight, pointSocksWeight, isPullingShirt ? 1 : 0, showPhone ? 1 : 0);",
  "const rightActive = Math.max(waveWeight, sniffWeight, swatWeight, pointSocksWeight, isPullingShirt ? 1 : 0, showPhone ? 1 : 0, applyDeoWeight);"
);

fs.writeFileSync(path, content, 'utf8');
console.log('Successfully added apply_deodorant gesture to CharacterMarlon.tsx!');
