const fs = require('fs');
const path = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx';

let content = fs.readFileSync(path, 'utf8');

// Replace right-arm-apply-deodorant with natural anatomical bent arm
const oldRightArmDeo = `<g id="right-arm-apply-deodorant" opacity={applyDeoWeight} transform={\`translate(0, \${Math.sin(frame * 0.8) * 10})\`}>
                    <path
                      d="M 452,416 C 410,430 350,440 260,430 C 230,425 210,440 215,465 C 220,490 250,495 290,485 C 360,470 420,450 452,416 Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />`;

const newRightArmDeo = `<g id="right-arm-apply-deodorant" opacity={applyDeoWeight} transform={\`translate(0, \${Math.sin(frame * 0.8) * 8})\`}>
                    {/* Natural bent arm: shoulder -> elbow -> forearm across chest */}
                    <path
                      d="M 452,416 C 476,424 492,448 488,482 C 484,512 458,524 420,515 C 360,500 290,480 230,465 C 215,455 215,438 230,430 C 265,420 340,435 410,440 C 440,442 448,430 452,416 Z"
                      fill={skin}
                      stroke="#221C16"
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                    />
                    {/* Elbow crease shadow */}
                    <path d="M 470,485 Q 460,495 448,490" stroke={skinShadow} strokeWidth="3" fill="none" strokeLinecap="round" />`;

if (content.includes(oldRightArmDeo)) {
  content = content.replace(oldRightArmDeo, newRightArmDeo);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Successfully updated right-arm-apply-deodorant with anatomical curve!');
} else {
  console.log('oldRightArmDeo not found');
}
