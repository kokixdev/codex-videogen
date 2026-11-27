import React from 'react';
import { Audio, Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { BathroomShowerScene } from './BathroomShowerScene';
import { PhoneChatScene } from './PhoneChatScene';
import { SplitVotingSceneDay29 } from './SplitVotingSceneDay29';
import { CharacterMarlon } from './CharacterMarlon';
import { GlowUpHUD } from './GlowUpHUD';
import { KineticCaptionsDay29 } from './KineticCaptionsDay29';
import { CommentSticker } from './CommentSticker';

export const GlowUpDay29FullVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // -------------------------------------------------------------
  // CAMERA CONTROLLER: Continuous, smooth easing with ZERO sudden jumps
  // -------------------------------------------------------------
  let cameraScale = 1.0;
  let cameraTranslateX = 0;
  let cameraTranslateY = 0;

  if (frame < 540) {
    // SCENE 1: TUB STANDOFF & COMMENT STICKER (Frames 0 - 540)
    // f0-40: Wide shot (Comment sticker pops in with spring)
    // f40-180: Gentle breathing push-in toward Marlon as he points and waves
    // f180-325: Smooth cinematic push-in on sniffing armpit
    // f325-520: Medium shot on shivering & touching curtain
    // f520-540: Smooth transition into Scene 2
    if (frame < 40) {
      cameraScale = 1.0;
      cameraTranslateY = 0;
    } else if (frame < 180) {
      cameraScale = interpolate(frame, [40, 180], [1.0, 1.06], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [40, 180], [0, -12], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 325) {
      cameraScale = interpolate(frame, [180, 325], [1.06, 1.15], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [180, 325], [-12, -35], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 520) {
      cameraScale = 1.15;
      cameraTranslateY = -35;
    } else {
      cameraScale = interpolate(frame, [520, 540], [1.15, 1.18], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [520, 540], [-35, -40], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else if (frame >= 540 && frame < 1030) {
    // SCENE 2: CRUNCHY T-SHIRT & SOCKS (Frames 540 - 1030)
    // Seamless match from Scene 1 at frame 540: scale 1.18, translateY -40
    if (frame < 760) {
      cameraScale = 1.18;
      cameraTranslateY = -40;
    } else if (frame < 870) {
      // Smooth tilt down to tube socks
      cameraScale = interpolate(frame, [760, 870], [1.18, 1.10], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [760, 870], [-40, 75], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 980) {
      // Tilt back up to Marlon's face & the 3 flies
      cameraScale = interpolate(frame, [870, 980], [1.10, 1.18], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [870, 980], [75, -30], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else {
      // Smooth cinematic pan toward shower ledge artifacts
      cameraScale = interpolate(frame, [980, 1030], [1.18, 1.20], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [980, 1030], [0, 60], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [980, 1030], [-30, -60], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else if (frame >= 1030 && frame < 1530) {
    // SCENE 3: SHOWER LEDGE ARTIFACTS (Frames 1030 - 1530)
    // Seamless match from Scene 2 at frame 1030: scale 1.20, translateX 60, translateY -60
    if (frame < 1220) {
      cameraScale = 1.20;
      cameraTranslateX = 60;
      cameraTranslateY = -60;
    } else if (frame < 1280) {
      // Smooth pan from 18-in-1 bottle over to petrified Irish Spring fossil
      cameraScale = interpolate(frame, [1220, 1280], [1.20, 1.25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1220, 1280], [60, -90], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1220, 1280], [-60, -40], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 1340) {
      cameraScale = 1.25;
      cameraTranslateX = -90;
      cameraTranslateY = -40;
    } else if (frame < 1400) {
      // Smooth pan to loofah
      cameraScale = interpolate(frame, [1340, 1400], [1.25, 1.22], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1340, 1400], [-90, 0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1340, 1400], [-40, -25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 1460) {
      cameraScale = 1.22;
      cameraTranslateX = 0;
      cameraTranslateY = -25;
    } else if (frame < 1505) {
      // Smooth pan to screeching faucet knob
      cameraScale = interpolate(frame, [1460, 1505], [1.22, 1.26], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1460, 1505], [0, -65], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1460, 1505], [-25, -50], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else {
      // Smooth pan back to center as shower turns on
      cameraScale = interpolate(frame, [1505, 1530], [1.26, 1.15], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = interpolate(frame, [1505, 1530], [-65, 0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1505, 1530], [-50, -30], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else if (frame >= 1530 && frame < 2085) {
    // SCENE 4: SHOWER STREAM & FAN DEATH (Frames 1530 - 2085)
    // Seamless match from Scene 3 at frame 1530: scale 1.15, translateX 0, translateY -30
    if (frame < 1750) {
      cameraScale = 1.15;
      cameraTranslateY = -30;
    } else if (frame < 1840) {
      // Smooth cinematic tilt down to sediment swirling down circular drain
      cameraScale = interpolate(frame, [1750, 1840], [1.15, 1.25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1750, 1840], [-30, 150], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 1985) {
      cameraScale = 1.25;
      cameraTranslateY = 150;
    } else if (frame < 2005) {
      // Smooth transition up to exhaust fan
      cameraScale = interpolate(frame, [1985, 2005], [1.25, 1.0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [1985, 2005], [150, 0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 2065) {
      // Centered fan closeup
      cameraScale = 1.0;
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    } else {
      // Smooth transition into towel scene
      cameraScale = interpolate(frame, [2065, 2085], [1.0, 1.05], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    }
  } else if (frame >= 2085 && frame < 2695) {
    // SCENE 5: TOWEL & STEAMY MIRROR REVELATION (Frames 2085 - 2695)
    // Seamless match from Scene 4 at frame 2085: scale 1.05, translateY 0
    if (frame < 2195) {
      cameraScale = 1.05;
      cameraTranslateY = 0;
    } else if (frame < 2260) {
      cameraScale = interpolate(frame, [2195, 2260], [1.05, 1.25], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [2195, 2260], [0, -50], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 2630) {
      cameraScale = 1.25;
      cameraTranslateY = -50;
    } else {
      // Level-up celebration subtle pulse
      const pulse = Math.sin((frame - 2630) * 0.15) * 0.02;
      cameraScale = 1.25 + pulse;
      cameraTranslateY = -50;
    }
  } else if (frame >= 2695 && frame < 3135) {
    // SCENE 6: MAYA TEXTS TUXEDO LEAK (Frames 2695 - 3135)
    if (frame < 2970) {
      cameraScale = 1.0;
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    } else {
      cameraScale = interpolate(frame, [2970, 3010], [1.0, 1.35], {
        easing: Easing.out(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [2970, 3010], [0, -80], {
        easing: Easing.out(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    }
  } else {
    // SCENE 7: INTERACTIVE SPLIT SCREEN VOTE (Frames 3135 - 3550)
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  }

  // -------------------------------------------------------------
  // TIMING TRIGGERS & VALUES
  // -------------------------------------------------------------

  // Mirror wipe progress (starts at frame 2200, finishes at frame 2240)
  const wipeProgress =
    frame >= 2200 && frame < 2695
      ? interpolate(frame, [2200, 2240], [0, 1], { extrapolateRight: 'clamp' })
      : 0;

  // Glow-up percentage: 0% until frame 2630, then jumps to 3%
  const currentGlowUp = frame >= 2630 ? 3 : 0;

  // Whether to hide HUD banner during full-screen modal overlays
  const hideHud = (frame >= 2695 && frame < 2970) || frame >= 3135;

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
      }}
    >
      {/* 1. Synchronized Narration Audio Track */}
      <Audio src={staticFile('glowupDay29/audio.wav')} />

      {/* 2. Top-Left Progression HUD */}
      {!hideHud && (
        <GlowUpHUD
          daysLeft={29}
          glowUpPercent={currentGlowUp}
          align="left"
          eventBannerText="29 DAYS TO THE WEDDING"
        />
      )}

      {/* 3. Opening Comment Pop-in Sticker (Frames 10 to 160) */}
      <CommentSticker startFrame={10} endFrame={160} />

      {/* 4. SCENE RENDERING PIPELINE WITH CAMERA CONTROLLER */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale}) translate(${cameraTranslateX}px, ${cameraTranslateY}px)`,
          transformOrigin: '50% 40%',
        }}
      >
        {/* ========================================================= */}
        {/* SCENE 1: TUB STANDOFF WITH ACTIVE GAGS (Frames 0 - 540)   */}
        {/* ========================================================= */}
        {frame < 540 && (
          <>
            <BathroomShowerScene mode="tub_standoff" />
            <div
              style={{
                position: 'absolute',
                top: 480,
                left: '40%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterMarlon
                glowUpPercent={0}
                expression={
                  frame < 72
                    ? 'shocked'
                    : frame < 124
                    ? 'awkward'
                    : frame < 170
                    ? 'neutral'
                    : frame < 222
                    ? 'disgust'
                    : frame < 338
                    ? 'scared'
                    : frame < 427
                    ? 'awkward'
                    : 'cringe'
                }
                action={
                  frame < 72
                    ? 'point_sticker'
                    : frame < 124
                    ? 'idle'
                    : frame < 170
                    ? 'sniff_armpit'
                    : frame < 222
                    ? 'pinch_nose'
                    : frame < 338
                    ? 'shiver_knees'
                    : frame < 427
                    ? 'touch_curtain'
                    : 'swat_flies'
                }
                showStink={true}
                showFlies={true}
                isWaving={frame >= 72 && frame < 124} // waves at "you chose Marlon"
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 2: T-SHIRT PEEL & SOCKS DEFENSE (Frames 540 - 1030) */}
        {/* ========================================================= */}
        {frame >= 540 && frame < 1030 && (
          <>
            <BathroomShowerScene mode="undress" />
            <div
              style={{
                position: 'absolute',
                top: 480,
                left: '40%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterMarlon
                glowUpPercent={0}
                outfit={frame < 647 ? 'default' : 'shirtless'}
                expression={
                  frame < 647
                    ? 'cringe'
                    : frame < 774
                    ? 'awkward'
                    : frame < 872
                    ? 'neutral'
                    : 'awkward'
                }
                action={
                  frame < 647
                    ? 'pull_shirt'
                    : frame < 774
                    ? 'idle'
                    : frame < 872
                    ? 'point_socks'
                    : 'idle'
                }
                showStink={true}
                showFlies={true}
                isWaving={false}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 3: SHOWER LEDGE ARTIFACTS (Frames 1030 - 1530)      */}
        {/* ========================================================= */}
        {frame >= 1030 && frame < 1530 && (
          <BathroomShowerScene mode="shower_ledge" />
        )}

        {/* ========================================================= */}
        {/* SCENE 4: SHOWER STREAM & VORTEX DRAIN (Frames 1530 - 2005)*/}
        {/* ========================================================= */}
        {frame >= 1530 && frame < 2005 && (
          <>
            <BathroomShowerScene mode="shower_stream" waterOn={true} />
            <div
              style={{
                position: 'absolute',
                top: 450,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterMarlon
                glowUpPercent={0}
                expression={frame >= 1654 ? 'shocked' : 'awkward'}
                outfit="shirtless"
                showShowerCap={true}
                showSoap={true}
                showStink={frame < 1850} // stink washes away
                showFlies={frame < 1700}
                isWaving={false}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 4B: EXHAUST FAN WHEEZES & DIES (Frames 2005 - 2085) */}
        {/* ========================================================= */}
        {frame >= 2005 && frame < 2085 && (
          <BathroomShowerScene
            mode="fan_closeup"
            fanState={frame < 2040 ? 'wheezing' : 'dead'}
          />
        )}

        {/* ========================================================= */}
        {/* SCENE 5: TOWEL & STEAMY MIRROR WIPE (Frames 2085 - 2695)  */}
        {/* ========================================================= */}
        {frame >= 2085 && frame < 2695 && (
          <>
            <BathroomShowerScene
              mode="mirror_wipe"
              wipeProgress={wipeProgress}
            />
            {/* Marlon standing in towel with clean rosy skin */}
            <div
              style={{
                position: 'absolute',
                top: 430,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterMarlon
                glowUpPercent={currentGlowUp}
                outfit="towel"
                showTowel={true}
                expression="smile"
                showStink={true} // faint clean cloud
                showFlies={true} // 1 fly
                isWaving={frame >= 2540 && frame < 2630}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 6: MAYA TEXTS TUXEDO LEAK (Frames 2695 - 3135)      */}
        {/* ========================================================= */}
        {frame >= 2695 && frame < 3135 && (
          <>
            {frame < 2970 ? (
              // 6A: Smartphone Chat
              <PhoneChatScene
                mode="maya_tuxedo"
                relativeFrame={frame - 2695}
              />
            ) : (
              // 6B: Marlon in towel holding phone looking shocked
              <>
                <BathroomShowerScene mode="tub_standoff" />
                <div
                  style={{
                    position: 'absolute',
                    top: 450,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 20,
                  }}
                >
                  <CharacterMarlon
                    glowUpPercent={3}
                    outfit="towel"
                    showTowel={true}
                    showPhone={true}
                    expression="shocked"
                    showStink={true}
                    showFlies={true}
                    isWaving={false}
                    width={860}
                    height={1260}
                  />
                </div>
              </>
            )}
          </>
        )}

        {/* ========================================================= */}
        {/* SCENE 7: INTERACTIVE SPLIT SCREEN VOTE (Frames 3135 - 3550)*/}
        {/* ========================================================= */}
        {frame >= 3135 && (
          <SplitVotingSceneDay29 />
        )}
      </div>

      {/* 5. Synchronized Kinetic Captions */}
      <KineticCaptionsDay29 />
    </div>
  );
};
