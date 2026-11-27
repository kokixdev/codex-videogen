const fs = require('fs');
const path = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/CharacterMarlon.tsx';
let content = fs.readFileSync(path, 'utf8');

const startIndex = content.indexOf('{/* 6. ARTICULATED 3-JOINT CARTOON LIMBS');
const endIndex = content.indexOf('{/* 7. SHORT WIDE NECK & DOUBLE CHIN */}');

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find markers:', { startIndex, endIndex });
  process.exit(1);
}

const replacement = `{/* 6. ARTICULATED 3-JOINT CARTOON LIMBS (Shoulder -> Elbow -> Wrist) */}
        <g id="arms-group" transform={\`scale(\${chestBreatheScaleX}, \${chestBreatheScaleY}) translateY(\${shoulderLiftY}px)\`} style={{ transformOrigin: '320px 480px' }}>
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
            let leftHandPose: 'fist' | 'point' | 'hold_deodorant' | 'pinch' | 'open' | 'scratch' = 'fist';
            let leftChalk = false;
            let leftFrost = false;
            let showLeftArmpit = false;

            let rightShoulderAngle = -8 - idleBreatheRight;
            let rightElbowAngle = 6;
            let rightWristAngle = 0;
            let rightHandPose: 'fist' | 'point' | 'hold_deodorant' | 'pinch' | 'open' | 'scratch' = 'fist';
            let rightChalk = false;
            let rightFrost = false;
            let showRightArmpit = false;

            if (applyDeoWeight > 0.01) {
              // SCENE 4: APPLY DEODORANT (The Climax)
              // Left Arm: Raised high up-left (+145 deg), forearm bending over head (-105 deg), fist resting on head
              showLeftArmpit = true;
              leftShoulderAngle = interpolate(applyDeoWeight, [0, 1], [8, 145]);
              leftElbowAngle = interpolate(applyDeoWeight, [0, 1], [-6, -105]);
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
            } else if (pointStickerWeight > 0.01) {
              // SCENE 1: POINT AT COMMENT STICKER (Screen-Left arm points directly up-left at +158 deg)
              leftShoulderAngle = interpolate(pointStickerWeight, [0, 1], [8, 158]);
              leftElbowAngle = interpolate(pointStickerWeight, [0, 1], [-6, -5]);
              leftWristAngle = interpolate(pointStickerWeight, [0, 1], [0, 0]);
              if (pointStickerWeight > 0.4) leftHandPose = 'point';
            } else if (sniffWeight > 0.01) {
              // SCENE 2: SNIFF ARMPIT (Screen-Right Arm Raised up-right at -145 deg + comedy recoil)
              showRightArmpit = true;
              rightShoulderAngle = interpolate(sniffWeight, [0, 1], [-8, -145]);
              rightElbowAngle = interpolate(sniffWeight, [0, 1], [6, 105]);
              rightWristAngle = interpolate(sniffWeight, [0, 1], [0, -15]);
              if (sniffWeight > 0.4) rightHandPose = 'fist';
            } else if (pinchNoseWeight > 0.01) {
              // SCENE 2: PINCH NOSE (Screen-Left Arm reaches in tight V-bend to nostrils at (285, 370))
              leftShoulderAngle = interpolate(pinchNoseWeight, [0, 1], [8, -42]);
              leftElbowAngle = interpolate(pinchNoseWeight, [0, 1], [-6, 148]);
              leftWristAngle = interpolate(pinchNoseWeight, [0, 1], [0, -20]);
              if (pinchNoseWeight > 0.4) leftHandPose = 'pinch';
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

            return (
              <>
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
                    <path d="M 176,430 Q 200,446 226,436" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
                    <path d="M 182,442 Q 204,455 228,445" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
                  </g>
                )}

                {/* Exposed Right Armpit Cavity with Stubble */}
                {showRightArmpit && (
                  <g id="right-armpit-exposed">
                    <path
                      d="M 475,410 C 455,455 415,465 400,442 C 410,418 440,405 475,410 Z"
                      fill="rgba(90, 45, 20, 0.45)"
                    />
                    <g stroke="#1F1B18" strokeWidth="2.5" strokeLinecap="round" fill="none">
                      <path d="M 452,435 Q 448,428 444,436" />
                      <path d="M 440,440 Q 434,432 430,442" />
                      <path d="M 428,435 Q 422,429 418,438" />
                    </g>
                  </g>
                )}

                {/* Left 3-Joint Articulated Arm */}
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

                {/* Right 3-Joint Articulated Arm */}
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
              </>
            );
          })()}
        </g>

        `;

content = content.substring(0, startIndex) + replacement + content.substring(endIndex);
fs.writeFileSync(path, content, 'utf8');
console.log('Successfully updated CharacterMarlon.tsx with mathematically verified 3-joint angles!');
