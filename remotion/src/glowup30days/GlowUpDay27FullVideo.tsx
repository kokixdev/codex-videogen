import React from 'react';
import {
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { UnibrowScene } from './UnibrowScene';
import { CharacterMarlon } from './CharacterMarlon';
import { GlowUpHUD } from './GlowUpHUD';
import { CommentStickerDay27 } from './CommentStickerDay27';
import { PhoneChatSceneDay27 } from './PhoneChatSceneDay27';
import { SplitVotingSceneDay27 } from './SplitVotingSceneDay27';
import { KineticCaptionsDay27 } from './KineticCaptionsDay27';
import { OpenVanityDrawer, RustyTweezers } from './GroomingProps';

export const GlowUpDay27FullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Screen shake on dramatic yank climax (Frames 1111 to 1250)
  const isYankClimax = frame >= 1111 && frame < 1250;
  const shakeIntensity = isYankClimax ? Math.max(0, 1 - (frame - 1111) / 100) : 0;
  const screenShakeX = isYankClimax ? Math.sin(frame * 1.8) * 12 * shakeIntensity : 0;
  const screenShakeY = isYankClimax ? Math.cos(frame * 2.2) * 10 * shakeIntensity : 0;

  // =========================================================
  // 1. DYNAMIC CINEMATIC CAMERA CONTROLLER (Focal Centered)
  // =========================================================
  let targetZoom = 1.0;
  let targetCamX = 0;
  let targetCamY = 0;
  let camOrigin = '540px 520px'; // Focus on Marlon's upper torso and face

  if (frame < 358) {
    // Beat 1: Comment Sticker & Opening Dread (Medium Shot)
    camOrigin = '540px 650px';
    targetZoom = interpolate(frame, [0, 100, 358], [1.02, 1.05, 1.08], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [0, 358], [0, -10], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [0, 358], [0, -20], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 665) {
    // Beat 2: Mirror Lean & Unibrow Tug (Tight Close-Up on Face & Brow)
    camOrigin = '540px 450px';
    targetZoom = interpolate(frame, [358, 460, 665], [1.08, 1.62, 1.58], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [358, 460, 665], [-10, -25, -20], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [358, 460, 665], [-20, -50, -40], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 820) {
    // Beat 3A: Dedicated Vanity Drawer Excavation (Pan down onto open drawer)
    camOrigin = '540px 960px';
    targetZoom = interpolate(frame, [665, 720, 820], [1.45, 1.38, 1.35], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [665, 720, 820], [-20, 0, 0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [665, 720, 820], [-40, -220, -200], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1020) {
    // Beat 3B: Forensic Macro View of Clinton-Era Tweezers (Medium close-up)
    camOrigin = '540px 520px';
    targetZoom = interpolate(frame, [820, 890, 1020], [1.38, 1.35, 1.38], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [820, 1020], [0, -10], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [820, 1020], [-200, -30], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1440) {
    // Beat 4: Extreme Close-Up on Unibrow Pluck & Shockwave YANK!
    camOrigin = '540px 420px';
    targetZoom = interpolate(frame, [1020, 1111, 1254, 1440], [1.38, 1.75, 1.72, 1.48], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1020, 1111, 1440], [-10, -20, -15], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1020, 1111, 1440], [-30, -45, -35], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 1740) {
    // Beat 5: Mirror Revelation & Level-Up to 10%
    camOrigin = '540px 480px';
    targetZoom = interpolate(frame, [1440, 1540, 1660, 1740], [1.48, 1.40, 1.36, 1.28], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1440, 1740], [-15, 0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1440, 1740], [-35, -20], {
      easing: Easing.inOut(Easing.cubic),
    });
  } else if (frame < 2160) {
    // Beat 6: Maya's Cryptid Text Notification
    camOrigin = '540px 650px';
    targetZoom = interpolate(frame, [1740, 1850, 2050, 2160], [1.28, 1.30, 1.25, 1.0], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamX = interpolate(frame, [1740, 2160], [0, 20], {
      easing: Easing.inOut(Easing.cubic),
    });
    targetCamY = interpolate(frame, [1740, 2160], [-20, 0], {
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
  // 2. DYNAMIC HUD & PROGRESSION LOGIC (7% -> 10%)
  // =========================================================
  let curGlowUp = 7;
  if (frame >= 1540 && frame < 1650) {
    curGlowUp = Math.round(
      interpolate(frame, [1540, 1640], [7, 10], {
        easing: Easing.out(Easing.back(1.4)),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    );
  } else if (frame >= 1650) {
    curGlowUp = 10;
  }

  // =========================================================
  // 3. SCENE MODE, CHARACTER ACTION & STAGING LOGIC
  // =========================================================
  let sceneMode: 'vanity_main' | 'drawer_excavation' | 'tweezer_macro' | 'pluck_climax' | 'mirror_reflection' = 'vanity_main';
  let charAction: any = 'idle';
  let charExpression: any = 'neutral';
  let eyebrowState: 'unibrow' | 'tugging' | 'severing' | 'two_brows' = 'unibrow';

  let marlonLeft = '32%';
  let marlonTop = '405px';
  let marlonScale = 1.18;

  if (frame < 358) {
    // Beat 1: Comment Sticker & Opening Dread
    sceneMode = 'vanity_main';
    charAction = frame < 220 ? 'point_sticker' : 'idle';
    charExpression = 'awkward';
    eyebrowState = 'unibrow';
    marlonLeft = '32%';
    marlonTop = '405px';
    marlonScale = 1.18;
  } else if (frame < 665) {
    // Beat 2: Mirror Lean & Unibrow Tug
    sceneMode = 'vanity_main';
    charAction = frame > 410 ? 'touch_brow' : 'idle';
    charExpression = frame > 410 ? 'disgust' : 'awkward';
    eyebrowState = frame > 410 ? 'tugging' : 'unibrow';
    marlonLeft = '28%';
    marlonTop = '390px';
    marlonScale = 1.20;
  } else if (frame < 820) {
    // Beat 3A: Drawer Excavation (Marlon leaning from left into open center drawer)
    sceneMode = 'drawer_excavation';
    charAction = 'reach_drawer';
    charExpression = 'neutral';
    eyebrowState = 'unibrow';
    marlonLeft = '-220px';
    marlonTop = '260px';
    marlonScale = 1.05;
  } else if (frame < 1020) {
    // Beat 3B: Inspecting Clinton Tweezers Held Upright in Hand
    sceneMode = 'tweezer_macro';
    charAction = 'hold_tweezers';
    charExpression = 'shocked';
    eyebrowState = 'unibrow';
    marlonLeft = '24%';
    marlonTop = '380px';
    marlonScale = 1.15;
  } else if (frame < 1440) {
    // Beat 4: The Traumatic Pluck Climax!
    sceneMode = 'pluck_climax';
    charAction = 'pluck_yank';
    charExpression = 'shocked_pain';
    eyebrowState = frame < 1254 ? 'severing' : 'two_brows';
    marlonLeft = '26%';
    marlonTop = '370px';
    marlonScale = 1.25;
  } else if (frame < 1740) {
    // Beat 5: Mirror Level-Up Revelation
    sceneMode = 'mirror_reflection';
    charAction = 'touch_two_brows';
    charExpression = 'smile';
    eyebrowState = 'two_brows';
    marlonLeft = '26%';
    marlonTop = '385px';
    marlonScale = 1.20;
  } else if (frame < 2160) {
    // Beat 6: Maya's Cryptid Text Reaction
    sceneMode = 'vanity_main';
    charAction = 'idle';
    charExpression = 'cringe';
    eyebrowState = 'two_brows';
    marlonLeft = '30%';
    marlonTop = '405px';
    marlonScale = 1.18;
  } else {
    // Beat 7: Interactive Split Voting Screen
    eyebrowState = 'two_brows';
  }

  // Audio track (synchronized master narration)
  const masterAudio = staticFile('glowupDay27/audio.wav');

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
          transform: `scale(${targetZoom}) translate(${targetCamX + screenShakeX}px, ${targetCamY + screenShakeY}px)`,
          transformOrigin: camOrigin,
          opacity: frame >= 2160 ? 0 : 1, // Fades cleanly into split voting screen
        }}
      >
        {/* Stage 1: Environment & Vanity Sink Suite */}
        <UnibrowScene mode={sceneMode} relativeFrame={frame} />

        {/* BEAT 3A: HERO OPEN VANITY DRAWER (Front & Center View with Full Clutter) */}
        {sceneMode === 'drawer_excavation' && (
          <div
            style={{
              position: 'absolute',
              top: '580px',
              left: '260px',
              zIndex: 38,
            }}
          >
            {/* Informative Finder Badge */}
            <div
              style={{
                position: 'absolute',
                top: '-45px',
                left: '240px',
                backgroundColor: '#1E293B',
                border: '2.5px solid #FDE047',
                borderRadius: '12px',
                padding: '6px 20px',
                color: '#FDE047',
                fontWeight: 900,
                fontSize: '15px',
                letterSpacing: '1px',
                zIndex: 45,
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.5)',
              }}
            >
              🎯 TARGET: 1996 RUSTY TWEEZERS
            </div>

            <OpenVanityDrawer
              width={780}
              height={520}
              rummageOffset={Math.sin((frame - 665) * 0.16)}
              isTweezerGrasped={frame >= 760}
            />
          </div>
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
            eyebrowState={eyebrowState}
            glowUpPercent={curGlowUp}
            showStink={true}
            showFlies={true}
            width={720}
            height={1080}
          />
        </div>

        {/* BEAT 3B: FOREGROUND MACRO TWEEZER INSPECTION OVERLAY (Z-Index 50: In Front of Marlon) */}
        {sceneMode === 'tweezer_macro' && (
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
              {/* Soft dark cinematic vignette focusing on held tweezers */}
              <rect x="0" y="0" width="1080" height="1920" fill="#030712" opacity="0.45" />

              {/* Radial spotlight cone beam centered directly on Marlon's hand holding tweezers */}
              <circle cx="645" cy="880" r="300" fill="#FEF08A" opacity="0.22" filter="blur(30px)" />

              {/* Forensic Target Reticle around the held tweezers */}
              <circle cx="645" cy="880" r="80" stroke="#FDE047" strokeWidth="3" strokeDasharray="8 6" fill="none" opacity="0.85" />
              <circle cx="645" cy="880" r="5" fill="#EF4444" opacity="0.9" />

              {/* Forensic Inspection Badges below the held tool */}
              <g transform="translate(540, 1020)">
                <rect x="-240" y="-30" width="480" height="60" rx="16" fill="#1E293B" stroke="#F59E0B" strokeWidth="3" />
                <text x="0" y="10" textAnchor="middle" fill="#FDE047" fontSize="22" fontWeight="900" fontFamily="Impact">
                  ⚠️ SANITY CHECK: 1996 CLINTON ERA
                </text>
              </g>
              <g transform="translate(540, 1090)">
                <rect x="-220" y="-22" width="440" height="44" rx="12" fill="#0F172A" stroke="#EF4444" strokeWidth="2.5" />
                <text x="0" y="7" textAnchor="middle" fill="#FCA5A5" fontSize="17" fontWeight="bold" fontFamily="sans-serif">
                  TIPS: MISALIGNED & RUSTY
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
      {frame < 2160 && (
        <GlowUpHUD
          daysLeft={27}
          glowUpPercent={curGlowUp}
          eventBannerText="27 DAYS TO THE WEDDING"
          align="left"
        />
      )}

      {/* 2. Beat 1: Top-Voted Comment Sticker Pop-in (Frames 10 to 320) */}
      {frame >= 10 && frame < 320 && (
        <div
          style={{
            position: 'absolute',
            top: 290,
            left: 54,
            zIndex: 55,
          }}
        >
          <CommentStickerDay27 startFrame={10} width={620} />
        </div>
      )}

      {/* 3. Beat 6: Maya's Cryptid Text Notification (Frames 1740 to 2160) */}
      {frame >= 1740 && frame < 2160 && <PhoneChatSceneDay27 />}

      {/* 4. Beat 7: Interactive Split Voting Screen (Frames 2160 to 2536) */}
      {frame >= 2160 && <SplitVotingSceneDay27 />}

      {/* 5. Kinetic Subtitles (Millisecond Word Timestamps) */}
      <KineticCaptionsDay27 />
    </div>
  );
};
