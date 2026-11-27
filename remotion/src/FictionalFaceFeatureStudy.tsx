import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';

const BLUE = '#76a8ff';
const WHITE = '#f4f6fa';
const MASTER = 'potential-ai-face-scan-ad/fictional-base.png';
const TILT = 'potential-ai-face-scan-ad/fictional-negative-tilt.png';
const FULLER = 'potential-ai-face-scan-ad/fictional-fuller-cheeks.png';
const FLAT_MIDFACE = 'potential-ai-face-scan-ad/fictional-low-cheekbone.png';
const SOFT_JAW = 'potential-ai-face-scan-ad/fictional-soft-jaw.png';
const DEFINED = 'potential-ai-face-scan-ad/fictional-defined-structure.png';
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const scenes = [
  {at: 0, image: MASTER, key: 'hook', featureType: 'none'},
  {at: 84, image: TILT, key: 'eyes', featureType: 'eyes'},
  {at: 220, image: FLAT_MIDFACE, key: 'midface', featureType: 'midface'},
  {at: 356, image: DEFINED, key: 'structure', featureType: 'structure'},
  {at: 492, image: FULLER, key: 'fullness', featureType: 'fullness'},
  {at: 628, image: SOFT_JAW, key: 'jawline', featureType: 'jawline'},
  {at: 764, image: MASTER, key: 'note', featureType: 'none'},
] as const;

const captions: Record<string, {lead: string; accent?: string}> = {
  hook: {lead: 'One base. Five visual variations.'},
  eyes: {lead: 'Canthal tilt shifts the eye line.'},
  midface: {lead: 'Cheekbone projection shapes the midface.'},
  structure: {lead: 'Higher cheekbones sharpen the outline.'},
  fullness: {lead: 'Fuller cheeks soften the lower face.'},
  jawline: {lead: 'A softer jaw changes the frame.'},
  note: {lead: 'Fictional visual examples, not measurements.'},
};

// Transition configuration
const WIPE_PRE_FRAMES = 17; // frames before scene.at
const WIPE_POST_FRAMES = 5; // frames after scene.at (total 22 frames = ~0.73s)
const CANVAS_WIDTH = 1080;
const PORTRAIT_LEFT = -57;
const PORTRAIT_WIDTH = 1194;

interface TransitionState {
  isWiping: boolean;
  baseImage: string;
  incomingImage?: string;
  progress: number;
  dividerX: number;
  featureKey?: string;
}

const getTransitionState = (frame: number): TransitionState => {
  // Check if we are currently in any scene transition
  for (let i = 1; i < scenes.length; i++) {
    const targetScene = scenes[i];
    const prevScene = scenes[i - 1];
    const startFrame = targetScene.at - WIPE_PRE_FRAMES;
    const endFrame = targetScene.at + WIPE_POST_FRAMES;

    if (frame >= startFrame && frame < endFrame) {
      const rawProgress = interpolate(frame, [startFrame, endFrame], [0, 1], clamp);
      // Sleek custom ease-in-out curve for clean, cinematic motion
      const easedProgress = interpolate(rawProgress, [0, 1], [0, 1], {
        ...clamp,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
      });
      // Start just off-screen left and exit cleanly past the right edge
      const dividerX = interpolate(easedProgress, [0, 1], [-45, CANVAS_WIDTH + 45], clamp);

      return {
        isWiping: true,
        baseImage: prevScene.image,
        incomingImage: targetScene.image,
        progress: easedProgress,
        dividerX,
        featureKey: targetScene.key,
      };
    }
  }

  // Not wiping: determine active static scene
  for (let i = scenes.length - 1; i >= 0; i--) {
    if (frame >= scenes[i].at - WIPE_PRE_FRAMES + (WIPE_PRE_FRAMES + WIPE_POST_FRAMES)) {
      return {
        isWiping: false,
        baseImage: scenes[i].image,
        progress: 1,
        dividerX: CANVAS_WIDTH + 50,
        featureKey: scenes[i].key,
      };
    }
  }

  return {
    isWiping: false,
    baseImage: scenes[0].image,
    progress: 0,
    dividerX: -50,
    featureKey: scenes[0].key,
  };
};

const activeCaptionSceneIndex = (frame: number) => {
  for (let i = scenes.length - 1; i >= 0; i--) {
    if (frame >= scenes[i].at) return i;
  }
  return 0;
};

const Backdrop: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 44%, rgba(35,48,72,.22) 0%, rgba(8,10,14,0) 49%), #080a0e'}} />
);

// High-tech biometric HUD caliper ticks along the scan line
const CALIPER_TICKS = [420, 520, 640, 780, 1020, 1160, 1300, 1440];

const ScannerDivider: React.FC<{dividerX: number; progress: number; featureKey?: string}> = ({
  dividerX,
  progress,
  featureKey,
}) => {
  // Fade in as it enters canvas (x: 0 -> 80), fade out as it exits (x: 1000 -> 1080)
  const lineOpacity = interpolate(dividerX, [-40, 60, 1020, 1120], [0, 1, 1, 0], clamp);

  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 6, opacity: lineOpacity}}>
      {/* 1. Trailing scan sheen / exposure wash on the revealed side */}
      <div
        style={{
          position: 'absolute',
          left: Math.max(0, dividerX - 90),
          top: 140,
          width: 90,
          height: 1780,
          background: 'linear-gradient(90deg, rgba(118,168,255,0) 0%, rgba(118,168,255,0.04) 40%, rgba(118,168,255,0.16) 80%, rgba(210,235,255,0.30) 100%)',
          clipPath: `inset(0 0 0 ${Math.max(0, 0 - (dividerX - 90))}px)`,
        }}
      />

      {/* 2. Wide soft volumetric ambient aura */}
      <div
        style={{
          position: 'absolute',
          left: dividerX - 25,
          top: 140,
          width: 50,
          height: 1780,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(118,168,255,0.32) 0%, rgba(118,168,255,0.08) 55%, transparent 75%)',
          filter: 'blur(12px)',
        }}
      />

      {/* 3. Intense Cyan-Blue Neon Tube */}
      <div
        style={{
          position: 'absolute',
          left: dividerX - 3,
          top: 150,
          width: 6,
          height: 1760,
          background: 'linear-gradient(180deg, transparent 0%, rgba(118,168,255,0.5) 8%, rgba(180,225,255,0.95) 45%, rgba(180,225,255,0.95) 55%, rgba(118,168,255,0.5) 92%, transparent 100%)',
          boxShadow: '0 0 16px rgba(118,168,255,0.95), 0 0 32px rgba(80,140,255,0.55)',
          borderRadius: 3,
        }}
      />

      {/* 4. Razor-sharp white laser core */}
      <div
        style={{
          position: 'absolute',
          left: dividerX - 1,
          top: 150,
          width: 2,
          height: 1760,
          background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.6) 8%, #ffffff 25%, #ffffff 75%, rgba(255,255,255,0.6) 92%, transparent 100%)',
          boxShadow: '0 0 6px #ffffff, 0 0 12px rgba(180,225,255,0.9)',
        }}
      />

      {/* 5. Caliper hash marks along the scan beam */}
      {CALIPER_TICKS.map((y) => (
        <div
          key={y}
          style={{
            position: 'absolute',
            left: dividerX - 6,
            top: y,
            width: 12,
            height: 1.5,
            background: 'rgba(230,242,255,0.75)',
            boxShadow: '0 0 4px rgba(118,168,255,0.8)',
          }}
        />
      ))}

      {/* 6. Top biometric scan tag that rides along the beam */}
      <div
        style={{
          position: 'absolute',
          left: dividerX + 10,
          top: 185,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '3px 8px',
          borderRadius: 6,
          background: 'rgba(10,16,28,0.82)',
          border: '1px solid rgba(118,168,255,0.4)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
          whiteSpace: 'nowrap',
          fontFamily: 'Inter, Arial, sans-serif',
        }}
      >
        <div style={{width: 5, height: 5, borderRadius: '50%', background: BLUE, boxShadow: `0 0 6px ${BLUE}`}} />
        <span style={{color: 'rgba(240,245,255,0.88)', fontSize: 10, fontWeight: 800, letterSpacing: 1.5}}>
          SCAN // DELTA
        </span>
      </div>

      {/* 7. Center Biometric Caliper Reticle (Midface/Eye level: y=890) */}
      <div
        style={{
          position: 'absolute',
          left: dividerX - 14,
          top: 890,
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: 'rgba(8,13,24,0.92)',
          border: `1.5px solid ${BLUE}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 16px rgba(118,168,255,0.8), inset 0 0 6px rgba(118,168,255,0.4)',
        }}
      >
        {/* Opposing micro indicator arrows */}
        <span style={{position: 'absolute', left: -9, color: BLUE, fontSize: 10, fontWeight: 900, lineHeight: 1}}>◂</span>
        <span style={{position: 'absolute', right: -9, color: BLUE, fontSize: 10, fontWeight: 900, lineHeight: 1}}>▸</span>
        {/* Glowing center dot */}
        <div style={{width: 6, height: 6, borderRadius: '50%', background: '#ffffff', boxShadow: `0 0 6px ${BLUE}`}} />
      </div>

      {/* 8. Bottom micro endpoint coordinate mark */}
      <div
        style={{
          position: 'absolute',
          left: dividerX - 5,
          top: 1720,
          width: 10,
          height: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(160,205,255,0.7)',
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        +
      </div>
    </div>
  );
};

// Subtle Biometric Feature Analysis Guides that react during the swipe
const BiometricScanHUD: React.FC<{featureKey?: string; progress: number; dividerX: number}> = ({
  featureKey,
  progress,
  dividerX,
}) => {
  if (!featureKey || featureKey === 'hook' || featureKey === 'note') return null;

  // Reactivity peaks when divider line is passing across the face (progress ~ 0.25 to 0.75)
  const hudOpacity = interpolate(progress, [0.15, 0.35, 0.65, 0.85], [0, 0.85, 0.85, 0], clamp);
  if (hudOpacity <= 0.01) return null;

  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5, opacity: hudOpacity, fontFamily: 'Inter, Arial, sans-serif'}}>
      {/* Eye Angle Target Guide */}
      {featureKey === 'eyes' && (
        <div style={{position: 'absolute', left: 340, top: 760, width: 400, height: 2, display: 'flex', alignItems: 'center'}}>
          <div style={{width: '100%', height: 1, background: 'linear-gradient(90deg, rgba(118,168,255,0), rgba(118,168,255,0.7) 40%, rgba(118,168,255,0.7) 60%, rgba(118,168,255,0))', borderTop: '1px dashed rgba(190,225,255,0.5)'}} />
          <div style={{position: 'absolute', right: 20, top: -18, color: BLUE, fontSize: 11, fontWeight: 800, letterSpacing: 1.2}}>
            CANTHAL AXIS: -3.8°
          </div>
        </div>
      )}

      {/* Midface / Structure Guide */}
      {(featureKey === 'midface' || featureKey === 'structure') && (
        <div style={{position: 'absolute', left: 320, top: 895, width: 440, height: 40, borderLeft: '1px solid rgba(118,168,255,0.5)', borderRight: '1px solid rgba(118,168,255,0.5)'}}>
          <div style={{position: 'absolute', top: -16, left: 0, color: BLUE, fontSize: 11, fontWeight: 800, letterSpacing: 1.2}}>
            MIDFACE PROJECTION
          </div>
          <div style={{position: 'absolute', bottom: -16, right: 0, color: 'rgba(230,240,255,0.75)', fontSize: 10, fontWeight: 700, letterSpacing: 1}}>
            ZYGOMATIC DELTA
          </div>
        </div>
      )}

      {/* Jawline Guide */}
      {featureKey === 'jawline' && (
        <div style={{position: 'absolute', left: 360, top: 1160, width: 360, height: 60, borderBottom: '1px dashed rgba(118,168,255,0.55)'}}>
          <div style={{position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)', color: BLUE, fontSize: 11, fontWeight: 800, letterSpacing: 1.3}}>
            GONIAL CONTOUR
          </div>
        </div>
      )}
    </div>
  );
};

const Portrait: React.FC<{frame: number}> = ({frame}) => {
  const {isWiping, baseImage, incomingImage, progress, dividerX, featureKey} = getTransitionState(frame);

  const portraitStyle: React.CSSProperties = {
    position: 'absolute',
    left: PORTRAIT_LEFT,
    top: -16,
    width: PORTRAIT_WIDTH,
    height: 2123,
    objectFit: 'fill',
    opacity: interpolate(frame, [0, 16], [0, 1], clamp),
  };

  // Convert canvas dividerX to pixels relative to the portrait image left edge
  const imageDividerX = dividerX - PORTRAIT_LEFT;
  // Calculate right inset: pixels of the image from the right that should be hidden
  const rightInsetPixels = Math.max(0, PORTRAIT_WIDTH - imageDividerX);

  return (
    <>
      {/* Base / Outgoing portrait */}
      <Img src={staticFile(baseImage)} style={portraitStyle} />

      {/* Incoming portrait revealed by the wipe */}
      {isWiping && incomingImage && (
        <Img
          src={staticFile(incomingImage)}
          style={{
            ...portraitStyle,
            clipPath: `inset(0 ${rightInsetPixels}px 0 0)`,
          }}
        />
      )}

      {/* Futuristic Scanner laser line & motion graphics */}
      {isWiping && (
        <>
          <ScannerDivider dividerX={dividerX} progress={progress} featureKey={featureKey} />
          <BiometricScanHUD featureKey={featureKey} progress={progress} dividerX={dividerX} />
        </>
      )}
    </>
  );
};

const Header: React.FC = () => (
  <div style={{position: 'absolute', top: 77, left: 50, right: 50, zIndex: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Inter, Arial, sans-serif'}}>
    <span style={{color: 'rgba(245,247,252,.86)', fontSize: 16, fontWeight: 780, letterSpacing: 2}}>FICTIONAL MODEL</span>
    <span style={{color: 'rgba(207,216,231,.58)', fontSize: 13, fontWeight: 700, letterSpacing: 2.2}}>FEATURE STUDY</span>
  </div>
);

const featureRows = [
  {key: 'eyes', number: '01', label: 'EYE ANGLE'},
  {key: 'midface', number: '02', label: 'MIDFACE'},
  {key: 'jawline', number: '03', label: 'JAWLINE'},
  {key: 'fullness', number: '04', label: 'FULLNESS'},
] as const;

const FeatureRail: React.FC<{frame: number}> = ({frame}) => {
  const sceneIndex = activeCaptionSceneIndex(frame);
  const currentKey = scenes[sceneIndex].key;

  return (
    <div style={{position: 'absolute', left: 22, top: 310, width: 208, zIndex: 8, display: 'flex', flexDirection: 'column', gap: 10, fontFamily: 'Inter, Arial, sans-serif'}}>
      {featureRows.map((row) => {
        const active = currentKey === row.key || (currentKey === 'structure' && row.key === 'midface');
        return (
          <div
            key={row.key}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 11px',
              borderRadius: 13,
              background: active ? 'rgba(18,23,32,.78)' : 'rgba(18,23,32,.36)',
              border: `1px solid ${active ? 'rgba(196,218,255,.38)' : 'rgba(216,228,247,.10)'}`,
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              boxShadow: active ? '0 10px 32px rgba(118,168,255,.12)' : 'none',
              transition: 'background 0.25s ease, border-color 0.25s ease',
            }}
          >
            <span
              style={{
                width: 29,
                height: 29,
                borderRadius: 8,
                display: 'grid',
                placeItems: 'center',
                color: active ? '#07101f' : 'rgba(242,246,253,.7)',
                background: active ? BLUE : 'rgba(235,241,250,.12)',
                fontSize: 12,
                fontWeight: 900,
                boxShadow: active ? `0 0 12px rgba(118,168,255,0.4)` : 'none',
              }}
            >
              {row.number}
            </span>
            <span style={{color: active ? WHITE : 'rgba(236,241,250,.63)', fontSize: 13, fontWeight: 780, letterSpacing: 1.05}}>
              {row.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const Caption: React.FC<{frame: number}> = ({frame}) => {
  const sceneIndex = activeCaptionSceneIndex(frame);
  const current = scenes[sceneIndex];
  const next = scenes[sceneIndex + 1];
  const end = next?.at ?? 900;
  const opacity = interpolate(frame, [current.at, current.at + 12, end - 10, end], [0, 1, 1, 0], clamp);
  const rise = interpolate(frame, [current.at, current.at + 15], [15, 0], clamp);
  const copy = captions[current.key];

  return (
    <div style={{position: 'absolute', left: 315, right: 60, top: 1245, zIndex: 9, opacity, transform: `translateY(${rise}px)`, fontFamily: 'Inter, Arial, sans-serif'}}>
      <div style={{display: 'inline-block', maxWidth: 690, padding: '22px 27px 23px', borderRadius: 18, background: 'rgba(10,13,19,.52)', border: '1px solid rgba(228,237,250,.18)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', boxShadow: '0 20px 50px rgba(0,0,0,.28)', color: WHITE, fontSize: 36, lineHeight: 1.18, fontWeight: 720, letterSpacing: -0.45}}>
        {copy.lead}{copy.accent && <> <span style={{color: BLUE}}>{copy.accent}</span></>}
      </div>
    </div>
  );
};

export const FictionalFaceFeatureStudy: React.FC = () => {
  const frame = useCurrentFrame();
  const footerOpacity = interpolate(frame, [12, 28], [0, 0.82], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: '#080a0e', color: WHITE, overflow: 'hidden', fontFamily: 'Inter, Arial, sans-serif'}}>
      <Backdrop />
      <Portrait frame={frame} />
      <Header />
      <FeatureRail frame={frame} />
      <Caption frame={frame} />
      <div style={{position: 'absolute', left: 50, bottom: 62, zIndex: 9, opacity: footerOpacity, color: 'rgba(220,228,240,.56)', fontSize: 12, fontWeight: 700, letterSpacing: 1.45}}>FICTIONAL AI VISUALIZATION · NOT A REAL SCAN</div>
    </AbsoluteFill>
  );
};
