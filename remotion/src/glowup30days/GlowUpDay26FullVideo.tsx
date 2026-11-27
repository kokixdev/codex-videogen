import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { DentalScene } from './DentalScene';
import { CharacterMarlon } from './CharacterMarlon';
import { GlowUpHUD } from './GlowUpHUD';
import { CommentStickerDay26 } from './CommentStickerDay26';
import { PhoneChatSceneDay26 } from './PhoneChatSceneDay26';
import { SplitVotingSceneDay26 } from './SplitVotingSceneDay26';
import { KineticCaptionsDay26 } from './KineticCaptionsDay26';
import { SplayedToothbrush, PetrifiedToothpaste } from './GroomingProps';

export const GlowUpDay26FullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Screen shake & rotational Dutch-tilt rumble on Sonic Violence scrub (Beat 4: frames 1437 to 1905)
  const isScrubbing = frame >= 1437 && frame < 1905;
  const scrubShakeIntensity = isScrubbing ? 0.75 + Math.sin(frame * 0.4) * 0.25 : 0;
  const screenShakeX = isScrubbing ? Math.sin(frame * 2.4) * 9 * scrubShakeIntensity : 0;
  const screenShakeY = isScrubbing ? Math.cos(frame * 2.8) * 7 * scrubShakeIntensity : 0;
  const scrubRot = isScrubbing ? Math.sin(frame * 3.2) * 1.4 * scrubShakeIntensity : 0;

  // Cinematic organic handheld camera breathing drift
  const handheldX = Math.sin(frame * 0.035) * 4.5 + Math.cos(frame * 0.02) * 2.5;
  const handheldY = Math.cos(frame * 0.04) * 3.5 + Math.sin(frame * 0.015) * 2;
  const handheldRot = Math.sin(frame * 0.025) * 0.35;

  // Crash-zoom impact punch on Sonic Scrub entrance (frame 1437)
  const scrubPunchProgress = spring({
    frame: Math.max(0, frame - 1437),
    fps,
    config: { damping: 9, stiffness: 220, mass: 0.6 },
  });
  const punchZoom = isScrubbing
    ? interpolate(scrubPunchProgress, [0, 1], [0.18, 0], { extrapolateRight: 'clamp' })
    : 0;

  // =========================================================
  // 1. DYNAMIC CINEMATIC CAMERA CONTROLLER (Focal Centered)
  // =========================================================
  let targetZoom = 1.0;
  let targetCamX = 0;
  let targetCamY = 0;
  let camOrigin = '540px 520px';

  if (frame < 345) {
    // Beat 1: Comment Sticker & Opening Dread (Medium Shot)
    camOrigin = '540px 650px';
    targetZoom = interpolate(frame, [0, 100, 345], [1.02, 1.05, 1.08], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [0, 345], [0, -10], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [0, 345], [0, -20], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 816) {
    // Beat 2: Mirror Lean & Lip Inspection (Tight Close-Up on Face & Tartar Fortress)
    camOrigin = '540px 450px';
    targetZoom = interpolate(frame, [345, 450, 816], [1.08, 1.58, 1.55], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [345, 450, 816], [-10, -22, -18], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [345, 450, 816], [-20, -48, -40], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1040) {
    // Beat 3A: Countertop Tool Retrieval (Pan down toward marble countertop & tumbler)
    camOrigin = '540px 960px';
    targetZoom = interpolate(frame, [816, 900, 1040], [1.45, 1.36, 1.34], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [816, 1040], [-18, 0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [816, 1040], [-40, -180], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1437) {
    // Beat 3B: Choking Python Paste Squeeze at Chest Level
    camOrigin = '540px 560px';
    targetZoom = interpolate(frame, [1040, 1140, 1437], [1.34, 1.38, 1.35], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1040, 1437], [0, -8], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1040, 1437], [-180, -35], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1905) {
    // Beat 4: Sonic Violence Scrub & Volcanic Foaming Close-Up
    camOrigin = '540px 420px';
    targetZoom = interpolate(frame, [1437, 1550, 1905], [1.38, 1.68, 1.58], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1437, 1905], [-8, -15], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1437, 1905], [-35, -45], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 2475) {
    // Beat 5: Spit, Rinse & Mirror Revelation (+14% Glow-Up Shine)
    camOrigin = '540px 480px';
    targetZoom = interpolate(frame, [1905, 2070, 2220, 2475], [1.58, 1.35, 1.32, 1.25], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1905, 2475], [-15, 0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1905, 2475], [-45, -20], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 2856) {
    // Beat 6: Maya's GPS Glare Text Notification
    camOrigin = '540px 650px';
    targetZoom = interpolate(frame, [2475, 2580, 2750, 2856], [1.25, 1.28, 1.22, 1.0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [2475, 2856], [0, 15], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [2475, 2856], [-20, 0], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else {
    // Beat 7: Interactive Split Voting Screen (Full Frame Neutral)
    camOrigin = '540px 960px';
    targetZoom = 1.0;
    targetCamX = 0;
    targetCamY = 0;
  }

  // =========================================================
  // 2. DYNAMIC HUD & PROGRESSION LOGIC (10% -> 14%)
  // =========================================================
  let curGlowUp = 10;
  if (frame >= 2380 && frame < 2475) {
    curGlowUp = Math.round(
      interpolate(frame, [2380, 2460], [10, 14], {
        easing: Easing.out(Easing.back(1.4)),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    );
  } else if (frame >= 2475) {
    curGlowUp = 14;
  }

  // =========================================================
  // 3. SCENE MODE, CHARACTER ACTION & STAGING LOGIC
  // =========================================================
  let sceneMode:
    | 'vanity_main'
    | 'lip_inspection'
    | 'countertop_macro'
    | 'sonic_scrub'
    | 'mirror_revelation' = 'vanity_main';

  let charAction: any = 'idle';
  let charExpression: any = 'neutral';
  let teethState: 'yellow_plaque' | 'brushing' | 'clean_sparkle' | 'default' = 'yellow_plaque';

  let marlonLeft = '30%';
  let marlonTop = '405px';
  let marlonScale = 1.18;

  if (frame < 345) {
    // Beat 1: Comment Sticker & Opening Dread
    sceneMode = 'vanity_main';
    charAction = frame < 200 ? 'point_sticker' : 'idle';
    charExpression = 'awkward';
    teethState = 'yellow_plaque';
    marlonLeft = '30%';
    marlonTop = '405px';
    marlonScale = 1.18;
  } else if (frame < 816) {
    // Beat 2: Mirror Lean & Lip Inspection
    sceneMode = 'lip_inspection';
    charAction = 'pull_lip';
    charExpression = frame > 680 ? 'disgust' : 'awkward';
    teethState = 'yellow_plaque';
    marlonLeft = '27%';
    marlonTop = '395px';
    marlonScale = 1.20;
  } else if (frame < 1040) {
    // Beat 3A: Countertop Tool Retrieval (Marlon standing at vanity, looking down at tools)
    sceneMode = 'countertop_macro';
    charAction = 'reach_drawer';
    charExpression = 'neutral';
    teethState = 'yellow_plaque';
    marlonLeft = '40px';
    marlonTop = '380px';
    marlonScale = 1.15;
  } else if (frame < 1437) {
    // Beat 3B: Choking Python Paste Squeeze
    sceneMode = 'countertop_macro';
    charAction = 'squeeze_paste';
    charExpression = frame > 1280 ? 'shocked' : 'cringe';
    teethState = 'yellow_plaque';
    marlonLeft = '25%';
    marlonTop = '390px';
    marlonScale = 1.15;
  } else if (frame < 1905) {
    // Beat 4: Sonic Violence Scrub Climax!
    sceneMode = 'sonic_scrub';
    charAction = 'brush_teeth';
    charExpression = 'shocked_pain';
    teethState = 'brushing';
    marlonLeft = '26%';
    marlonTop = '375px';
    marlonScale = 1.22;
  } else if (frame < 2070) {
    // Beat 5A: Basin Spit Tidal Wave
    sceneMode = 'vanity_main';
    charAction = 'rinse_spit';
    charExpression = 'shocked';
    teethState = 'brushing';
    marlonLeft = '28%';
    marlonTop = '430px';
    marlonScale = 1.16;
  } else if (frame < 2475) {
    // Beat 5B: Mirror Level-Up Revelation (+14%)
    sceneMode = 'mirror_revelation';
    charAction = 'smile_reveal';
    charExpression = 'smile';
    teethState = 'clean_sparkle';
    marlonLeft = '26%';
    marlonTop = '390px';
    marlonScale = 1.20;
  } else if (frame < 2856) {
    // Beat 6: Maya's GPS Glare Text Reaction
    sceneMode = 'vanity_main';
    charAction = 'idle';
    charExpression = 'blush';
    teethState = 'clean_sparkle';
    marlonLeft = '29%';
    marlonTop = '405px';
    marlonScale = 1.18;
  } else {
    // Beat 7: Interactive Split Voting Screen
    teethState = 'clean_sparkle';
  }

  // Audio track (synchronized master narration)
  const masterAudio = staticFile('glowupDay26/audio.wav');

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0A1810',
        overflow: 'hidden',
      }}
    >
      {/* Synchronized Master Narration Audio */}
      <Audio src={masterAudio} />

      {/* Camera-Controlled World Layer (Beats 1-6) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          transform: `scale(${targetZoom + punchZoom}) translate(${targetCamX + screenShakeX + handheldX}px, ${targetCamY + screenShakeY + handheldY}px) rotate(${handheldRot + scrubRot}deg)`,
          transformOrigin: camOrigin,
          opacity: frame >= 2856 ? 0 : 1, // Fades cleanly into split voting screen
        }}
      >
        {/* Stage 1: Environment & Vanity Sink Suite */}
        <DentalScene mode={sceneMode} relativeFrame={frame} />

        {/* High-Action Sonic Violence Flashing Cyan Vignette */}
        {isScrubbing && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 1080,
              height: 1920,
              pointerEvents: 'none',
              zIndex: 38,
              boxShadow: `inset 0 0 ${70 + Math.sin(frame * 1.5) * 35}px rgba(56, 189, 248, ${0.4 + Math.sin(frame * 1.8) * 0.22})`,
            }}
          />
        )}

        {/* Stage 2 & 3: Marlon Character Rigging & Kinematics */}
        <div
          style={{
            position: 'absolute',
            top: marlonTop,
            left: marlonLeft,
            transform: `scale(${marlonScale})`,
            transformOrigin: 'top center',
            zIndex: 40,
          }}
        >
          <CharacterMarlon
            outfit="towel"
            showTowel={true}
            action={charAction}
            expression={charExpression}
            eyebrowState="two_brows"
            teethState={teethState}
            glowUpPercent={curGlowUp}
            showStink={curGlowUp < 14}
            showFlies={curGlowUp < 14}
            width={720}
            height={1080}
          />
        </div>

        {/* BEAT 3B: FOREGROUND MACRO PYTHON SQUEEZE OVERLAY (In front of Marlon) */}
        {sceneMode === 'countertop_macro' && frame >= 1040 && frame < 1437 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 1080,
              height: 1920,
              zIndex: 50,
              pointerEvents: 'none',
            }}
          >
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', top: 0, left: 0 }}>
              {/* Soft dark cinematic vignette */}
              <rect x="0" y="0" width="1080" height="1920" fill="#030712" opacity="0.4" />

              {/* Radial spotlight cone beam centered on held tube */}
              <circle cx="540" cy="880" r="320" fill="#BAE6FD" opacity="0.22" filter="blur(30px)" />

              {/* Forensic Inspection Badge cleanly below character hands */}
              <g transform="translate(540, 1180)">
                <rect x="-230" y="-24" width="460" height="48" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" opacity="0.95" />
                <text x="0" y="8" textAnchor="middle" fill="#38BDF8" fontSize="18" fontWeight="900" fontFamily="Impact">
                  🏺 2017 TARTAR-CONTROL: SOLID CHALK
                </text>
              </g>
            </svg>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* UI OVERLAYS & NARRATIVE CARDS (Fixed Viewport, Not Scaled) */}
      {/* ========================================================= */}
      {/* 1. Master HUD Banner */}
      {frame < 2856 && (
        <GlowUpHUD
          daysLeft={26}
          glowUpPercent={curGlowUp}
          eventBannerText="26 DAYS TO THE WEDDING"
          align="left"
        />
      )}

      {/* 2. Beat 1 Top Voted Comment Sticker */}
      {frame >= 8 && frame < 345 && (
        <div
          style={{
            position: 'absolute',
            top: 260,
            left: 200,
            zIndex: 55,
          }}
        >
          <CommentStickerDay26 startFrame={8} width={680} />
        </div>
      )}

      {/* 3. Beat 6 Maya's GPS Glare Text Reaction */}
      {frame >= 2475 && frame < 2856 && (
        <PhoneChatSceneDay26 />
      )}

      {/* 4. Beat 7 Interactive Split Voting Dilemma (Full Screen) */}
      {frame >= 2856 && (
        <SplitVotingSceneDay26 />
      )}

      {/* 5. Synchronized Kinetic Subtitle Engine */}
      <KineticCaptionsDay26 />
    </div>
  );
};
