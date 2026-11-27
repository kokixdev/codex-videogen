import React from 'react';
import {
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { DeodorantScene } from './DeodorantScene';
import { CharacterMarlon } from './CharacterMarlon';
import { GlowUpHUD } from './GlowUpHUD';
import { CommentStickerDay28 } from './CommentStickerDay28';
import { PhoneChatSceneDay28 } from './PhoneChatSceneDay28';
import { SplitVotingSceneDay28 } from './SplitVotingSceneDay28';
import { KineticCaptionsDay28 } from './KineticCaptionsDay28';

export const GlowUpDay28FullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================
  // 1. UNIFIED CONTINUOUS MATHEMATICAL CAMERA CONTROLLER
  // =========================================================
  let targetZoom = 1.0;
  let targetCamX = 0;
  let targetCamY = 0;

  if (frame < 205) {
    // Scene 1: Comment Sticker & Opening (Medium Shot)
    targetZoom = interpolate(frame, [0, 80, 205], [1.0, 1.02, 1.05], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [0, 205], [0, -15], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [0, 205], [0, -10], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 478) {
    // Scene 2: Armpit Test Sniff & Violent Recoil (Close-Up on Marlon)
    targetZoom = interpolate(frame, [205, 270, 380, 478], [1.05, 1.25, 1.28, 1.18], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [205, 270, 380, 478], [-15, -35, -30, -10], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [205, 270, 380, 478], [-10, -25, -20, 20], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 589) {
    // Scene 3A: Under-Sink Excavation (Framing Vanity Counter, Open Cabinet & Marlon Reaching In)
    targetZoom = interpolate(frame, [478, 535, 589], [1.12, 1.18, 1.22], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [478, 589], [-20, -5], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [478, 535, 589], [10, 50, 30], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 825) {
    // Scene 3B: Extreme Close-Up on Ancient Old Spice Stick
    targetZoom = interpolate(frame, [589, 650, 780, 825], [1.28, 1.45, 1.48, 1.35], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [589, 825], [0, 10], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [589, 825], [140, 100], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1160) {
    // Scene 4: Chalk Application & Fly Freezing Climax
    targetZoom = interpolate(frame, [825, 890, 1050, 1160], [1.35, 1.30, 1.32, 1.15], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [825, 1160], [10, -15], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [825, 1160], [100, -15], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1468) {
    // Scene 5: Mirror Revelation & Level-Up to 7%
    targetZoom = interpolate(frame, [1160, 1260, 1400, 1468], [1.15, 1.18, 1.15, 1.10], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1160, 1468], [-15, 0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1160, 1468], [-15, -10], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1727) {
    // Scene 6: Maya's White Shirt Text Warning
    targetZoom = interpolate(frame, [1468, 1550, 1680, 1727], [1.10, 1.18, 1.18, 1.0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1468, 1727], [0, 20], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1468, 1727], [-10, -20], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else {
    // Scene 7: Interactive Split-Screen Dilemma
    targetZoom = 1.0;
    targetCamX = 0;
    targetCamY = 0;
  }

  // Dynamic Glow-Up Counter: 3% initially, ticks to 7% at frame 1300!
  const currentGlowUp = interpolate(frame, [1280, 1340], [3, 7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: '#0A1810',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* MASTER AUDIO TRACK */}
      <Audio src={staticFile('audio.wav')} />

      {/* CONTINUOUS CAMERA RIG WRAPPER */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          transform: `scale(${targetZoom}) translate(${targetCamX}px, ${targetCamY}px)`,
          transformOrigin: '540px 960px',
        }}
      >
        {/* ========================================================= */}
        {/* SCENE 1: COMMENT STICKER & OPENING (0 – 205)             */}
        {/* ========================================================= */}
        {frame < 205 && (
          <>
            <DeodorantScene mode="bathroom_cabinet" relativeFrame={frame} />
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
                expression="awkward"
                outfit="towel"
                showTowel={true}
                showStink={true}
                showFlies={true} // 1 fly surviving
                action="point_sticker"
                width={860}
                height={1260}
              />
            </div>
            {/* Opening Bouncy Comment Sticker */}
            <div style={{ position: 'absolute', top: 220, left: 220 }}>
              <CommentStickerDay28 startFrame={10} width={640} />
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 2: ARMPIT TEST SNIFF & VIOLENT RECOIL (205 – 478)   */}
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
        )}

        {/* ========================================================= */}
        {/* SCENE 3A: UNDER-SINK EXCAVATION & FINDING DEODORANT (478 – 589) */}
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
        })()}

        {/* ========================================================= */}
        {/* SCENE 3B: EXTREME CLOSE-UP: ANCIENT OLD SPICE (589 – 825) */}
        {/* ========================================================= */}
        {frame >= 589 && frame < 825 && (
          <>
            <DeodorantScene mode="old_spice_closeup" relativeFrame={frame - 589} />
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 4: CHALK APPLICATION & FLY FREEZING (825 – 1160)    */}
        {/* ========================================================= */}
        {frame >= 825 && frame < 1160 && (
          <>
            <DeodorantScene mode="chalk_application" relativeFrame={frame - 825} />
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
                expression={frame < 960 ? 'shocked' : 'scared'}
                outfit="towel"
                showTowel={true}
                showDeodorant={true}
                action="apply_deodorant"
                showStink={frame < 980}
                showFlies={false} // Fly is frozen by the chalk!
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 5: MIRROR REVELATION & LEVEL-UP TO 7% (1160 – 1468) */}
        {/* ========================================================= */}
        {frame >= 1160 && frame < 1468 && (
          <>
            <DeodorantScene mode="mirror_sparkle" relativeFrame={frame - 1160} />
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
                glowUpPercent={Math.round(currentGlowUp)}
                expression="smile"
                outfit="towel"
                showTowel={true}
                showStink={false} // Completely neutralized!
                showFlies={false}
                action="idle"
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 6: MAYA'S WHITE SHIRT WARNING TEXT (1468 – 1727)    */}
        {/* ========================================================= */}
        {frame >= 1468 && frame < 1727 && (
          <>
            <DeodorantScene mode="bathroom_cabinet" relativeFrame={frame - 1468} />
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
                glowUpPercent={7}
                expression="cringe"
                outfit="towel"
                showTowel={true}
                showPhone={true}
                showStink={false}
                showFlies={false}
                action="idle"
                width={860}
                height={1260}
              />
            </div>
            {/* Maya's Warning Card */}
            <PhoneChatSceneDay28 />
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 7: INTERACTIVE SPLIT-SCREEN VOTE (1727 – 1980)      */}
        {/* ========================================================= */}
        {frame >= 1727 && (
          <SplitVotingSceneDay28 />
        )}
      </div>

      {/* TOP HEADS-UP DISPLAY (HUD) - Always visible in Scenes 1-6 */}
      {frame < 1727 && (
        <GlowUpHUD
          daysLeft={28}
          glowUpPercent={Math.round(currentGlowUp)}
          eventBannerText="28 DAYS TO THE WEDDING"
        />
      )}

      {/* WORD-LEVEL KINETIC SUBTITLES - Active across entire narration */}
      {frame < 1727 && <KineticCaptionsDay28 />}
    </div>
  );
};
