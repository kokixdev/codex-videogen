import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import wordsData from './potentialAIStoryWords.json';

// Highlights dictionary for kinetic pop words matching looksmaxxing storytelling
const HIGHLIGHTS: Record<string, string> = {
  // Red (Rejection / Pain / Flaws / Cooked)
  'dumped': '#EF4444',
  'jawline': '#EF4444',
  'jawline?': '#EF4444',
  'disbelief.': '#EF4444',
  'disbelief': '#EF4444',
  'rejected,': '#EF4444',
  'mouth': '#EF4444',
  'breather': '#EF4444',
  'breather,': '#EF4444',
  'recessed': '#EF4444',
  'fake': '#EF4444',
  'brutal': '#EF4444',
  'cooked': '#EF4444',
  'cooked?': '#EF4444',

  // Yellow (Numbers / Time / Metrics)
  'six': '#FACC15',
  'months': '#FACC15',
  '23': '#FACC15',
  '3': '#FACC15',
  '3.4': '#FACC15',
  '3.4,': '#FACC15',
  '180': '#FACC15',
  'days.': '#FACC15',
  '8': '#FACC15',
  '8.9': '#FACC15',
  '8.9.': '#FACC15',

  // Cyan (Ascension / Potential AI / Protocol / Untapped)
  'potential': '#38BDF8',
  'ai': '#38BDF8',
  'ai.': '#38BDF8',
  'comment': '#38BDF8',
  'below': '#FACC15',
  'find': '#38BDF8',
  'real': '#38BDF8',
  'ceiling': '#38BDF8',
  'mewing': '#38BDF8',
  '-mewing': '#38BDF8',
  'maxilla': '#38BDF8',
  'razor': '#38BDF8',
  'razor-sharp': '#38BDF8',
  '-sharp': '#38BDF8',
  'untapped': '#38BDF8',
  'untapped?': '#38BDF8',
  'score': '#38BDF8',
  'score.': '#38BDF8',
};

interface WordItem {
  word: string;
  start: number;
  end: number;
}

// 23-Shot storyboard sequence mapped to the 72.63s narration (natural cadence, zero static pauses)
const SHOTS_TIMELINE = [
  { id: 'shot_01_key_drop', file: 'shot_01_key_drop.png', start: 0.00, end: 3.50, cameraType: 'push' },
  { id: 'shot_02_maya_cold_walkout', file: 'shot_02_maya_cold_walkout.png', start: 3.50, end: 6.00, cameraType: 'pull' },
  { id: 'shot_19_maya_shocked_hook', file: 'shot_19_maya_shocked.png', start: 6.00, end: 9.00, cameraType: 'action' },
  { id: 'shot_03_rayan_slumped', file: 'shot_03_rayan_slumped.png', start: 9.00, end: 12.00, cameraType: 'push' },
  { id: 'shot_04_window_reflection', file: 'shot_04_window_reflection.png', start: 12.00, end: 15.00, cameraType: 'jitter' },
  { id: 'shot_05_biological_ghost', file: 'shot_05_biological_ghost.png', start: 15.00, end: 18.00, cameraType: 'pull' },
  { id: 'shot_07_mouth_breather_xray', file: 'shot_07_mouth_breather_xray.png', start: 18.00, end: 22.00, cameraType: 'push' },
  { id: 'shot_08_jaw_gadgets', file: 'shot_08_jaw_gadgets.png', start: 22.00, end: 25.50, cameraType: 'jitter' },
  { id: 'shot_06_real_face_scan', file: 'shot_06_real_face_scan.png', start: 25.50, end: 28.50, cameraType: 'push', scan: true },
  { id: 'shot_11_diagnosis_card', file: 'shot_11_diagnosis_card.png', start: 28.50, end: 32.50, cameraType: 'pull' },
  { id: 'shot_10_app_protocol_roadmap', file: 'shot_10_app_protocol_roadmap.png', start: 32.50, end: 36.50, cameraType: 'push' },
  { id: 'shot_12_lock_in', file: 'shot_12_lock_in.png', start: 36.50, end: 39.50, cameraType: 'action' },
  { id: 'shot_13_ice_water_debloat', file: 'shot_13_ice_water_debloat.png', start: 39.50, end: 42.50, cameraType: 'action' },
  { id: 'shot_14_hard_mewing_profile', file: 'shot_14_hard_mewing_profile.png', start: 42.50, end: 45.50, cameraType: 'push' },
  { id: 'shot_15_masseter_tension', file: 'shot_15_masseter_tension.png', start: 45.50, end: 49.50, cameraType: 'action' },
  { id: 'shot_16_ascended_mirror', file: 'shot_16_ascended_mirror.png', start: 49.50, end: 53.00, cameraType: 'push' },
  { id: 'shot_17_split_contrast', file: 'shot_17_split_contrast.png', start: 53.00, end: 55.50, cameraType: 'pull' },
  { id: 'shot_18_cafe_entrance', file: 'shot_18_cafe_entrance.png', start: 55.50, end: 58.50, cameraType: 'push' },
  { id: 'shot_19b_coffee_splatter_closeup', file: 'shot_19b_coffee_splatter_closeup.png', start: 58.50, end: 60.50, cameraType: 'action' },
  { id: 'shot_19_maya_shocked', file: 'shot_19_maya_shocked.png', start: 60.50, end: 62.50, cameraType: 'action' },
  { id: 'shot_21_cafe_departure', file: 'shot_21_cafe_departure.png', start: 62.50, end: 65.00, cameraType: 'push' },
  { id: 'shot_22_mirror_question', file: 'shot_22_mirror_question.png', start: 65.00, end: 68.50, cameraType: 'action' },
  { id: 'shot_23_outro_cta', file: 'shot_23_outro_cta.png', start: 68.50, end: 72.63, cameraType: 'push' },
];

// 40 deterministic atmospheric floating particles replicating world.wide.story
const PARTICLES = Array.from({ length: 40 }).map((_, i) => ({
  id: i,
  x: (i * 27 + 13) % 100,
  y: (i * 37 + 7) % 100,
  size: 3 + ((i * 5) % 6),
  speedY: 0.8 + ((i * 7) % 10) * 0.15,
  speedX: ((i % 2 === 0 ? 1 : -1) * (0.3 + ((i * 3) % 5) * 0.1)),
  opacity: 0.25 + ((i * 11) % 50) * 0.01,
  color: i % 4 === 0 ? '#38BDF8' : i % 7 === 0 ? '#FACC15' : '#FFFFFF',
}));

export const PotentialAIStoryVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const words = wordsData.words as WordItem[];

  // Find active word at this exact frame/time
  const activeWord = useMemo(() => {
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      const endThreshold = Math.max(w.end, w.start + 0.20);
      if (currentTime >= w.start && currentTime <= endThreshold) {
        return {
          ...w,
          startFrame: Math.round(w.start * fps),
          durationFrames: Math.round((endThreshold - w.start) * fps),
        };
      }
    }
    return null;
  }, [currentTime, words, fps]);

  // Find active shot
  const activeShot = useMemo(() => {
    for (let i = 0; i < SHOTS_TIMELINE.length; i++) {
      const s = SHOTS_TIMELINE[i];
      if (currentTime >= s.start && currentTime < s.end) {
        return s;
      }
    }
    return SHOTS_TIMELINE[SHOTS_TIMELINE.length - 1];
  }, [currentTime]);

  // Compute camera transforms for the active shot
  const shotProgress = Math.min(
    1,
    Math.max(0, (currentTime - activeShot.start) / Math.max(0.01, activeShot.end - activeShot.start))
  );

  let cameraScale = 1.0;
  let cameraX = 0;
  let cameraY = 0;

  if (activeShot.cameraType === 'push') {
    cameraScale = interpolate(shotProgress, [0, 1], [1.0, 1.09]);
    cameraX = Math.sin(frame * 0.1) * 2;
    cameraY = Math.cos(frame * 0.08) * 2;
  } else if (activeShot.cameraType === 'pull') {
    cameraScale = interpolate(shotProgress, [0, 1], [1.09, 1.0]);
    cameraX = Math.cos(frame * 0.12) * 2.5;
    cameraY = Math.sin(frame * 0.1) * 2;
  } else if (activeShot.cameraType === 'jitter') {
    cameraScale = interpolate(shotProgress, [0, 1], [1.02, 1.10]);
    cameraX = Math.sin(frame * 0.16) * 4;
    cameraY = Math.cos(frame * 0.2) * 3.5;
  } else if (activeShot.cameraType === 'action') {
    cameraScale = interpolate(shotProgress, [0, 1], [1.0, 1.12]);
    cameraX = Math.sin(frame * 0.25) * 4.5;
    cameraY = Math.cos(frame * 0.28) * 4;
  } else {
    cameraScale = interpolate(shotProgress, [0, 1], [1.0, 1.08]);
  }

  // Snappy kinetic spring pop for active subtitle word
  const wordLocalFrame = activeWord ? frame - activeWord.startFrame : 0;
  const wordScale = activeWord
    ? spring({
        frame: wordLocalFrame,
        fps,
        config: { damping: 12, stiffness: 340, mass: 0.45 },
      })
    : 1;

  const rawCleanWord = activeWord ? activeWord.word.toLowerCase().replace(/[^a-z0-9:.-]/g, '') : '';
  const highlightColor = HIGHLIGHTS[rawCleanWord] || '#FFFFFF';

  // Living lighting modulation
  const lightPulse = 1.0 + Math.sin(frame * 0.08) * 0.035;
  const contrastPulse = 1.02 + Math.cos(frame * 0.07) * 0.025;

  // Biometric laser scanline position
  const scanlineY = (frame * 10) % 1920;

  // Outro CTA overlay timing (> 68.50s)
  const isOutro = currentTime >= 68.50;
  const outroCardSpring = isOutro
    ? spring({
        frame: frame - Math.round(68.50 * fps),
        fps,
        config: { damping: 12, stiffness: 220 },
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#07090E', overflow: 'hidden' }}>
      {/* Background Graphic Novel Image with 2.5D Camera Drift & Chromatic Aberration */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate(${cameraX}px, ${cameraY}px)`,
          transformOrigin: 'center center',
          filter: `brightness(${lightPulse}) contrast(${contrastPulse}) drop-shadow(-1.5px 0 0 rgba(239, 68, 68, 0.3)) drop-shadow(1.5px 0 0 rgba(56, 189, 248, 0.3))`,
        }}
      >
        <Img
          src={staticFile(`potential-ai-story/${activeShot.file}`)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Subtle Vignette & Comic Atmosphere Gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, rgba(7, 9, 14, 0.08) 40%, rgba(7, 9, 14, 0.70) 100%)',
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>

      {/* Atmospheric Moving Particles */}
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 30 }}>
        {PARTICLES.map((p) => {
          const particleY = (p.y + (frame * p.speedY) * 0.14) % 106;
          const particleX = (p.x + Math.sin(frame * 0.06 + p.id) * 3.5 + (frame * p.speedX) * 0.1) % 104;
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: `${particleX}%`,
                top: `${particleY}%`,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                backgroundColor: p.color,
                opacity: p.opacity,
                boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
                filter: 'blur(0.5px)',
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Biometric Holographic HUD & Laser Scanline Overlay */}
      {activeShot.scan && (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 40 }}>
          <div
            style={{
              position: 'absolute',
              top: scanlineY,
              left: 0,
              right: 0,
              height: 4,
              backgroundColor: '#38BDF8',
              boxShadow: '0 0 24px #38BDF8, 0 0 48px #38BDF8',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 80,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: 22,
              fontWeight: 900,
              color: '#38BDF8',
              letterSpacing: '3px',
              textShadow: '0 0 10px rgba(56, 189, 248, 0.8)',
            }}
          >
            <span>POTENTIAL AI: BIOMETRIC SCAN</span>
            <span>00:33 MS</span>
          </div>
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 60,
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: 18,
              color: 'rgba(56, 189, 248, 0.85)',
              letterSpacing: '2px',
              lineHeight: 1.6,
            }}
          >
            <div>GONIAL ANGLE: 138° (RECESSED)</div>
            <div>MAXILLA FORWARD: -3.2mm</div>
            <div>CANTHAL TILT: NEUTRAL</div>
          </div>
        </AbsoluteFill>
      )}

      {/* Center Kinetic Pop Subtitles */}
      {!isOutro && activeWord && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 50,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              transform: `scale(${wordScale})`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                fontFamily: "'Impact', 'Arial Black', sans-serif",
                fontStyle: 'italic',
                fontSize: 94,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: highlightColor,
                WebkitTextStroke: '10px #000000',
                paintOrder: 'stroke fill',
                filter: 'drop-shadow(0 14px 28px rgba(0, 0, 0, 0.95))',
                display: 'inline-block',
              }}
            >
              {activeWord.word}
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* Outro CTA Viral Card - Styled directly after actual Potential AI app UI */}
      {isOutro && (
        <AbsoluteFill
          style={{
            zIndex: 60,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            transform: `scale(${outroCardSpring})`,
            transformOrigin: 'center center',
            pointerEvents: 'none',
            padding: '0 40px',
          }}
        >
          {/* Official Potential AI Brand Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              marginBottom: 24,
            }}
          >
            <Img
              src={staticFile('potential-ai-story/potentialai_official_logo.png')}
              style={{
                height: 72,
                filter: 'drop-shadow(0 0 20px rgba(56, 189, 248, 0.9))',
              }}
            />
            <span
              style={{
                fontFamily: "'Impact', 'Arial Black', sans-serif",
                fontSize: 52,
                color: '#FFFFFF',
                letterSpacing: '3px',
                WebkitTextStroke: '2px #000000',
                textShadow: '0 0 24px rgba(56, 189, 248, 0.8)',
              }}
            >
              POTENTIAL AI
            </span>
          </div>

          {/* Authentic App Biometric Scores Card */}
          <div
            style={{
              width: 780,
              backgroundColor: 'rgba(13, 17, 24, 0.92)',
              border: '2px solid rgba(56, 189, 248, 0.55)',
              borderRadius: 36,
              padding: '28px 36px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(56, 189, 248, 0.35)',
              backdropFilter: 'blur(24px)',
              marginBottom: 22,
            }}
          >
            {/* Card Header Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                paddingBottom: 14,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 18,
                  fontWeight: 900,
                  color: '#38BDF8',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                }}
              >
                ● Biometric Facial Analysis
              </div>
              <div
                style={{
                  fontFamily: "'Courier New', Courier, monospace",
                  fontSize: 16,
                  color: 'rgba(255, 255, 255, 0.65)',
                  fontWeight: 700,
                }}
              >
                33MS NEURAL SCAN
              </div>
            </div>

            {/* Score Comparison Circles (Modeled after actual app score screen) */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                marginBottom: 20,
              }}
            >
              {/* Left Score: Current / Untapped */}
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 124,
                    height: 124,
                    borderRadius: '50%',
                    border: '5px solid #EF4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.12)',
                    boxShadow: '0 0 24px rgba(239, 68, 68, 0.45)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 10px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Impact', 'Arial Black', sans-serif",
                      fontSize: 48,
                      color: '#EF4444',
                      lineHeight: 1,
                    }}
                  >
                    3.4
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 15,
                    fontWeight: 800,
                    color: '#EF4444',
                    letterSpacing: '1px',
                  }}
                >
                  DAY 1 UNTAPPED
                </div>
              </div>

              {/* Transition Arrow */}
              <div
                style={{
                  fontFamily: "'Impact', sans-serif",
                  fontSize: 40,
                  color: '#38BDF8',
                  textShadow: '0 0 18px #38BDF8',
                }}
              >
                ➔
              </div>

              {/* Right Score: Peak 10/10 Potential */}
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 124,
                    height: 124,
                    borderRadius: '50%',
                    border: '5px solid #10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    boxShadow: '0 0 28px rgba(16, 185, 129, 0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 10px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Impact', 'Arial Black', sans-serif",
                      fontSize: 44,
                      color: '#10B981',
                      lineHeight: 1,
                    }}
                  >
                    10/10
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 15,
                    fontWeight: 800,
                    color: '#10B981',
                    letterSpacing: '1px',
                  }}
                >
                  PEAK POTENTIAL
                </div>
              </div>
            </div>

            {/* PSL Rank & Biometric Percentiles (from real app) */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(56, 189, 248, 0.12)',
                  border: '1.5px solid rgba(56, 189, 248, 0.6)',
                  borderRadius: 20,
                  padding: '6px 16px',
                  fontSize: 15,
                  fontWeight: 800,
                  color: '#38BDF8',
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                PSL RANK: CHADLITE
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  border: '1.5px solid rgba(16, 185, 129, 0.6)',
                  borderRadius: 20,
                  padding: '6px 16px',
                  fontSize: 15,
                  fontWeight: 800,
                  color: '#10B981',
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                JAWLINE: TOP 10%
              </div>
            </div>
          </div>

          {/* Curiosity-Sparking Action Pill */}
          <div
            style={{
              width: 780,
              backgroundColor: 'rgba(2, 132, 199, 0.28)',
              border: '2.5px solid #38BDF8',
              borderRadius: 28,
              padding: '16px 28px',
              textAlign: 'center',
              boxShadow: '0 0 35px rgba(56, 189, 248, 0.45)',
              backdropFilter: 'blur(20px)',
              marginBottom: 20,
            }}
          >
            <div
              style={{
                fontFamily: "'Impact', 'Arial Black', sans-serif",
                fontStyle: 'italic',
                fontSize: 44,
                color: '#38BDF8',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                WebkitTextStroke: '2px #000000',
                paintOrder: 'stroke fill',
                marginBottom: 4,
              }}
            >
              COMMENT "POTENTIAL AI"
            </div>
            <div
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 19,
                color: '#E2E8F0',
                fontWeight: 700,
                letterSpacing: '0.5px',
              }}
            >
              To calculate your PSL Rank & unlock your 10/10 Potential
            </div>
          </div>

          {/* Active Word Subtitles cleanly positioned below card */}
          {activeWord && (
            <div
              style={{
                transform: `scale(${wordScale})`,
              }}
            >
              <span
                style={{
                  fontFamily: "'Impact', 'Arial Black', sans-serif",
                  fontStyle: 'italic',
                  fontSize: 68,
                  color: highlightColor,
                  WebkitTextStroke: '8px #000000',
                  paintOrder: 'stroke fill',
                  filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.95))',
                  display: 'inline-block',
                }}
              >
                {activeWord.word}
              </span>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* Audio Layer: Kokoro Narration + BGM Drone + SFX */}
      <Audio src={staticFile('potential-ai-story/narration.wav')} volume={1.0} />
      <Audio src={staticFile('potential-ai-story/bgm.wav')} volume={0.18} loop />
      <Audio src={staticFile('potential-ai-story/sfx.wav')} volume={0.35} loop />
    </AbsoluteFill>
  );
};
