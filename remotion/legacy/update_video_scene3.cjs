const fs = require('fs');
const filePath = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/GlowUpDay28FullVideo.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Camera adjustments for Scene 3A so countertop and faucet remain visible
const oldCam3A = `  } else if (frame < 589) {
    // Scene 3A: Under-Sink Excavation (Tilt Down to Cabinet)
    targetZoom = interpolate(frame, [478, 540, 589], [1.18, 1.22, 1.28], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [478, 589], [-10, 0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [478, 589], [20, 140], {
      easing: Easing.inOut(Easing.cubic),
    });`;

const newCam3A = `  } else if (frame < 589) {
    // Scene 3A: Under-Sink Excavation (Framing Vanity Counter, Open Cabinet & Marlon Reaching In)
    targetZoom = interpolate(frame, [478, 535, 589], [1.12, 1.18, 1.22], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [478, 589], [-20, -5], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [478, 535, 589], [10, 50, 30], {
      easing: Easing.inOut(Easing.cubic),
    });`;

content = content.replace(oldCam3A, newCam3A);

// 2. Scene 2 refinements for sniffing vs nose pinching
const oldScene2 = `        {/* SCENE 2: ARMPIT TEST SNIFF & VIOLENT RECOIL (205 – 478)   */}
        {/* ========================================================= */}
        {frame >= 205 && frame < 478 && (
          <>
            <DeodorantScene mode="bathroom_cabinet" relativeFrame={frame - 205} />
            <div
              style={{
                position: 'absolute',
                top: 420,
                left: '40%',
                transform: 'translateX(-50%)',
                zIndex: 30,
              }}
            >
              <CharacterMarlon
                glowUpPercent={3}
                expression={frame < 260 ? 'disgust' : 'cringe'}
                outfit="towel"
                showTowel={true}
                showStink={true}
                showFlies={true}
                action={frame < 260 ? 'sniff_armpit' : 'pinch_nose'}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}`;

const newScene2 = `        {/* SCENE 2: ARMPIT TEST SNIFF & VIOLENT RECOIL (205 – 478)   */}
        {/* ========================================================= */}
        {frame >= 205 && frame < 478 && (
          <>
            <DeodorantScene mode="bathroom_cabinet" relativeFrame={frame - 205} />
            <div
              style={{
                position: 'absolute',
                top: 420,
                left: '40%',
                transform: 'translateX(-50%)',
                zIndex: 30,
              }}
            >
              <CharacterMarlon
                glowUpPercent={3}
                expression={frame < 275 ? 'disgust' : 'cringe'}
                outfit="towel"
                showTowel={true}
                showStink={true}
                showFlies={true}
                action={frame < 275 ? 'sniff_armpit' : 'pinch_nose'}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}`;

content = content.replace(oldScene2, newScene2);

// 3. Scene 3A: Marlon Excavating Under Sink and Finding the Ancient Deodorant!
const oldScene3A = `        {/* SCENE 3A: UNDER-SINK EXCAVATION (478 – 589)               */}
        {/* ========================================================= */}
        {frame >= 478 && frame < 589 && (
          <>
            <DeodorantScene mode="sink_excavation" relativeFrame={frame - 478} />
            <div
              style={{
                position: 'absolute',
                top: 480,
                left: '38%',
                transform: 'translateX(-50%)',
                zIndex: 30,
              }}
            >
              <CharacterMarlon
                glowUpPercent={3}
                expression="awkward"
                outfit="towel"
                showTowel={true}
                showStink={true}
                showFlies={true}
                action="idle"
                width={860}
                height={1260}
              />
            </div>
          </>
        )}`;

const newScene3A = `        {/* SCENE 3A: UNDER-SINK EXCAVATION & FINDING DEODORANT (478 – 589) */}
        {/* ========================================================= */}
        {frame >= 478 && frame < 589 && (() => {
          // Dynamic 3-stage choreography for finding deodorant under the sink:
          // Stage 1 (478-535): Marlon crouched down reaching his arm into the cabinet
          // Stage 2 (535-565): Shock of discovery as hand grasps the ancient relic
          // Stage 3 (565-589): Standing up triumphantly holding the Old Spice stick in the light!
          const isReaching = frame < 535;
          const isDiscovered = frame >= 535 && frame < 565;
          const isHoldingUp = frame >= 565;

          const marlonTop = interpolate(frame, [478, 535, 565, 589], [450, 455, 430, 405], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.cubic),
          });

          const currentAction = isHoldingUp ? 'hold_relic' : 'reach_cabinet';
          const currentExpression = isHoldingUp ? 'smile' : isDiscovered ? 'shocked' : 'awkward';

          return (
            <>
              <DeodorantScene mode="sink_excavation" relativeFrame={frame - 478} />
              <div
                style={{
                  position: 'absolute',
                  top: marlonTop,
                  left: '28%',
                  transform: 'translateX(-50%)',
                  zIndex: 30,
                }}
              >
                <CharacterMarlon
                  glowUpPercent={3}
                  expression={currentExpression}
                  outfit="towel"
                  showTowel={true}
                  showStink={true}
                  showFlies={true}
                  action={currentAction}
                  width={860}
                  height={1260}
                />
              </div>
            </>
          );
        })()}`;

content = content.replace(oldScene3A, newScene3A);

fs.writeFileSync(filePath, content, 'utf8');
console.log('GlowUpDay28FullVideo.tsx updated successfully with Scene 2 and Scene 3A flow!');
