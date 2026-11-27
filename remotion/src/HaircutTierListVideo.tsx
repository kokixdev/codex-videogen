import React, {useMemo} from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import timingData from './haircutTierListTiming.json';
import captionsData from './haircutCaptions.json';

// Color Palette
const COLORS = {
  S: '#df5d7a',
  A: '#e9a76d',
  B: '#e5ce72',
  C: '#d0e687',
  D: '#aae69c',
  blueHighlight: '#70c5ff',
  softBlue: '#8cc5f2',
  white: '#ffffff',
  tierDarkText: '#18141c',
  slotBg: 'rgba(255, 255, 255, 0.12)',
  slotBorder: 'rgba(255, 255, 255, 0.32)',
};

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

// Types
type TierLevel = 'S' | 'A' | 'B' | 'C' | 'D';

interface CalloutItem {
  text: string;
  target: {x: number; y: number};
  label: {x: number; y: number};
  start: number;
  end: number;
}

interface SceneItem {
  id: string;
  haircut: string;
  prevHaircut?: string;
  startFrame: number;
  endFrame: number;
  wipe?: {start: number; end: number};
  cardDrop?: {tier: TierLevel; start: number; end: number};
  callouts?: CalloutItem[];
}

const TIER_ORDER: TierLevel[] = ['S', 'A', 'B', 'C', 'D'];

const TIER_THUMBS: Record<TierLevel, string> = {
  S: 'haircut-tier-list/thumb-curly-shag.png',
  A: 'haircut-tier-list/thumb-curtains.png',
  B: 'haircut-tier-list/thumb-textured-crop.png',
  C: 'haircut-tier-list/thumb-buzz-cut.png',
  D: 'haircut-tier-list/thumb-skin-fade.png',
};

// Canvas Resolution
const WIDTH = 1080;
const HEIGHT = 1920;
// Coordinate scaling factor from 720p reference coordinates: 1080 / 720 = 1.5
const S = 1.0;

// Floating Live Reaction Configuration for Outro
const FLOATING_REACTIONS = [
  {emoji: '❤️', startOffset: 12, x: 890, speed: 2.8, swayFreq: 0.12},
  {emoji: '🔥', startOffset: 24, x: 925, speed: 3.2, swayFreq: 0.15},
  {emoji: '❤️', startOffset: 42, x: 870, speed: 2.6, swayFreq: 0.10},
  {emoji: '🔥', startOffset: 58, x: 915, speed: 3.0, swayFreq: 0.14},
  {emoji: '❤️', startOffset: 74, x: 885, speed: 2.7, swayFreq: 0.11},
  {emoji: '🔥', startOffset: 92, x: 935, speed: 3.1, swayFreq: 0.13},
];

export const HaircutTierListVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Find active scene
  const activeScene = useMemo(() => {
    const scenes = timingData.scenes as SceneItem[];
    for (let i = scenes.length - 1; i >= 0; i--) {
      if (frame >= scenes[i].startFrame) {
        return scenes[i];
      }
    }
    return scenes[0];
  }, [frame]);

  // Determine unlocked tier cards
  const unlockedTiers = useMemo(() => {
    const unlocked = new Set<TierLevel>();
    const scenes = timingData.scenes as SceneItem[];
    for (const sc of scenes) {
      if (sc.cardDrop && frame >= sc.cardDrop.end) {
        unlocked.add(sc.cardDrop.tier);
      }
    }
    return unlocked;
  }, [frame]);

  // Current active wipe transition calculation
  const wipeState = useMemo(() => {
    const scenes = timingData.scenes as SceneItem[];
    for (const sc of scenes) {
      if (sc.wipe && frame >= sc.wipe.start && frame <= sc.wipe.end) {
        const rawProgress = interpolate(frame, [sc.wipe.start, sc.wipe.end], [0, 1], clamp);
        const easedProgress = interpolate(rawProgress, [0, 1], [0, 1], {
          ...clamp,
          easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
        });
        const dividerX = interpolate(easedProgress, [0, 1], [-30, WIDTH + 30], clamp);
        return {
          isWiping: true,
          dividerX,
          progress: easedProgress,
          incomingImage: `haircut-tier-list/${sc.haircut}`,
          outgoingImage: sc.prevHaircut ? `haircut-tier-list/${sc.prevHaircut}` : undefined,
        };
      }
    }
    return {isWiping: false, dividerX: -50, progress: 0, incomingImage: '', outgoingImage: undefined};
  }, [frame]);

  // Active card drop animation
  const activeCardDrop = useMemo(() => {
    const scenes = timingData.scenes as SceneItem[];
    for (const sc of scenes) {
      if (sc.cardDrop && frame >= sc.cardDrop.start - 8 && frame <= sc.cardDrop.end + 22) {
        return {
          tier: sc.cardDrop.tier,
          start: sc.cardDrop.start,
          end: sc.cardDrop.end,
          thumb: TIER_THUMBS[sc.cardDrop.tier],
        };
      }
    }
    return null;
  }, [frame]);

  // Active caption
  const currentCaption = useMemo(() => {
    for (const cap of captionsData) {
      if (frame >= cap.startFrame && frame < cap.endFrame) {
        return cap;
      }
    }
    return null;
  }, [frame]);

  // Outro transition variables
  const summaryScene = timingData.scenes.find((s) => s.id === 'summary');
  const ctaScene = timingData.scenes.find((s) => s.id === 'cta');
  const summaryStart = summaryScene?.startFrame ?? 1519;
  const ctaStart = ctaScene?.startFrame ?? 1596;

  const isSummary = frame >= summaryStart && frame < ctaStart;
  const isOutroCTA = frame >= ctaStart;

  // Smooth crossfade between summary and CTA outro
  const summaryOpacity = interpolate(
    frame,
    [summaryStart - 1, summaryStart, ctaStart - 6, ctaStart + 4],
    [1, 1, 1, 0],
    clamp
  );
  const outroOpacity = interpolate(frame, [ctaStart, ctaStart + 10], [0, 1], clamp);

  // Tier list position animation (glides smoothly to dead center on summary)
  const tierListProgress = interpolate(frame, [summaryStart, summaryStart + 16], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });
  // Total tier list width: 58 (badge) + 10 (gap) + 172 (slot) = 240px. At scale 1.25 = 300px. Centered = (1080 - 300) / 2 = 390px.
  const tierListLeft = interpolate(tierListProgress, [0, 1], [60, (WIDTH - 240 * 1.25) / 2], clamp);
  const tierListScale = interpolate(tierListProgress, [0, 1], [1.0, 1.25], clamp);

  // Character blur and fade out on summary
  const characterBlur = interpolate(frame, [summaryStart, summaryStart + 14], [0, 26], clamp);
  const characterOpacity = interpolate(frame, [summaryStart, summaryStart + 16], [1, 0], clamp);

  // Organic Camera Micro-Breathing Drift
  const cameraDriftY = Math.sin(frame * 0.045) * 2.2;
  const cameraDriftX = Math.cos(frame * 0.032) * 1.4;

  return (
    <AbsoluteFill
      style={{
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: '#16141a',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Synchronized ElevenLabs Audio */}
      <Audio src={staticFile('haircut-tier-list/audio.mp4')} />

      {/* Layer 1: Background Studio Vignette */}
      <AbsoluteFill
        style={{
          background: isOutroCTA
            ? 'radial-gradient(circle at 50% 30%, #1f4468 0%, #10253b 55%, #08121e 100%)'
            : isSummary
            ? 'radial-gradient(circle at 50% 45%, #46404c 0%, #29242d 50%, #151318 100%)'
            : 'radial-gradient(circle at 50% 40%, #78717d 0%, #5d5661 50%, #3e3842 100%)',
        }}
      />

      {/* Layer 2: Character Portrait & Slider Wipe Transition with Organic Camera Depth */}
      {summaryOpacity > 0 && (
        <AbsoluteFill
          style={{
            opacity: characterOpacity * summaryOpacity,
            filter: characterBlur > 0 ? `blur(${characterBlur}px)` : undefined,
            transform: `translate(${cameraDriftX}px, ${cameraDriftY}px) scale(${1.0 + interpolate(
              frame,
              [activeScene.startFrame, activeScene.endFrame],
              [0, 0.035],
              clamp
            )})`,
            transformOrigin: 'center 28%',
          }}
        >
          {wipeState.isWiping ? (
            <>
              {/* Outgoing Haircut (Right of wipe line) */}
              {wipeState.outgoingImage && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    clipPath: `polygon(${wipeState.dividerX}px 0, 100% 0, 100% 100%, ${wipeState.dividerX}px 100%)`,
                  }}
                >
                  <Img
                    src={staticFile(wipeState.outgoingImage)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 20%',
                    }}
                  />
                </div>
              )}

              {/* Incoming Haircut (Left of wipe line) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `polygon(0 0, ${wipeState.dividerX}px 0, ${wipeState.dividerX}px 100%, 0 100%)`,
                }}
              >
                <Img
                  src={staticFile(wipeState.incomingImage)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                  }}
                />
              </div>

              {/* Incoming Haircut with realistic physical Edge Shadow */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `polygon(0 0, ${wipeState.dividerX}px 0, ${wipeState.dividerX}px 100%, 0 100%)`,
                  filter: 'drop-shadow(8px 0 18px rgba(0, 0, 0, 0.65))',
                }}
              >
                <Img
                  src={staticFile(wipeState.incomingImage)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                  }}
                />
              </div>

              {/* Luminous Light Blade along Divider Line */}
              <div
                style={{
                  position: 'absolute',
                  left: wipeState.dividerX - 30,
                  top: 0,
                  bottom: 0,
                  width: 60,
                  background:
                    'radial-gradient(ellipse at center, rgba(140, 197, 242, 0.45) 0%, rgba(255,255,255,0.25) 30%, rgba(255,255,255,0) 80%)',
                  pointerEvents: 'none',
                  zIndex: 19,
                }}
              />

              {/* The Vertical Wipe Slider Line */}
              <div
                style={{
                  position: 'absolute',
                  left: wipeState.dividerX - 2,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  backgroundColor: 'rgba(255, 255, 255, 0.98)',
                  boxShadow:
                    '0 0 16px rgba(255, 255, 255, 0.95), 0 0 32px rgba(112, 197, 255, 0.65)',
                  zIndex: 20,
                }}
              >
                {/* Circular Knob on the slider line with dual comparison arrows */}
                <div
                  style={{
                    position: 'absolute',
                    top: 858,
                    left: '50%',
                    transform: `translate(-50%, -50%) scale(${interpolate(
                      wipeState.progress,
                      [0, 0.5, 1],
                      [1.0, 1.15, 1.0],
                      clamp
                    )})`,
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    border: '3.5px solid rgba(255, 255, 255, 0.98)',
                    boxShadow:
                      '0 0 24px rgba(255, 255, 255, 0.95), 0 0 45px rgba(112, 197, 255, 0.6), 0 8px 24px rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* Horizontal dual-arrow comparison indicator */}
                  <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
                    <path d="M6 7L1 3.5V10.5L6 7Z" fill="#18141c" />
                    <path d="M16 7L21 3.5V10.5L16 7Z" fill="#18141c" />
                    <line x1="10" y1="3.5" x2="10" y2="10.5" stroke="#8e8e93" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="12" y1="3.5" x2="12" y2="10.5" stroke="#8e8e93" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </>
          ) : (
            /* Static Active Haircut */
            <Img
              src={staticFile(`haircut-tier-list/${activeScene.haircut || 'curly-shag.png'}`)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 20%',
              }}
            />
          )}
        </AbsoluteFill>
      )}

      {/* Layer 3: Feature Callout Annotations & Frosted Glass Callout Boxes */}
      {!isOutroCTA &&
        activeScene.callouts &&
        activeScene.callouts.map((c, i) => {
          if (frame < c.start || frame > c.end) return null;
          const targetX = c.target.x;
          const targetY = c.target.y;
          const boxX = c.label.x;
          const boxY = c.label.y;

          // Compute connection point on box edge to point directly to haircut
          const isTargetLeft = targetX < boxX;
          const boxHeight = c.text.includes('\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isTargetLeft
            ? boxX
            : Math.max(boxX + 24, Math.min(boxX + boxWidth - 24, targetX));
          const lineStartY = isTargetLeft ? boxY + boxHeight / 2 : boxY + boxHeight;

          const calloutOpacity = interpolate(
            frame,
            [c.start, c.start + 6, c.end - 6, c.end],
            [0, 1, 1, 0],
            clamp
          );

          // Radar pulse animation
          const pulse = ((frame - c.start) % 24) / 24;
          const pulseRadius = 14 + pulse * 20;
          const pulseOpacity = (1 - pulse) * 0.8;

          // Entrance pop scale for badge
          const badgeScale = interpolate(
            frame,
            [c.start, c.start + 8],
            [0.88, 1.0],
            {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1.0)}
          );

          // Dynamic draw-in progress for indicator line
          const lineLength = Math.hypot(lineStartX - targetX, lineStartY - targetY);
          const lineOffset = interpolate(
            frame,
            [c.start, c.start + 8],
            [lineLength, 0],
            {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1.0)}
          );

          return (
            <div
              key={`callout-${i}`}
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                opacity: calloutOpacity,
                zIndex: 25,
              }}
            >
              <svg width={WIDTH} height={HEIGHT} style={{position: 'absolute', inset: 0}}>
                {/* Dotted indicator line pointing directly to haircut */}
                <line
                  x1={targetX}
                  y1={targetY}
                  x2={lineStartX}
                  y2={lineStartY}
                  stroke="rgba(255, 255, 255, 0.95)"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeDashoffset={lineOffset}
                  filter="drop-shadow(0 2px 6px rgba(0,0,0,0.5))"
                />

                {/* Radar Pulse */}
                <circle
                  cx={targetX}
                  cy={targetY}
                  r={pulseRadius}
                  fill="none"
                  stroke={`rgba(255, 255, 255, ${pulseOpacity})`}
                  strokeWidth="1.8"
                />

                {/* Target Circle (Outer Ring) */}
                <circle
                  cx={targetX}
                  cy={targetY}
                  r="14"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.98)"
                  strokeWidth="2.5"
                  filter="drop-shadow(0 2px 6px rgba(0,0,0,0.6))"
                />
                {/* Target Dot (Inner Core) */}
                <circle
                  cx={targetX}
                  cy={targetY}
                  r="4.5"
                  fill="#ffffff"
                  filter="drop-shadow(0 1px 4px rgba(0,0,0,0.6))"
                />
              </svg>

              {/* Translucent Frosty Glass Callout Box (Matching Rank Cards) */}
              <div
                style={{
                  position: 'absolute',
                  left: boxX,
                  top: boxY,
                  minWidth: 200,
                  maxWidth: 240,
                  boxSizing: 'border-box',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  backdropFilter: 'blur(16px)',
                  border: '1.5px solid rgba(255, 255, 255, 0.35)',
                  borderRadius: 14,
                  padding: '12px 24px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
                  transform: `scale(${badgeScale})`,
                  transformOrigin: isTargetLeft ? 'left center' : 'center top',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    color: '#ffffff',
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: '2px',
                    lineHeight: '1.25',
                    textShadow: '0 2px 6px rgba(0, 0, 0, 0.5)',
                    whiteSpace: 'pre-line',
                    textAlign: 'center',
                  }}
                >
                  {c.text}
                </div>
              </div>
            </div>
          );
        })}

      {/* Layer 4: Haircut Tier List (Top Left / Glides to Center on Summary with Specular Shimmer) */}
      {summaryOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: tierListLeft,
            top: 280,
            transform: `scale(${tierListScale})`,
            transformOrigin: 'top left',
            zIndex: 30,
            width: 270,
            opacity: summaryOpacity,
          }}
        >
          {/* Header Title */}
          <div
            style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: '3px',
              marginBottom: 16,
              textShadow: '0 2px 6px rgba(0,0,0,0.5)',
              textAlign: isSummary ? 'center' : 'left',
            }}
          >
            HAIRCUT TIER LIST
          </div>

          {/* 5 Rows: S, A, B, C, D */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, position: 'relative'}}>
            {TIER_ORDER.map((tierKey) => {
              const isUnlocked = unlockedTiers.has(tierKey);
              const isDroppingInto = activeCardDrop?.tier === tierKey && frame >= activeCardDrop.end;
              const isTargetHover = activeCardDrop?.tier === tierKey && frame < activeCardDrop.end;
              const slotPulse = isDroppingInto
                ? spring({
                    frame: frame - activeCardDrop.end,
                    fps,
                    config: {damping: 12, stiffness: 240},
                  })
                : 1;

              return (
                <div
                  key={tierKey}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    transform: `scale(${1 + (slotPulse - 1) * 0.12})`,
                  }}
                >
                  {/* Tier Letter Badge */}
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 12,
                      backgroundColor: COLORS[tierKey],
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isDroppingInto
                        ? `0 0 28px ${COLORS[tierKey]}, 0 4px 14px rgba(0,0,0,0.4)`
                        : '0 2px 8px rgba(0,0,0,0.25)',
                      transition: 'box-shadow 0.15s ease',
                    }}
                  >
                    <span
                      style={{
                        color: COLORS.tierDarkText,
                        fontSize: 32,
                        fontWeight: 900,
                        lineHeight: 1,
                      }}
                    >
                      {tierKey}
                    </span>
                  </div>

                  {/* Glassy Card Slot */}
                  <div
                    style={{
                      width: 172,
                      height: 58,
                      borderRadius: 12,
                      backgroundColor: isTargetHover
                        ? 'rgba(112, 197, 255, 0.22)'
                        : isDroppingInto
                        ? 'rgba(255, 255, 255, 0.28)'
                        : isSummary && isUnlocked
                        ? 'rgba(255, 255, 255, 0.18)'
                        : COLORS.slotBg,
                      border: isTargetHover
                        ? '1.5px solid rgba(112, 197, 255, 0.85)'
                        : isDroppingInto
                        ? `2px solid ${COLORS[tierKey]}`
                        : isSummary && isUnlocked
                        ? '1.5px solid rgba(255, 255, 255, 0.55)'
                        : `1.5px solid ${COLORS.slotBorder}`,
                      boxShadow: isTargetHover
                        ? '0 0 18px rgba(112, 197, 255, 0.5)'
                        : isDroppingInto
                        ? `0 0 24px ${COLORS[tierKey]}88`
                        : undefined,
                      backdropFilter: 'blur(6px)',
                      display: 'flex',
                      alignItems: 'center',
                      paddingLeft: 4,
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    {isUnlocked && (
                      <Img
                        src={staticFile(TIER_THUMBS[tierKey])}
                        style={{
                          width: 48,
                          height: 50,
                          borderRadius: 8,
                          objectFit: 'cover',
                          border: '1.5px solid rgba(255, 255, 255, 0.5)',
                          boxShadow: '0 3px 8px rgba(0,0,0,0.35)',
                        }}
                      />
                    )}

                    {/* Landing Luminous Ring Burst */}
                    {isDroppingInto && frame - activeCardDrop.end < 14 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 28,
                          top: 29,
                          transform: 'translate(-50%, -50%)',
                          width: interpolate(frame - activeCardDrop.end, [0, 14], [20, 80], clamp),
                          height: interpolate(frame - activeCardDrop.end, [0, 14], [20, 80], clamp),
                          borderRadius: '50%',
                          border: `2px solid ${COLORS[tierKey]}`,
                          opacity: interpolate(frame - activeCardDrop.end, [0, 14], [0.95, 0], clamp),
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {/* Specular Light Shimmer Sweep across the 5 cards in Summary Scene */}
            {isSummary && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: `linear-gradient(115deg, transparent 35%, rgba(255, 255, 255, 0.45) 50%, transparent 65%)`,
                  transform: `translateX(${interpolate(
                    frame,
                    [summaryStart + 10, summaryStart + 45],
                    [-280, 280],
                    clamp
                  )}px)`,
                  opacity: interpolate(frame, [summaryStart + 10, summaryStart + 16, summaryStart + 40, summaryStart + 45], [0, 1, 1, 0], clamp),
                }}
              />
            )}
          </div>

          {/* Subtitle Info below Tier List */}
          {!isSummary && (
            <div style={{marginTop: 18, textAlign: 'left'}}>
              <div
                style={{
                  color: '#ffffff',
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '2px',
                  textShadow: '0 2px 6px rgba(0,0,0,0.5)',
                }}
              >
                JULIAN VANE
              </div>
              <div
                style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: '1.5px',
                  marginTop: 2,
                }}
              >
                ACTOR / MODEL
              </div>
            </div>
          )}
        </div>
      )}

      {/* Layer 5: Drag-and-Drop Card Motion Graphic & Authentic macOS Arrow Cursor with Anticipation & Exit */}
      {!isOutroCTA && activeCardDrop && (
        (() => {
          const startX = 740;
          const startY = 380;

          const tierIndex = TIER_ORDER.indexOf(activeCardDrop.tier);
          const targetSlotX = 60 + 58 + 10 + 4; // 132px
          const targetSlotY = 280 + 40 + tierIndex * 68 + 4;

          const dragProgress = interpolate(
            frame,
            [activeCardDrop.start, activeCardDrop.end],
            [0, 1],
            {...clamp, easing: Easing.bezier(0.22, 0.75, 0.25, 1.0)}
          );

          // Natural human curved arc trajectory (upward lift in Y)
          const arcLift = Math.sin(dragProgress * Math.PI) * -50;
          const currentX = interpolate(dragProgress, [0, 1], [startX, targetSlotX], clamp);
          const currentY = interpolate(dragProgress, [0, 1], [startY, targetSlotY], clamp) + arcLift;

          // Realistic inertia tilt & elevation scale
          const cardScale = interpolate(dragProgress, [0, 0.2, 0.85, 1], [1.0, 1.18, 1.05, 1.0], clamp);
          const tiltAngle = Math.sin(dragProgress * Math.PI) * -9.5;
          const shadowBlur = interpolate(dragProgress, [0, 0.2, 0.85, 1], [8, 38, 20, 6], clamp);

          // Cursor Entrance Anticipation (glides in 6 frames before drag starts)
          const cursorIntroProgress = interpolate(
            frame,
            [activeCardDrop.start - 6, activeCardDrop.start],
            [0, 1],
            {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1.0)}
          );
          const cursorIntroX = interpolate(cursorIntroProgress, [0, 1], [startX + 60, currentX - 6], clamp);
          const cursorIntroY = interpolate(cursorIntroProgress, [0, 1], [startY - 40, currentY - 6], clamp);

          // Cursor Exit (releases on landing and glides away over 8 frames)
          const isPostLanding = frame > activeCardDrop.end;
          const cursorExitProgress = interpolate(
            frame,
            [activeCardDrop.end, activeCardDrop.end + 8],
            [0, 1],
            clamp
          );
          const cursorFinalX = isPostLanding
            ? interpolate(cursorExitProgress, [0, 1], [targetSlotX - 6, targetSlotX - 35], clamp)
            : cursorIntroX;
          const cursorFinalY = isPostLanding
            ? interpolate(cursorExitProgress, [0, 1], [targetSlotY - 6, targetSlotY - 25], clamp)
            : cursorIntroY;
          const cursorOpacity = interpolate(
            frame,
            [activeCardDrop.start - 6, activeCardDrop.start, activeCardDrop.end, activeCardDrop.end + 7],
            [0, 1, 1, 0],
            clamp
          );

          // Grab Click Ripple
          const grabRippleProgress = interpolate(
            frame,
            [activeCardDrop.start, activeCardDrop.start + 8],
            [0, 1],
            clamp
          );
          const grabRippleRadius = 10 + grabRippleProgress * 26;
          const grabRippleOpacity = (1 - grabRippleProgress) * 0.9;

          return (
            <>
              {/* Avatar Card (visible during flight frames) */}
              {frame >= activeCardDrop.start && frame <= activeCardDrop.end && (
                <div
                  style={{
                    position: 'absolute',
                    left: currentX,
                    top: currentY,
                    zIndex: 50,
                    transform: `scale(${cardScale}) rotate(${tiltAngle}deg)`,
                    transformOrigin: 'top left',
                    pointerEvents: 'none',
                  }}
                >
                  {/* Grab Click Ripple */}
                  {grabRippleProgress < 1 && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: grabRippleRadius * 2,
                        height: grabRippleRadius * 2,
                        borderRadius: '50%',
                        border: '2px solid rgba(140, 197, 242, 0.95)',
                        boxShadow: '0 0 14px rgba(140, 197, 242, 0.85)',
                        transform: 'translate(-50%, -50%)',
                        opacity: grabRippleOpacity,
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                  {/* Avatar Card Thumbnail */}
                  <div
                    style={{
                      width: 50,
                      height: 52,
                      borderRadius: 10,
                      overflow: 'hidden',
                      border: '2px solid rgba(255, 255, 255, 0.98)',
                      boxShadow: `0 12px ${shadowBlur}px rgba(0, 0, 0, 0.65), 0 2px 6px rgba(0, 0, 0, 0.35)`,
                    }}
                  >
                    <Img
                      src={staticFile(activeCardDrop.thumb)}
                      style={{width: '100%', height: '100%', objectFit: 'cover'}}
                    />
                  </div>
                </div>
              )}

              {/* Authentic macOS Arrow Cursor with Anticipation, Drag, and Smooth Exit */}
              <div
                style={{
                  position: 'absolute',
                  left: cursorFinalX,
                  top: cursorFinalY,
                  zIndex: 55,
                  opacity: cursorOpacity,
                  filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.65))',
                  transform: frame >= activeCardDrop.end ? 'scale(0.92)' : 'scale(1.0)',
                  transition: 'transform 0.06s ease',
                  pointerEvents: 'none',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 2L18 16L11.5 16.5L15 23L12 24.5L8.5 18L4 22V2Z"
                    fill="#18141c"
                    stroke="#18141c"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 4.5L15.5 14.5L10.5 15L13.8 21.2L12 22.1L8.7 15.9L5.5 19V4.5Z"
                    fill="#ffffff"
                  />
                </svg>
              </div>
            </>
          );
        })()
      )}

      {/* Layer 6: Big Tier Pop-in Tag Under Chin with Glassmorphism Halo */}
      {!isOutroCTA &&
        currentCaption?.tierLetter && (
          (() => {
            const letter = currentCaption.tierLetter as TierLevel;
            const popScale = spring({
              frame: frame - currentCaption.startFrame,
              fps,
              config: {damping: 11, stiffness: 220},
            });

            return (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 1040,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 40,
                  transform: `scale(${popScale})`,
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(20, 18, 24, 0.78)',
                    backdropFilter: 'blur(12px)',
                    border: `2px solid ${COLORS[letter]}`,
                    borderRadius: 24,
                    padding: '12px 38px',
                    boxShadow: `0 14px 40px rgba(0, 0, 0, 0.7), 0 0 32px ${COLORS[letter]}66`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      color: COLORS[letter],
                      fontSize: 66,
                      fontWeight: 950,
                      textShadow: `0 0 22px ${COLORS[letter]}`,
                    }}
                  >
                    {letter}
                  </span>
                  <span
                    style={{
                      color: '#ffffff',
                      fontSize: 54,
                      fontWeight: 900,
                      letterSpacing: '-0.5px',
                    }}
                  >
                    tier.
                  </span>
                </div>
              </div>
            );
          })()
        )}

      {/* Layer 7: Lower-Third Animated Captions with Real-time Word-by-Word Spoken Highlight */}
      {!isOutroCTA && currentCaption && !currentCaption.tierLetter && (
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            top: 1380,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            zIndex: 40,
          }}
        >
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.35,
              color: '#ffffff',
              textShadow: '0 3px 12px rgba(0, 0, 0, 0.9), 0 1px 4px rgba(0, 0, 0, 0.95)',
              maxWidth: 960,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {(() => {
              const words =
                currentCaption.words && currentCaption.words.length > 0
                  ? currentCaption.words
                  : currentCaption.text.split(' ').map((t: string) => ({text: t, startFrame: 0, endFrame: 9999}));

              // Find which word is currently being spoken:
              const activeIndex = words.findIndex((w: any, idx: number) => {
                const next = words[idx + 1];
                const nextStart = next ? next.startFrame : w.endFrame + 5;
                return frame >= w.startFrame && frame < nextStart;
              });

              return words.map((w: any, idx: number) => {
                const isActive = idx === activeIndex;

                return (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-block',
                      margin: '0 7px',
                      color: isActive ? COLORS.blueHighlight : '#ffffff',
                      transform: isActive ? 'scale(1.18)' : 'scale(1.0)',
                      fontWeight: isActive ? 900 : 800,
                      opacity: isActive ? 1.0 : 0.92,
                      textShadow: isActive
                        ? `0 0 22px rgba(112, 197, 255, 0.95), 0 4px 12px rgba(0,0,0,0.95)`
                        : '0 3px 10px rgba(0, 0, 0, 0.85)',
                      transition: 'transform 0.08s ease, color 0.08s ease',
                    }}
                  >
                    {w.text}
                  </span>
                );
              });
            })()}
          </div>
        </div>
      )}

      {/* Layer 8: Outro CTA Screen: POTENTIAL AI Branding & Instagram Comments */}
      {outroOpacity > 0 && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 60,
            opacity: outroOpacity,
          }}
        >
          {/* Potential AI App Icon & Name */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: 130,
              marginBottom: 35,
              transform: `scale(${interpolate(
                frame,
                [ctaStart, ctaStart + 14],
                [0.88, 1.0],
                {...clamp, easing: Easing.bezier(0.18, 0.89, 0.32, 1.0)}
              )})`,
            }}
          >
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: 34,
                backgroundColor: '#0a0a0e',
                border: '1.5px solid rgba(255, 255, 255, 0.22)',
                boxShadow:
                  '0 18px 45px rgba(0, 0, 0, 0.65), 0 0 32px rgba(56, 189, 248, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <Img
                src={staticFile('haircut-tier-list/potential-ai-app-icon.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
            <div
              style={{
                color: '#ffffff',
                fontSize: 60,
                fontWeight: 900,
                letterSpacing: '-0.5px',
                marginTop: 18,
                textShadow: '0 4px 14px rgba(0, 0, 0, 0.4)',
              }}
            >
              Potential AI
            </div>
          </div>

          {/* Clean High-DPI Native Instagram Comments Sheet */}
          <div
            style={{
              width: 780,
              backgroundColor: '#1c1c1e',
              borderRadius: 32,
              padding: '24px 28px',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.65)',
              transform: `translateY(${interpolate(
                frame,
                [ctaStart, ctaStart + 16],
                [90, 0],
                {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1)}
              )}px)`,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              border: '1px solid rgba(255, 255, 255, 0.12)',
              position: 'relative',
            }}
          >
            {/* Grab Handle */}
            <div
              style={{
                width: 48,
                height: 5,
                borderRadius: 3,
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                margin: '0 auto 6px auto',
              }}
            />

            {/* Header */}
            <div
              style={{
                color: '#ffffff',
                fontSize: 22,
                fontWeight: 800,
                textAlign: 'center',
                letterSpacing: '0.5px',
                marginBottom: 6,
              }}
            >
              Comments
            </div>

            {/* Comment 1: rue.bennett */}
            {(() => {
              const c1Start = ctaStart + 6;
              const c1Pop = interpolate(frame, [c1Start, c1Start + 8], [0.92, 1.0], clamp);
              const c1Opacity = interpolate(frame, [c1Start, c1Start + 6], [0, 1], clamp);

              return (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transform: `scale(${c1Pop})`,
                    opacity: c1Opacity,
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #4f46e5, #06b6d4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: 18,
                      }}
                    >
                      R
                    </div>
                    <div>
                      <div style={{color: '#ffffff', fontSize: 18, fontWeight: 700}}>
                        rue.bennett <span style={{color: '#8e8e93', fontWeight: 500, fontSize: 15}}>now</span>
                      </div>
                      <div style={{color: '#f2f2f7', fontSize: 19, fontWeight: 800, marginTop: 2}}>
                        POTENTIAL AI
                      </div>
                    </div>
                  </div>
                  <div style={{color: '#ef4444', fontSize: 20}}>{'\u2764\uFE0F'}</div>
                </div>
              );
            })()}

            {/* Comment 2: cassie.howard */}
            {(() => {
              const c2Start = ctaStart + 20;
              const c2Pop = interpolate(frame, [c2Start, c2Start + 8], [0.92, 1.0], clamp);
              const c2Opacity = interpolate(frame, [c2Start, c2Start + 6], [0, 1], clamp);

              return (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transform: `scale(${c2Pop})`,
                    opacity: c2Opacity,
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #ec4899, #f59e0b)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: 18,
                      }}
                    >
                      C
                    </div>
                    <div>
                      <div style={{color: '#ffffff', fontSize: 18, fontWeight: 700}}>
                        cassie.howard <span style={{color: '#8e8e93', fontWeight: 500, fontSize: 15}}>2m</span>
                      </div>
                      <div style={{color: '#f2f2f7', fontSize: 19, fontWeight: 800, marginTop: 2}}>
                        POTENTIAL AI
                      </div>
                    </div>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 6, color: '#ef4444', fontSize: 16}}>
                    <span>{'\u2764\uFE0F'}</span> <span style={{color: '#8e8e93', fontWeight: 700}}>14</span>
                  </div>
                </div>
              );
            })()}

            {/* Comment 3: maddy.perez */}
            {(() => {
              const c3Start = ctaStart + 34;
              const c3Pop = interpolate(frame, [c3Start, c3Start + 8], [0.92, 1.0], clamp);
              const c3Opacity = interpolate(frame, [c3Start, c3Start + 6], [0, 1], clamp);

              return (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transform: `scale(${c3Pop})`,
                    opacity: c3Opacity,
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: 18,
                      }}
                    >
                      M
                    </div>
                    <div>
                      <div style={{color: '#ffffff', fontSize: 18, fontWeight: 700}}>
                        maddy.perez <span style={{color: '#8e8e93', fontWeight: 500, fontSize: 15}}>5m</span>
                      </div>
                      <div style={{color: '#f2f2f7', fontSize: 19, fontWeight: 800, marginTop: 2}}>
                        POTENTIAL AI {'\uD83D\uDD25'}
                      </div>
                    </div>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 6, color: '#ef4444', fontSize: 16}}>
                    <span>{'\u2764\uFE0F'}</span> <span style={{color: '#8e8e93', fontWeight: 700}}>8</span>
                  </div>
                </div>
              );
            })()}

            {/* Quick Emoji Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                paddingTop: 10,
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: 24,
              }}
            >
              {['\u2764\uFE0F', '\uD83D\uDE4C', '\uD83D\uDD25', '\uD83D\uDC4F', '\uD83D\uDE22', '\uD83D\uDE0D', '\uD83D\uDE2E', '\uD83D\uDE02'].map((emoji, idx) => (
                <span key={idx}>{emoji}</span>
              ))}
            </div>

            {/* Add Comment Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px',
                borderRadius: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#8e8e93',
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              <span>Add a comment...</span>
              <span style={{color: '#38bdf8', fontWeight: 800}}>Post</span>
            </div>
          </div>

          {/* Floating Live Reaction Emojis Rising on Right Edge */}
          {FLOATING_REACTIONS.map((r, idx) => {
            const relFrame = frame - (ctaStart + r.startOffset);
            if (relFrame < 0 || relFrame > 90) return null;

            const rx = r.x + Math.sin(relFrame * r.swayFreq) * 16;
            const ry = 1380 - relFrame * r.speed;
            const rOpacity = interpolate(relFrame, [0, 8, 70, 90], [0, 0.95, 0.95, 0], clamp);
            const rScale = interpolate(relFrame, [0, 10, 90], [0.5, 1.2, 0.9], clamp);

            return (
              <div
                key={`float-react-${idx}`}
                style={{
                  position: 'absolute',
                  left: rx,
                  top: ry,
                  transform: `scale(${rScale})`,
                  opacity: rOpacity,
                  fontSize: 32,
                  filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.55))',
                  pointerEvents: 'none',
                }}
              >
                {r.emoji}
              </div>
            );
          })}

          {/* Outro CTA Subtitle with real-time spoken highlight */}
          <div
            style={{
              marginTop: 45,
              fontSize: 44,
              fontWeight: 800,
              color: '#ffffff',
              textAlign: 'center',
              maxWidth: 920,
              lineHeight: 1.35,
              textShadow: '0 3px 12px rgba(0, 0, 0, 0.85)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {(() => {
              const outroWords = [
                {text: 'Comment', startFrame: 1596, endFrame: 1609},
                {text: '"POTENTIAL', startFrame: 1609, endFrame: 1630, isBrand: true},
                {text: 'AI"', startFrame: 1630, endFrame: 1644, isBrand: true},
                {text: 'and', startFrame: 1662, endFrame: 1666},
                {text: "I'll", startFrame: 1666, endFrame: 1674},
                {text: 'send', startFrame: 1674, endFrame: 1681},
                {text: 'you', startFrame: 1681, endFrame: 1688},
                {text: 'the', startFrame: 1688, endFrame: 1693},
                {text: 'link', startFrame: 1693, endFrame: 1700},
                {text: 'to', startFrame: 1700, endFrame: 1707},
                {text: 'the', startFrame: 1707, endFrame: 1710},
                {text: 'app', startFrame: 1710, endFrame: 1719},
                {text: 'that', startFrame: 1719, endFrame: 1725},
                {text: 'tells', startFrame: 1725, endFrame: 1732},
                {text: 'you.', startFrame: 1732, endFrame: 1741},
              ];

              const activeOutroIdx = outroWords.findIndex((w, idx) => {
                const next = outroWords[idx + 1];
                const nextStart = next ? next.startFrame : w.endFrame + 5;
                return frame >= w.startFrame && frame < nextStart;
              });

              return outroWords.map((w, idx) => {
                const isActive = idx === activeOutroIdx;
                const isBrand = w.isBrand;

                return (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-block',
                      margin: '0 6px',
                      color: isActive
                        ? '#70c5ff'
                        : isBrand
                        ? COLORS.blueHighlight
                        : '#ffffff',
                      transform: isActive ? 'scale(1.18)' : isBrand ? 'scale(1.05)' : 'scale(1.0)',
                      fontWeight: isActive || isBrand ? 900 : 800,
                      textShadow: isActive
                        ? '0 0 22px rgba(112, 197, 255, 0.95), 0 3px 12px rgba(0,0,0,0.95)'
                        : isBrand
                        ? '0 0 14px rgba(140, 197, 242, 0.7), 0 3px 10px rgba(0,0,0,0.85)'
                        : '0 3px 10px rgba(0,0,0,0.85)',
                      transition: 'transform 0.08s ease, color 0.08s ease',
                    }}
                  >
                    {w.text}
                  </span>
                );
              });
            })()}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
