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
import timingData from './timothee_chalametRankingTiming.json';
import captionsData from './timothee_chalametRankingCaptions.json';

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
  image?: string;
  prevImage?: string;
  startFrame: number;
  endFrame: number;
  activeTier?: TierLevel;
  activeScore?: string;
  wipe?: {start: number; end: number};
  cardDrop?: {tier: TierLevel; start: number; end: number};
  callouts?: CalloutItem[];
}

const TIER_ORDER: TierLevel[] = ['S', 'A', 'B', 'C', 'D'];

const TIER_THUMBS: Record<TierLevel, string> = {
  S: 'timothee-chalamet-ranking/thumb_tier_s.png',
  A: 'timothee-chalamet-ranking/thumb_tier_a.png',
  B: 'timothee-chalamet-ranking/thumb_tier_b.png',
  C: 'timothee-chalamet-ranking/thumb_tier_c.png',
  D: 'timothee-chalamet-ranking/thumb_tier_d.png',
};

const WIDTH = 1080;
const HEIGHT = 1920;

const FLOATING_REACTIONS = [
  {emoji: '❤️', startOffset: 12, x: 890, speed: 2.8, swayFreq: 0.12},
  {emoji: '🔥', startOffset: 24, x: 925, speed: 3.2, swayFreq: 0.15},
  {emoji: '❤️', startOffset: 42, x: 870, speed: 2.6, swayFreq: 0.10},
  {emoji: '🔥', startOffset: 58, x: 915, speed: 3.0, swayFreq: 0.14},
  {emoji: '❤️', startOffset: 74, x: 885, speed: 2.7, swayFreq: 0.11},
  {emoji: '🔥', startOffset: 92, x: 935, speed: 3.1, swayFreq: 0.13},
];

export const TimotheeChalametRankingVideo: React.FC = () => {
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
    // Tier D is unlocked from start
    unlocked.add('D');
    const scenes = timingData.scenes as SceneItem[];
    for (const sc of scenes) {
      if (sc.cardDrop && frame >= sc.cardDrop.end) {
        unlocked.add(sc.cardDrop.tier);
      }
    }
    return unlocked;
  }, [frame]);

  // Current active wipe transition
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
          incomingImage: `timothee-chalamet-ranking/${sc.image}`,
          outgoingImage: sc.prevImage ? `timothee-chalamet-ranking/${sc.prevImage}` : undefined,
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
  const summaryScene = timingData.scenes.find((s) => s.id === 'summary' || s.id === 'scene6_summary' || s.id.includes('summary'));
  const ctaScene = timingData.scenes.find((s) => s.id === 'cta' || s.id === 'scene7_outro' || s.id.includes('outro'));
  const summaryStart = summaryScene?.startFrame ?? 2334;
  const ctaStart = ctaScene?.startFrame ?? 2453;

  const isSummary = frame >= summaryStart && frame < ctaStart;
  const isOutroCTA = frame >= ctaStart;

  // Crossfade between summary and CTA outro
  const summaryOpacity = interpolate(
    frame,
    [summaryStart - 1, summaryStart, ctaStart - 6, ctaStart + 4],
    [1, 1, 1, 0],
    clamp
  );
  const outroOpacity = interpolate(frame, [ctaStart, ctaStart + 10], [0, 1], clamp);

  // Tier list position animation (glides smoothly to center on summary)
  const tierListProgress = interpolate(frame, [summaryStart, summaryStart + 18], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  });
  const tierListLeft = interpolate(tierListProgress, [0, 1], [60, (WIDTH - 240 * 1.35) / 2], clamp);
  const tierListTop = interpolate(tierListProgress, [0, 1], [260, 360], clamp);
  const tierListScale = interpolate(tierListProgress, [0, 1], [1.0, 1.35], clamp);

  // Character blur and fade out on summary
  const characterBlur = interpolate(frame, [summaryStart, summaryStart + 14], [0, 26], clamp);
  const characterOpacity = interpolate(frame, [summaryStart, summaryStart + 16], [1, 0], clamp);

  // Organic Camera Micro-Breathing Drift -> Disabled for rock-solid stability
  const cameraDriftY = 0;
  const cameraDriftX = 0;

  // Current active rating score badge
  const activeRating = String(activeScene.activeScore ?? '2').replace('.0', '');
  const activeTierLevel = activeScene.activeTier ?? 'D';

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
      {/* Audio Track */}
      <Audio src={staticFile('timothee-chalamet-ranking/audio.mp3')} />

      {/* Layer 1: Background Studio Vignette */}
      <AbsoluteFill
        style={{
          background: isOutroCTA
            ? 'radial-gradient(circle at 50% 30%, #1f4468 0%, #10253b 55%, #08121e 100%)'
            : isSummary
            ? 'radial-gradient(circle at 50% 45%, #46404c 0%, #29242d 50%, #151318 100%)'
            : 'radial-gradient(circle at 50% 40%, #5d5661 0%, #3e3842 50%, #1a171d 100%)',
        }}
      />

      {/* Layer 2: Character Portrait & Slider Wipe Transition */}
      {summaryOpacity > 0 && (
        <AbsoluteFill
          style={{
            opacity: characterOpacity * summaryOpacity,
            filter: characterBlur > 0 ? `blur(${characterBlur}px)` : undefined,
            transform: 'translate(0px, 120px) scale(1.18)',
            transformOrigin: 'center 28%',
          }}
        >
          {wipeState.isWiping ? (
            <>
              {/* Outgoing Image (Right of wipe line) */}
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

              {/* Incoming Image (Left of wipe line) */}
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

              {/* Edge Shadow */}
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
                {/* Circular Knob */}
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
            /* Static Active Portrait */
            <Img
              src={staticFile(`timothee-chalamet-ranking/${activeScene.image || 'tier_d.png'}`)}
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
          const rawBoxX = c.label.x;
          const rawBoxY = c.label.y;

          // Guard: Never allow callouts to sit behind the left 5 ranking cards (x: 0-380, y: 220-750)
          const isBehindLeftCards = rawBoxX < 380 && rawBoxY < 750;
          const boxX = isBehindLeftCards ? 780 : rawBoxX;
          const boxY = isBehindLeftCards ? Math.max(rawBoxY, 320) : rawBoxY;

          const isBoxOnRight = boxX > targetX;
          const boxHeight = c.text.includes('\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isBoxOnRight ? boxX : boxX + boxWidth;
          const lineStartY = boxY + boxHeight / 2;

          // Overall callout fade in / out
          const calloutOpacity = interpolate(
            frame,
            [c.start, c.start + 4, c.end - 6, c.end],
            [0, 1, 1, 0],
            clamp
          );

          // Phase 1: Pointer dot on face expands cleanly
          const dotScale = interpolate(
            frame,
            [c.start, c.start + 6],
            [0, 1],
            {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)}
          );

          const pulse = ((frame - c.start) % 24) / 24;
          const pulseRadius = 14 + pulse * 18;
          const pulseOpacity = (1 - pulse) * 0.7;

          // Phase 2: Connecting arrow line filling-up / drawing motion from face to box
          const lineProgress = interpolate(
            frame,
            [c.start + 3, c.start + 13],
            [0, 1],
            {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1.0)}
          );
          const curLineX = targetX + (lineStartX - targetX) * lineProgress;
          const curLineY = targetY + (lineStartY - targetY) * lineProgress;

          // Phase 3: Box scales in smoothly as the arrow completes
          const boxScale = interpolate(
            frame,
            [c.start + 9, c.start + 16],
            [0.86, 1.0],
            {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)}
          );
          const boxOpacity = interpolate(
            frame,
            [c.start + 9, c.start + 14],
            [0, 1],
            clamp
          );

          // Phase 4: Text typing effect
          const typeProgress = interpolate(
            frame,
            [c.start + 12, c.start + 26],
            [0, 1],
            clamp
          );
          const visibleCount = Math.max(1, Math.floor(typeProgress * c.text.length));
          const typedText = c.text.slice(0, visibleCount);
          const isTyping = frame >= c.start + 12 && frame < c.start + 28;

          return (
            <div
              key={`callout-${i}`}
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                opacity: calloutOpacity,
                zIndex: 35,
              }}
            >
              <svg width={WIDTH} height={HEIGHT} style={{position: 'absolute', inset: 0}}>
                {/* Connecting Line Drawing Motion */}
                {lineProgress > 0 && (
                  <line
                    x1={targetX}
                    y1={targetY}
                    x2={curLineX}
                    y2={curLineY}
                    stroke="rgba(255, 255, 255, 0.95)"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    filter="drop-shadow(0 2px 6px rgba(0,0,0,0.5))"
                  />
                )}
                {/* Arrow completing head / lead point */}
                {lineProgress > 0 && lineProgress < 1 && (
                  <circle
                    cx={curLineX}
                    cy={curLineY}
                    r="4"
                    fill="#ffffff"
                    filter="drop-shadow(0 0 6px rgba(255,255,255,0.9))"
                  />
                )}
                {/* Pointer on Face with clean entrance */}
                <g transform={`translate(${targetX}, ${targetY}) scale(${dotScale}) translate(${-targetX}, ${-targetY})`}>
                  <circle
                    cx={targetX}
                    cy={targetY}
                    r={pulseRadius}
                    fill="none"
                    stroke={`rgba(255, 255, 255, ${pulseOpacity})`}
                    strokeWidth="1.8"
                  />
                  <circle
                    cx={targetX}
                    cy={targetY}
                    r="14"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.98)"
                    strokeWidth="2.5"
                    filter="drop-shadow(0 2px 6px rgba(0,0,0,0.6))"
                  />
                  <circle
                    cx={targetX}
                    cy={targetY}
                    r="4.5"
                    fill="#ffffff"
                    filter="drop-shadow(0 1px 4px rgba(0,0,0,0.6))"
                  />
                </g>
              </svg>

              {/* Callout Box with Typing Effect */}
              <div
                style={{
                  position: 'absolute',
                  left: boxX,
                  top: boxY,
                  minWidth: 200,
                  maxWidth: 250,
                  boxSizing: 'border-box',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  backdropFilter: 'blur(16px)',
                  border: '1.5px solid rgba(255, 255, 255, 0.35)',
                  borderRadius: 14,
                  padding: '12px 24px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
                  transform: `scale(${boxScale})`,
                  transformOrigin: isBoxOnRight ? 'left center' : 'right center',
                  opacity: boxOpacity,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Invisible full text ensures stable box sizing while typing */}
                <div
                  style={{
                    color: 'transparent',
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: '2px',
                    lineHeight: '1.25',
                    whiteSpace: 'pre-line',
                    textAlign: 'center',
                    userSelect: 'none',
                  }}
                >
                  {c.text}
                </div>

                {/* Visible typed text overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    padding: '12px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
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
                  {typedText}
                  {isTyping && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: 2,
                        height: '1em',
                        backgroundColor: '#ffffff',
                        marginLeft: 3,
                        verticalAlign: 'middle',
                        opacity: frame % 6 < 3 ? 1 : 0,
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}

      {/* Layer 4: Looksmaxxing Tier List (Top Left / Glides to Center on Summary with Specular Shimmer) */}
      {summaryOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: tierListLeft,
            top: tierListTop,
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
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '3px',
              marginBottom: 14,
              textShadow: '0 2px 6px rgba(0,0,0,0.5)',
              textAlign: isSummary ? 'center' : 'left',
            }}
          >
            FACIAL TIER LIST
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
                  fontSize: 24,
                  fontWeight: 900,
                  letterSpacing: '2px',
                  lineHeight: 1.15,
                  textShadow: '0 2px 8px rgba(0,0,0,0.7)',
                }}
              >
                TIMOTHÉE CHALAMET
              </div>
              <div
                style={{
                  color: 'rgba(255, 255, 255, 0.75)',
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  marginTop: 4,
                  textShadow: '0 2px 6px rgba(0,0,0,0.6)',
                }}
              >
                DESERT MESSIAH
              </div>
            </div>
          )}
        </div>
      )}

      {/* Layer 5: Drag-and-Drop Card Motion Graphic with macOS Arrow Cursor */}
      {!isOutroCTA && activeCardDrop && (
        (() => {
          const startX = 740;
          const startY = 380;

          const tierIndex = TIER_ORDER.indexOf(activeCardDrop.tier);
          const targetSlotX = 60 + 58 + 10 + 4;
          const targetSlotY = 260 + 38 + tierIndex * 68 + 4;

          const dragProgress = interpolate(
            frame,
            [activeCardDrop.start, activeCardDrop.end],
            [0, 1],
            {...clamp, easing: Easing.bezier(0.22, 0.75, 0.25, 1.0)}
          );

          const arcLift = Math.sin(dragProgress * Math.PI) * -50;
          const currentX = interpolate(dragProgress, [0, 1], [startX, targetSlotX], clamp);
          const currentY = interpolate(dragProgress, [0, 1], [startY, targetSlotY], clamp) + arcLift;

          const cardScale = interpolate(dragProgress, [0, 0.2, 0.85, 1], [1.0, 1.18, 1.05, 1.0], clamp);
          const tiltAngle = Math.sin(dragProgress * Math.PI) * -9.5;
          const shadowBlur = interpolate(dragProgress, [0, 0.2, 0.85, 1], [8, 38, 20, 6], clamp);

          const cursorIntroProgress = interpolate(
            frame,
            [activeCardDrop.start - 6, activeCardDrop.start],
            [0, 1],
            {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1.0)}
          );
          const cursorIntroX = interpolate(cursorIntroProgress, [0, 1], [startX + 60, currentX - 6], clamp);
          const cursorIntroY = interpolate(cursorIntroProgress, [0, 1], [startY - 40, currentY - 6], clamp);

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

          return (
            <>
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

              <div
                style={{
                  position: 'absolute',
                  left: cursorFinalX,
                  top: cursorFinalY,
                  zIndex: 55,
                  opacity: cursorOpacity,
                  filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.65))',
                  transform: frame >= activeCardDrop.end ? 'scale(0.92)' : 'scale(1.0)',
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

      {/* Layer 6: Dynamic Floating Rating Badge on Character HUD */}
      {!isOutroCTA && !isSummary && (
        <div
          style={{
            position: 'absolute',
            right: 60,
            top: 260,
            zIndex: 40,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
            borderRadius: 16,
            padding: '10px 22px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <span
            style={{
              color: 'rgba(255, 255, 255, 0.75)',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '2px',
            }}
          >
            SCORE
          </span>
          <span
            style={{
              color: COLORS[activeTierLevel],
              fontSize: 34,
              fontWeight: 950,
              textShadow: `0 0 16px ${COLORS[activeTierLevel]}`,
            }}
          >
            {activeRating}
          </span>
          <span
            style={{
              color: '#ffffff',
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: '1px',
            }}
          >
            / 10
          </span>
        </div>
      )}

      {/* Layer 7: Lower-Third Animated Captions with Real-time Word-by-Word Spoken Highlight */}
      {!isOutroCTA && currentCaption && (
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
                      margin: '0 12px',
                      color: isActive ? COLORS.blueHighlight : '#ffffff',
                      transform: isActive ? 'scale(1.18)' : 'scale(1.0)',
                      fontWeight: isActive ? 900 : 800,
                      opacity: isActive ? 1.0 : 0.92,
                      textShadow: isActive
                        ? `0 0 22px rgba(112, 197, 255, 0.95), 0 4px 12px rgba(0,0,0,0.95)`
                        : '0 3px 10px rgba(0, 0, 0, 0.85)',
                      transition: 'transform 0.08s ease, color 0.08s ease',
                    }}
                  >{w.word || w.text}</span>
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
                src={staticFile('timothee-chalamet-ranking/potential-ai-app-icon.png')}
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
            <div
              style={{
                width: 48,
                height: 5,
                borderRadius: 3,
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                margin: '0 auto 6px auto',
              }}
            />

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

            {/* Comment 1: marcus_v */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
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
                  M
                </div>
                <div>
                  <div style={{color: '#ffffff', fontSize: 18, fontWeight: 700}}>marcus_v</div>
                  <div style={{color: 'rgba(255, 255, 255, 0.85)', fontSize: 16, marginTop: 2}}>
                    POTENTIAL AI 🔥
                  </div>
                </div>
              </div>
              <div style={{color: '#ff3b30', fontSize: 18}}>❤️ 2.4k</div>
            </div>

            {/* Comment 2: alex_j */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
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
                  A
                </div>
                <div>
                  <div style={{color: '#ffffff', fontSize: 18, fontWeight: 700}}>alex_j</div>
                  <div style={{color: 'rgba(255, 255, 255, 0.85)', fontSize: 16, marginTop: 2}}>
                    Need my face scanned ASAP
                  </div>
                </div>
              </div>
              <div style={{color: '#ff3b30', fontSize: 18}}>❤️ 1.8k</div>
            </div>

            {/* Comment 3: devin_k */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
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
                  D
                </div>
                <div>
                  <div style={{color: '#ffffff', fontSize: 18, fontWeight: 700}}>devin_k</div>
                  <div style={{color: 'rgba(255, 255, 255, 0.85)', fontSize: 16, marginTop: 2}}>
                    POTENTIAL AI ❤️
                  </div>
                </div>
              </div>
              <div style={{color: '#ff3b30', fontSize: 18}}>❤️ 940</div>
            </div>

            {/* Floating Live Reactions */}
            {FLOATING_REACTIONS.map((r, i) => {
              const relFrame = frame - (ctaStart + r.startOffset);
              if (relFrame < 0) return null;
              const yDist = relFrame * r.speed * 4.5;
              const sway = Math.sin(relFrame * r.swayFreq) * 18;
              const reactionOpacity = interpolate(relFrame, [0, 8, 45, 60], [0, 1, 1, 0], clamp);

              return (
                <div
                  key={`reaction-${i}`}
                  style={{
                    position: 'absolute',
                    right: 40 + sway,
                    bottom: 30 + yDist,
                    fontSize: 32,
                    opacity: reactionOpacity,
                    pointerEvents: 'none',
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.6))',
                  }}
                >
                  {r.emoji}
                </div>
              );
            })}
          </div>

          {/* Action Caption */}
          <div
            style={{
              color: '#ffffff',
              fontSize: 38,
              fontWeight: 900,
              letterSpacing: '2px',
              marginTop: 48,
              textAlign: 'center',
              textShadow: '0 4px 16px rgba(0, 0, 0, 0.65)',
            }}
          >
            COMMENT <span style={{color: COLORS.blueHighlight}}>"POTENTIAL AI"</span> TO SCAN
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
