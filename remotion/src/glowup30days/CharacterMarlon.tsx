import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame } from 'remotion';
import { ArticulatedArm } from './ArticulatedArm';

export interface CharacterMarlonProps {
  glowUpPercent?: number; // 0 to 100
  expression?: 'neutral' | 'blush' | 'shocked' | 'smile' | 'awkward' | 'drinking' | 'disgust' | 'cringe' | 'scared' | 'shocked_pain';
  showStink?: boolean;
  showFlies?: boolean;
  showPhone?: boolean;
  isWaving?: boolean;
  isTalking?: boolean;
  showShowerCap?: boolean;
  showBraces?: boolean;
  showSoap?: boolean;
  showDeodorant?: boolean;
  showTowel?: boolean;
  outfit?: 'default' | 'shirtless' | 'towel' | 'grooming_pluck' | 'grooming_deodorant';
  eyebrowState?: 'unibrow' | 'tugging' | 'severing' | 'two_brows';
  teethState?: 'yellow_plaque' | 'brushing' | 'clean_sparkle' | 'default';
  action?:
    | 'idle'
    | 'point_sticker'
    | 'sniff_armpit'
    | 'pinch_nose'
    | 'shiver_knees'
    | 'touch_curtain'
    | 'swat_flies'
    | 'pull_shirt'
    | 'point_socks'
    | 'hold_bottle'
    | 'apply_deodorant'
    | 'reach_cabinet'
    | 'hold_relic'
    | 'touch_brow'
    | 'reach_drawer'
    | 'hold_tweezers'
    | 'pluck_yank'
    | 'touch_two_brows'
    | 'pull_lip'
    | 'squeeze_paste'
    | 'brush_teeth'
    | 'rinse_spit'
    | 'smile_reveal'
    | 'thumbs_up'
    | 'wave';
  frameOverride?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const CharacterMarlon: React.FC<CharacterMarlonProps> = ({
  glowUpPercent = 0,
  expression = 'smile',
  showStink = true,
  showFlies = true,
  showPhone = false,
  isWaving = true,
  isTalking = false,
  showShowerCap = false,
  showBraces = false,
  showSoap = false,
  showDeodorant = false,
  showTowel = false,
  outfit = 'default',
  eyebrowState = 'unibrow',
  teethState = 'default',
  action = 'idle',
  frameOverride,
  width = 860,
  height = 1260,
  style,
}) => {
  // Safe frame retrieval (handles both Remotion composition & external render)
  let frame = frameOverride ?? 0;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const cf = useCurrentFrame();
    if (frameOverride === undefined) {
      frame = cf;
    }
  } catch {
    frame = frameOverride ?? 0;
  }

  // 1. Natural Cartoon Respiratory Breathing (~3.5 second cycle, 105 frames at 30fps)
  const breatheCycle = (Math.sin(frame * 0.06) + 1) / 2; // 0 to 1
  const chestBreatheScaleY = interpolate(breatheCycle, [0, 1], [0.995, 1.015], {
    easing: Easing.inOut(Easing.quad),
  });
  const chestBreatheScaleX = interpolate(breatheCycle, [0, 1], [1.005, 0.995], {
    easing: Easing.inOut(Easing.quad),
  });
  const shoulderLiftY = interpolate(breatheCycle, [0, 1], [1.0, -2.5], {
    easing: Easing.inOut(Easing.quad),
  });
  const bellyBreathe = interpolate(breatheCycle, [0, 1], [-1.0, 2.2], {
    easing: Easing.inOut(Easing.quad),
  });
  const headBreatheY = interpolate(Math.sin(frame * 0.06 - 0.4), [-1, 1], [1.0, -1.8]);
  const headIdleTilt = Math.sin(frame * 0.03) * 1.2;

  // 2. Natural Eyelid Blinking (smooth 5-frame blink cycle)
  const blinkCycle = frame % 80;
  const blinkProgress = interpolate(blinkCycle, [73, 76, 79], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const curScaleY = 1 - blinkProgress * 0.92;

  // 3. Smooth Eye Gaze Movements (Looking at sticker, camera, socks)
  let curGazeX = 0;
  let curGazeY = 0;
  if (frame < 72) {
    // Glancing up-left at comment sticker
    curGazeX = interpolate(frame, [0, 15, 58, 72], [0, -5, -5, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    curGazeY = interpolate(frame, [0, 15, 58, 72], [0, -4, -4, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
  } else if (frame >= 774 && frame < 872) {
    // Glancing down at tube socks
    curGazeY = interpolate(frame, [774, 790, 855, 872], [0, 5, 5, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    curGazeX = interpolate(frame, [774, 790, 855, 872], [0, 3, 3, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
  }

  // 4. Smooth Head Motion (Continuous Bezier & Spring tracking)
  // 4. Dynamic Head Rotation & Translation (Organic secondary motion & action reactions)
  let headRot = Math.sin(frame * 0.04) * 0.8;
  let headTransX = 0;
  let headTransY = Math.sin(frame * 0.08) * 1.5;

  if (action === 'sniff_armpit') {
    // Smooth cartoon tilt into exposed left armpit
    headRot += 15;
    headTransX += -10;
    headTransY += 8;
  } else if (action === 'pinch_nose') {
    // Violent comedy disgust recoil! Head jerks back and right away from fumes
    headRot += -10;
    headTransX += 10;
    headTransY += -12;
  } else if (action === 'reach_cabinet') {
    // Bending down and peering intently into dark under-sink cabinet
    headRot += 16;
    headTransX += 16;
    headTransY += 22;
  } else if (action === 'hold_relic') {
    // Proud discovery! Standing tall, holding ancient relic up to light
    headRot += -4;
    headTransX += 0;
    headTransY += -6;
  } else if (action === 'point_sticker' || (frame >= 0 && frame < 72 && !action)) {
    // Looking up-left at comment sticker
    const p = interpolate(frame, [0, 14, 60, 72], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.back(1.1)),
    });
    headRot += -5 * p;
    headTransX += -8 * p;
    headTransY += -6 * p;
  } else if (action === 'wave' || (frame >= 72 && frame < 124 && !action)) {
    // Friendly waving head tilt
    headRot += Math.sin((frame - 72) * 0.15) * 2.5;
  } else if (frame >= 170 && frame < 222 && !action) {
    // Sniff armpit: smooth tilt into armpit, then comedy recoil!
    if (frame < 205) {
      const p = interpolate(frame, [170, 185], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      });
      headRot += 12 * p;
      headTransX += 14 * p;
      headTransY += 10 * p;
    } else {
      const recoil = spring({
        frame: frame - 205,
        fps: 30,
        config: { damping: 9, mass: 0.5, stiffness: 180 },
      });
      headRot += interpolate(recoil, [0, 1], [12, -8]);
      headTransX += interpolate(recoil, [0, 1], [14, -6]);
      headTransY += interpolate(recoil, [0, 1], [10, -12]);
    }
  } else if (frame >= 222 && frame < 338 && !action) {
    const p = interpolate(frame, [222, 235, 325, 338], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
    headRot += -5 * p;
    headTransX += -6 * p;
    headTransY += -12 * p;
  } else if (frame >= 338 && frame < 427 && !action) {
    const shiverBurst = Math.sin((frame - 338) * 0.8) > 0.15 ? Math.sin(frame * 1.6) * 2.5 : 0;
    headTransX += shiverBurst;
    headTransY += Math.abs(shiverBurst) * 0.5;
  } else if (frame >= 427 && frame < 480 && !action) {
    const p = interpolate(frame, [427, 440, 468, 480], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    headRot += -4 * p;
    headTransX += -8 * p;
    headTransY += 4 * p;
  } else if (frame >= 480 && frame < 540 && !action) {
    const swatCycle = (frame - 480) % 30;
    const swatTurn = interpolate(swatCycle, [0, 8, 14, 25, 30], [0, 6, -4, 2, 0], {
      easing: Easing.inOut(Easing.quad),
    });
    headRot += swatTurn;
  } else if (frame >= 774 && frame < 872 && !action) {
    const p = interpolate(frame, [774, 790, 855, 872], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    headRot += 8 * p;
    headTransY += 12 * p;
  } else if (frame >= 1650 && frame < 2005 && !action) {
    const shockSpring = spring({
      frame: frame - 1650,
      fps: 30,
      config: { damping: 10, mass: 0.6, stiffness: 140 },
    });
    headTransY += interpolate(shockSpring, [0, 1], [0, -10]);
  }

  // 5. Dynamic Unibrow Easing & Shock Spring
  let unibrowY = 0;
  let unibrowRot = 0;
  if (expression === 'shocked' || (frame >= 1650 && frame < 2005)) {
    const shockProgress = frame >= 1650 && frame < 2005
      ? spring({ frame: frame - 1650, fps: 30, config: { damping: 10, mass: 0.5, stiffness: 140 } })
      : 1;
    unibrowY = -12 * shockProgress;
  } else if (expression === 'awkward') {
    unibrowRot = -2.5;
    unibrowY = -3;
  } else if (expression === 'scared' || expression === 'cringe') {
    unibrowY = -4 + Math.sin(frame * 0.4) * 1.5;
  }

  // 6. Smooth Arm Transition Progress (0 = resting at side, 1 = full action pose)
  const isExplicitAction = action !== undefined && action !== null;
  const applyDeoWeight = action === 'apply_deodorant' || showDeodorant ? 1 : 0;
  const isSniffingAction = action === 'sniff_armpit';
  const isPinchingNose = action === 'pinch_nose';
  const isPointingSticker = action === 'point_sticker';
  const isTouchingCurtain = action === 'touch_curtain';
  const isSwatting = action === 'swat_flies';
  const isPointingSocks = action === 'point_socks';
  const isPullingShirt = action === 'pull_shirt' ? true : (!isExplicitAction && frame >= 540 && frame < 647);

  const pointStickerWeight = isPointingSticker
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [0, 14, 60, 72], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.2)),
      })
    : 0;

  const pinchNoseWeight = isPinchingNose
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [222, 235, 325, 338], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.2)),
      })
    : 0;

  const touchCurtainWeight = isTouchingCurtain
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [427, 440, 468, 480], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  const waveWeight = (action === 'wave' || (!isExplicitAction && isWaving))
    ? interpolate(frame, [72, 82, 114, 124], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.3)),
      })
    : 0;

  const sniffWeight = isSniffingAction
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [170, 185, 210, 222], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      })
    : 0;

  const swatWeight = isSwatting
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [480, 490, 530, 540], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.quad),
      })
    : 0;

  const pointSocksWeight = isPointingSocks
    ? 1
    : !isExplicitAction
    ? interpolate(frame, [774, 788, 856, 872], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.2)),
      })
    : 0;

  // Swat fly comedic cycle (two distinct, punchy swat strokes)
  let swatAngle = 0;
  if (frame >= 480 && frame < 540) {
    const cycle = (frame - 480) % 30;
    swatAngle = interpolate(cycle, [0, 6, 11, 20, 30], [0, 25, -45, -10, 0], {
      easing: Easing.inOut(Easing.quad),
    });
  }

  // Waving pendulum oscillation with natural secondary delay
  const waveOsc = Math.sin((frame - 72) * 0.2) * 12;

  // Shivering knees (organic cold tremolo, 4Hz)
  const isShivering = frame >= 338 && frame < 427;
  const shiverIntensity = isShivering
    ? interpolate(frame, [338, 350, 415, 427], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;
  const shiverX = isShivering ? Math.sin((frame - 338) * 0.9) * Math.sin((frame - 338) * 0.25) * 5 * shiverIntensity : 0;

  // Stiff T-shirt pull strain & smooth pop-off
  const shirtPullY = isPullingShirt
    ? interpolate(frame, [540, 560, 585, 615, 640, 647], [0, -18, -12, -35, -55, -70], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.quad),
      })
    : 0;

  // Steady Iconic Mouth & Syllable Talking
  const mouthOpen = isTalking ? Math.max(0, Math.sin(frame * 0.2)) * 3 : 0;
  const jawDrop = 0;

  // Fly Count & Stink Opacity
  const flyCount = (glowUpPercent >= 3 || outfit === 'towel') ? 1 : 3;
  const stinkOpacity = (glowUpPercent >= 3 || outfit === 'towel') ? 0.35 : 0.7;

  // Flies Organic Lissajous Flight
  const fly1X = 405 + Math.sin(frame * 0.25) * 16 + Math.cos(frame * 0.11) * 8;
  const fly1Y = 210 + Math.cos(frame * 0.3) * 14;
  const fly1Wing = Math.sin(frame * 1.8) * 18;

  const fly2X = 495 + Math.sin(frame * 0.28 + 1) * 20;
  const fly2Y = 430 + Math.cos(frame * 0.22 + 2) * 16;
  const fly2Wing = Math.sin(frame * 1.8 + 1) * 18;

  const fly3X = 165 + Math.cos(frame * 0.26 + 3) * 18;
  const fly3Y = 550 + Math.sin(frame * 0.2 + 1) * 15;
  const fly3Wing = Math.sin(frame * 1.8 + 2) * 18;

  // Stink Aura Floating Drift
  const stinkFloat1 = Math.sin(frame * 0.07) * 5;
  const stinkFloat2 = Math.cos(frame * 0.08 + 1) * 6;
  const stinkFloat3 = Math.sin(frame * 0.09 + 2) * 5;

  // Cohesive warm cartoon color palette matching reference frame_001.png
  const skin = '#F5CCA6';
  const skinShadow = '#DEAA7E';
  const skinDeepShadow = '#C58F63';
  const hair = '#3E2A1B';
  const shirt = '#AEA696';
  const shirtShadow = '#918979';
  const shorts = '#837764';
  const sock = '#E4DFD6';
  const shoe = '#634E3B';
  const shoeSole = '#322318';
  const isShirtless = outfit === 'towel' || outfit === 'shirtless' || showTowel;

  let armGlobals: any = null;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 640 920"
        width={width}
        height={height}
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Polished Gold Tooth Shine Gradient */}
          <linearGradient id="goldToothShine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="40%" stopColor="#F59E0B" />
            <stop offset="80%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>

          {/* Natural soft belly lighting */}
          <linearGradient id="softBellyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE1CA" />
            <stop offset="50%" stopColor="#F5CCA6" />
            <stop offset="100%" stopColor="#E0AA7C" />
          </linearGradient>

          {/* Stink Puff Gradient */}
          <radialGradient id="stinkAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#84CC16" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#65A30D" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4D7C0F" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* SOLID CONTACT SHADOWS & AMBIENT FLOOR SHADOW (Puts Dale 100% on the ground, zero floating) */}
        {/* Broad soft ambient room floor shadow */}
        <ellipse cx="320" cy="855" rx="175" ry="16" fill="#000000" opacity="0.40" />
        {/* Direct dark contact shadows touching under each flat Croc sole */}
        <ellipse cx="236" cy="853" rx="58" ry="7" fill="#120D08" opacity="0.85" />
        <ellipse cx="404" cy="853" rx="58" ry="7" fill="#120D08" opacity="0.85" />

        {/* 1. TOXIC STINK AURA (Layered Behind Character, gently floating) */}
        {showStink && (
          <g id="stink-aura" opacity="0.85">
            {/* Left side puffs */}
            <circle cx={150 + stinkFloat1} cy={430 + stinkFloat2} r="48" fill="url(#stinkAura)" />
            <circle cx={190 + stinkFloat2} cy={400 - stinkFloat1} r="56" fill="url(#stinkAura)" />
            <circle cx={135 - stinkFloat3} cy={370 + stinkFloat1} r="38" fill="url(#stinkAura)" />
            <circle cx={160 + stinkFloat1} cy={490 + stinkFloat3} r="44" fill="url(#stinkAura)" />

            {/* Right side puffs */}
            <circle cx={490 - stinkFloat2} cy={430 + stinkFloat1} r="48" fill="url(#stinkAura)" />
            <circle cx={450 + stinkFloat3} cy={400 + stinkFloat2} r="56" fill="url(#stinkAura)" />
            <circle cx={505 + stinkFloat1} cy={370 - stinkFloat3} r="38" fill="url(#stinkAura)" />
            <circle cx={480 - stinkFloat1} cy={490 - stinkFloat2} r="44" fill="url(#stinkAura)" />

            {/* Head halo clouds */}
            <circle cx={320 + stinkFloat1} cy={190 + stinkFloat2} r="52" fill="url(#stinkAura)" />
            <circle cx={270 - stinkFloat2} cy={175 - stinkFloat1} r="40" fill="url(#stinkAura)" />
            <circle cx={370 + stinkFloat3} cy={175 + stinkFloat1} r="40" fill="url(#stinkAura)" />
          </g>
        )}

        {/* 2. AUTHENTIC PROPORTIONED LEGS & SOCKS & CROCS (Matching reference frame_001.png) */}
        <g id="legs-group">
          {/* Left Leg: sturdy rectangular cartoon pillar (centered under left shorts opening at x: 236) */}
          <path
            d="M 205,650
               C 202,680 204,715 208,745
               L 264,745
               C 268,715 270,680 267,650
               Z"
            fill={skin}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Left Knee double horizontal crease lines (matching reference frame_001.png) */}
          <path d="M 218,695 Q 236,700 254,695" stroke="#B88258" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 220,705 Q 236,710 252,705" stroke="#B88258" strokeWidth="3.2" strokeLinecap="round" fill="none" />

          {/* Right Leg: sturdy rectangular cartoon pillar (centered under right shorts opening at x: 404) */}
          <path
            d="M 373,650
               C 370,680 372,715 376,745
               L 432,745
               C 436,715 438,680 435,650
               Z"
            fill={skin}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Right Knee double horizontal crease lines (matching reference frame_001.png) */}
          <path d="M 386,695 Q 404,700 422,695" stroke="#B88258" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 388,705 Q 404,710 420,705" stroke="#B88258" strokeWidth="3.2" strokeLinecap="round" fill="none" />

          {/* Leg hair carets (authentic caret ^ marks) */}
          <g stroke="#543A26" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Left shin hairs */}
            <path d="M 220,680 L 223,674 L 226,680" />
            <path d="M 246,682 L 249,676 L 252,682" />
            <path d="M 222,725 L 225,719 L 228,725" />
            <path d="M 242,728 L 245,722 L 248,728" />

            {/* Right shin hairs */}
            <path d="M 388,680 L 391,674 L 394,680" />
            <path d="M 414,682 L 417,676 L 420,682" />
            <path d="M 390,725 L 393,719 L 396,725" />
            <path d="M 410,728 L 413,722 L 416,728" />
          </g>

          {/* Tube Socks: white/cream rectangles with horizontal stripes and dirt smudges */}
          <g id="socks">
            {/* Left Sock */}
            <path
              d="M 207,742
                 L 209,812
                 L 263,812
                 L 265,742
                 Z"
              fill={sock}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Athletic stripes */}
            <line x1="208" y1="755" x2="264" y2="755" stroke="#9A9284" strokeWidth="4" />
            <line x1="209" y1="763" x2="263" y2="763" stroke="#DC2626" strokeWidth="2.5" />
            {/* Dirt/grime smudge */}
            <ellipse cx="236" cy="782" rx="15" ry="9" fill="#8A6E50" opacity="0.85" />
            <circle cx="225" cy="794" r="4.5" fill="#755B3F" opacity="0.75" />

            {/* Right Sock */}
            <path
              d="M 375,742
                 L 377,812
                 L 431,812
                 L 433,742
                 Z"
              fill={sock}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Athletic stripes */}
            <line x1="376" y1="755" x2="432" y2="755" stroke="#9A9284" strokeWidth="4" />
            <line x1="377" y1="763" x2="431" y2="763" stroke="#DC2626" strokeWidth="2.5" />
            {/* Dirt/grime smudge */}
            <ellipse cx="404" cy="782" rx="15" ry="9" fill="#8A6E50" opacity="0.85" />
            <circle cx="415" cy="794" r="4.5" fill="#755B3F" opacity="0.75" />
          </g>

          {/* AUTHENTIC FLAT-PLANTED CROCS (Solid ground contact, flat soles, ventilation holes, pivot rivets) */}
          <g id="crocs-group">
            {/* --- LEFT CROC (Planted flat on y: 852) --- */}
            <g id="left-croc">
              {/* Main Clog Body */}
              <path
                d="M 184,834
                   C 183,812 202,804 236,804
                   C 264,804 286,812 290,828
                   C 292,838 290,848 286,852
                   L 188,852
                   C 184,848 184,840 184,834
                   Z"
                fill="#5E5343"
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Flat dark rubber outsole with grip treads */}
              <rect x="186" y="844" width="102" height="8" rx="2" fill="#201710" stroke="#150E09" strokeWidth="1.5" />
              <line x1="206" y1="845" x2="206" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="226" y1="845" x2="226" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="246" y1="845" x2="246" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="266" y1="845" x2="266" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />

              {/* Pivoting Heel Strap around back of ankle */}
              <path
                d="M 186,820
                   C 188,832 196,838 214,838
                   L 238,827"
                stroke="#3D3628"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Circular strap rivet button */}
              <circle cx="238" cy="825" r="5.5" fill="#2E2419" stroke="#1A130C" strokeWidth="1.5" />
              <circle cx="238" cy="825" r="2" fill="#E2E8F0" />

              {/* Iconic circular ventilation holes across toe vamp */}
              <ellipse cx="258" cy="822" rx="4" ry="3" fill="#261E16" />
              <ellipse cx="272" cy="825" rx="4.5" ry="3.2" fill="#261E16" />
              <ellipse cx="252" cy="831" rx="4" ry="2.8" fill="#261E16" />
              <ellipse cx="266" cy="834" rx="4.5" ry="3" fill="#261E16" />
              <ellipse cx="280" cy="836" rx="4" ry="2.8" fill="#261E16" />

              {/* Mud / festival wear smudges */}
              <ellipse cx="274" cy="841" rx="7" ry="4" fill="#3D2B1D" opacity={stinkOpacity} />
              <circle cx="218" cy="830" r="3.5" fill="#3D2B1D" opacity="0.75" />
            </g>

            {/* --- RIGHT CROC (Planted flat on y: 852) --- */}
            <g id="right-croc">
              {/* Main Clog Body */}
              <path
                d="M 456,834
                   C 457,812 438,804 404,804
                   C 376,804 354,812 350,828
                   C 348,838 350,848 354,852
                   L 452,852
                   C 456,848 456,840 456,834
                   Z"
                fill="#5E5343"
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Flat dark rubber outsole with grip treads */}
              <rect x="352" y="844" width="102" height="8" rx="2" fill="#201710" stroke="#150E09" strokeWidth="1.5" />
              <line x1="374" y1="845" x2="374" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="394" y1="845" x2="394" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="414" y1="845" x2="414" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="434" y1="845" x2="434" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />

              {/* Pivoting Heel Strap around back of ankle */}
              <path
                d="M 454,820
                   C 452,832 444,838 426,838
                   L 402,827"
                stroke="#3D3628"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Circular strap rivet button */}
              <circle cx="402" cy="825" r="5.5" fill="#2E2419" stroke="#1A130C" strokeWidth="1.5" />
              <circle cx="402" cy="825" r="2" fill="#E2E8F0" />

              {/* Iconic circular ventilation holes across toe vamp */}
              <ellipse cx="382" cy="822" rx="4" ry="3" fill="#261E16" />
              <ellipse cx="368" cy="825" rx="4.5" ry="3.2" fill="#261E16" />
              <ellipse cx="388" cy="831" rx="4" ry="2.8" fill="#261E16" />
              <ellipse cx="374" cy="834" rx="4.5" ry="3.2" fill="#261E16" />
              <ellipse cx="360" cy="836" rx="4" ry="2.8" fill="#261E16" />

              {/* Mud / festival wear smudges */}
              <ellipse cx="366" cy="841" rx="7" ry="4" fill="#3D2B1D" opacity={stinkOpacity} />
              <circle cx="422" cy="830" r="3.5" fill="#3D2B1D" opacity="0.75" />
            </g>
          </g>
        </g>

        {/* 3. SHORTS OR TOWEL WRAP */}
        {(outfit === 'towel' || showTowel) ? (
          <g id="towel-wrap">
            {/* White Terrycloth Hotel Towel */}
            <path
              d="M 180,550
                 C 230,535 410,535 460,550
                 C 475,630 470,690 455,705
                 C 410,720 230,720 185,705
                 C 170,690 165,630 180,550
                 Z"
              fill="#FFFFFF"
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Overlapping towel tuck flap */}
            <path
              d="M 305,540 L 355,540 L 345,712 L 295,712 Z"
              fill="#F1F5F9"
              stroke="#221C16"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Soft blue towel crease shadows */}
            <path d="M 195,595 Q 250,610 300,595" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 350,605 Q 405,618 450,600" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 205,650 Q 255,665 300,650" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 350,660 Q 405,670 445,655" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Woven towel hem border */}
            <path d="M 188,690 Q 320,705 452,690" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        ) : (
        <g id="shorts-group">
          {/* Main curved shorts body */}
          <path
            d="M 186,564
               C 230,588 410,588 454,564
               C 466,600 464,635 458,665
               C 426,666 384,666 364,665
               C 346,620 294,620 276,665
               C 256,666 214,666 182,665
               C 176,635 174,600 186,564
               Z"
            fill={shorts}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Cargo pocket seams (rounded soft corners) */}
          <path d="M 198,595 C 216,595 234,595 236,595 L 236,645 L 198,645 Z" stroke="#685B4A" strokeWidth="3" fill="none" />
          <path d="M 404,595 C 422,595 440,595 442,595 L 442,645 L 404,645 Z" stroke="#685B4A" strokeWidth="3" fill="none" />

          {/* Stains on shorts */}
          <circle cx="224" cy="625" r="16" fill="#45382B" opacity="0.75" />
          <circle cx="365" cy="635" r="12" fill="#DC2626" opacity="0.75" />
          <ellipse cx="405" cy="645" rx="16" ry="10" fill="#65A30D" opacity="0.75" />
        </g>
        )}

        {/* 4. ICONIC LATERAL MUFFIN-TOP BELLY (Exact 1:1 match to reference frame_001.png / frame_002.png) */}
        <g id="belly-group" transform={`translate(0, ${bellyBreathe})`}>
          {/* Fleshy shadow cast by drooping belly onto cargo shorts */}
          <path
            d="M 195,595
               C 245,622 395,622 445,595
               L 440,606
               C 390,634 250,634 200,606
               Z"
            fill="#5E5343"
            opacity="0.6"
          />

          {/* Horizontal pill/loaf belly that bulges WIDER than the t-shirt laterally */}
          <path
            d="M 215,482
               C 168,502 165,562 195,592
               C 225,616 270,620 320,620
               C 370,620 415,616 445,592
               C 475,562 472,502 425,482
               Z"
            fill="url(#softBellyGradient)"
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Soft horizontal belly roll fold line */}
          <path
            d="M 215,584
               C 255,604 385,604 425,584"
            stroke={skinDeepShadow}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />

          {/* Navel (belly button): authentic smile crease with depth */}
          <path d="M 312,564 Q 320,572 328,564" stroke="#8A5835" strokeWidth="4.2" strokeLinecap="round" fill="none" />

          {/* Authentic upward caret ^ belly hair rows (matching reference frame_002.png) */}
          <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Row 1 */}
            <path d="M 300,518 L 304,510 L 308,518" />
            <path d="M 332,518 L 336,510 L 340,518" />

            {/* Row 2 */}
            <path d="M 268,538 L 272,530 L 276,538" />
            <path d="M 318,536 L 322,528 L 326,536" />
            <path d="M 364,538 L 368,530 L 372,538" />

            {/* Row 3 */}
            <path d="M 240,558 L 244,550 L 248,558" />
            <path d="M 288,556 L 292,548 L 296,556" />
            <path d="M 344,556 L 348,548 L 352,556" />
            <path d="M 392,558 L 396,550 L 400,558" />

            {/* Row 4 (flanking navel) */}
            <path d="M 266,578 L 270,570 L 274,578" />
            <path d="M 366,578 L 370,570 L 374,578" />
          </g>
        </g>

        {/* 5. OVERSIZED T-SHIRT OR BARE TORSO */}
        {(outfit === 'towel' || outfit === 'shirtless' || showTowel) ? (
          <g id="bare-torso" transform={`scale(${chestBreatheScaleX}, ${chestBreatheScaleY}) translateY(${shoulderLiftY}px)`} style={{ transformOrigin: '320px 480px' }}>
            {/* Bare Torso Solid Skin Fill */}
            <path
              d="M 188,416
                 C 182,450 178,480 184,496
                 C 230,508 410,508 456,496
                 C 462,480 458,450 452,416
                 C 418,396 368,382 320,382
                 C 272,382 222,396 188,416
                 Z"
              fill={skin}
            />
            {/* Clavicle & Trapezius Top Contour Outline ONLY (No lateral black dividing lines into arms!) */}
            <path
              d="M 188,416 C 222,396 272,382 320,382 C 368,382 418,396 452,416"
              fill="none"
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Torso Bottom Hem Outline (over belly) */}
            <path
              d="M 184,496 C 230,508 410,508 456,496"
              fill="none"
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Collarbone contours */}
            <path d="M260 410 Q290 418 310 422" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.5" />
            <path d="M380 410 Q350 418 330 422" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.5" />
            {/* Nipples */}
            <ellipse cx="260" cy="452" rx="4" ry="2.5" fill="#B45309" opacity="0.65" />
            <ellipse cx="380" cy="452" rx="4" ry="2.5" fill="#B45309" opacity="0.65" />
            {/* Chest Hair Carets */}
            <g stroke="#543A26" strokeWidth="2.5" strokeLinecap="round" fill="none">
              <path d="M 314,435 L 317,428 L 320,435" />
              <path d="M 324,438 L 327,431 L 330,438" />
            </g>
          </g>
        ) : (
        <g id="shirt-group" transform={`translate(0, ${shirtPullY + shoulderLiftY}) scale(${chestBreatheScaleX}, ${chestBreatheScaleY})`} style={{ transformOrigin: '320px 480px' }}>
          {/* Main torso body */}
          <path
            d="M 188,416
               C 182,450 178,480 184,496
               C 230,508 410,508 456,496
               C 462,480 458,450 452,416
               C 418,396 368,382 320,382
               C 272,382 222,396 188,416
               Z"
            fill={shirt}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Shadow cast by shirt hem onto exposed belly */}
          <path
            d="M 185,496
               C 230,510 410,510 455,496"
            stroke="#2B2219"
            strokeWidth="5"
            opacity="0.35"
            fill="none"
            strokeLinecap="round"
          />

          {/* Ribbed crewneck collar */}
          <path d="M276 388 Q320 406 364 388" stroke="#221C16" strokeWidth="5.5" fill="none" />
          <path d="M278 393 Q320 410 362 393" stroke="#8E8575" strokeWidth="3" fill="none" />

          {/* Left sleeve (Soft curved drape over upper arm) */}
          <path
            d="M 188,416
               C 158,432 134,450 124,470
               C 140,484 170,486 188,482
               C 192,460 192,438 188,416
               Z"
            fill={shirt}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Right sleeve (adapts if waving or resting) */}
          {isWaving ? (
            <path
              d="M 452,416
                 C 480,424 508,428 522,414
                 C 506,448 482,472 458,476
                 C 454,456 452,436 452,416
                 Z"
              fill={shirt}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
          ) : expression === 'drinking' ? null : (
            <path
              d="M 452,416
                 C 482,432 506,450 516,470
                 C 500,484 470,486 452,482
                 C 448,460 448,438 452,416
                 Z"
              fill={shirt}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
          )}

          {/* Armpit sweat stains */}
          <ellipse cx="178" cy="466" rx="18" ry="22" fill={shirtShadow} opacity="0.85" />
          <ellipse cx={isWaving ? 468 : 462} cy={466} rx="18" ry="22" fill={shirtShadow} opacity="0.85" />

          {/* Moth-eaten holes in shirt showing belly skin underneath (reference frame_002.png) */}
          <ellipse cx="230" cy="462" rx="13" ry="9" fill={skin} stroke="#684D35" strokeWidth="2.5" />
          <ellipse cx="414" cy="472" rx="12" ry="8" fill={skin} stroke="#684D35" strokeWidth="2.5" />

          {/* White dandruff flakes on collar and shoulders */}
          <circle cx="218" cy="405" r="2.2" fill="#FFFFFF" opacity="0.9" />
          <circle cx="235" cy="410" r="1.8" fill="#FFFFFF" opacity="0.9" />
          <circle cx="270" cy="398" r="1.8" fill="#FFFFFF" opacity="0.9" />
          <circle cx="368" cy="398" r="1.8" fill="#FFFFFF" opacity="0.9" />
          <circle cx="405" cy="408" r="2.2" fill="#FFFFFF" opacity="0.9" />
          <circle cx="422" cy="412" r="1.8" fill="#FFFFFF" opacity="0.9" />

          {/* Food Stains & Mess */}
          {/* Large ketchup drip running down left chest */}
          <path d="M265 435 Q258 475 252 498 Q270 482 276 460 Z" fill="#DC2626" />
          <circle cx="252" cy="504" r="5.5" fill="#DC2626" />

          {/* Mustard spot with grease halo */}
          <ellipse cx="320" cy="480" rx="22" ry="14" fill="#D97706" opacity="0.35" />
          <ellipse cx="320" cy="480" rx="16" ry="10" fill="#F59E0B" />
          <circle cx="360" cy="492" r="5" fill="#F59E0B" />

          {/* Dark greasy blotches */}
          <circle cx="375" cy="458" r="22" fill="#4B4134" opacity="0.75" />
          <circle cx="230" cy="478" r="14" fill="#4B4134" opacity="0.6" />
          <circle cx="410" cy="495" r="16" fill="#4B4134" opacity="0.5" />

          {/* Food crumbs on shoulder */}
          <circle cx="215" cy="415" r="2.5" fill="#FDE047" />
          <circle cx="226" cy="422" r="2" fill="#DC2626" />
          <circle cx="425" cy="415" r="2.5" fill="#FDE047" />
        </g>
        )}

        {/* 6. ARTICULATED 3-JOINT CARTOON LIMBS (Shoulder -> Elbow -> Wrist) */}
        {(() => {
          const leftShoulderPivot = { x: 200, y: 410 };
          const rightShoulderPivot = { x: 440, y: 410 };

          // Default Idle Poses with natural respiratory breathing sway
          const idleBreatheLeft = Math.sin(frame * 0.06) * 1.5;
          const idleBreatheRight = Math.sin(frame * 0.06 + 0.2) * 1.5;

          type HandPose =
            | 'fist'
            | 'point'
            | 'hold_deodorant'
            | 'pinch'
            | 'open'
            | 'scratch'
            | 'reach'
            | 'hold_tweezers'
            | 'touch_brow'
            | 'hold_brush'
            | 'thumbs_up';

          // Rest naturally at sides: Left tilted slightly +8 deg (left), Right tilted slightly -8 deg (right)
          let leftShoulderAngle = 8 + idleBreatheLeft;
          let leftElbowAngle = -6;
          let leftWristAngle = 0;
          let leftHandPose: HandPose = 'fist';
          let leftChalk = false;
          let leftFrost = false;
          let showLeftArmpit = false;

          let rightShoulderAngle = -8 - idleBreatheRight;
          let rightElbowAngle = 6;
          let rightWristAngle = 0;
          let rightHandPose: HandPose = 'fist';
          let rightChalk = false;
          let rightFrost = false;
          let showRightArmpit = false;

          let isRightArmForeground = false;
          let isLeftArmForeground = false;

          if (action === 'reach_cabinet') {
            // SCENE 3A: REACHING DOWN INTO UNDER-SINK CABINET
            // Left arm braced on hip/thigh for balance
            leftShoulderAngle = 24;
            leftElbowAngle = 45;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm reaching down-right deeply onto the relic shelf
            rightShoulderAngle = -38;
            rightElbowAngle = 20;
            rightWristAngle = 12;
            rightHandPose = 'reach';
            isRightArmForeground = true;
          } else if (action === 'hold_relic') {
            // SCENE 3A/3B: TRIUMPHANTLY HOLDING UP ANCIENT OLD SPICE STICK
            leftShoulderAngle = 10;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm bent upward in front of chest holding relic stick up to face
            rightShoulderAngle = -25;
            rightElbowAngle = 145;
            rightWristAngle = 10;
            rightHandPose = 'hold_deodorant';
            rightChalk = true;
            rightFrost = true;
            isRightArmForeground = true;
          } else if (action === 'touch_brow') {
            // SCENE 2: TUGGING UNIBROW BRIDGE (Lateral reach from right side - face stays completely visible!)
            leftShoulderAngle = 8;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm reaches from lateral side (elbow at 479, 303; wrist at 379, 276 touching eyebrow from side)
            rightShoulderAngle = -160;
            rightElbowAngle = -95;
            rightWristAngle = 0;
            rightHandPose = 'touch_brow';
            isRightArmForeground = true;
          } else if (action === 'reach_drawer') {
            // SCENE 3A: REACHING DEEP INTO VANITY DRAWER
            leftShoulderAngle = 10;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm extended forward-right directly toward open drawer relics
            rightShoulderAngle = -68;
            rightElbowAngle = 20;
            rightWristAngle = 10;
            rightHandPose = 'reach';
            isRightArmForeground = true;
          } else if (action === 'hold_tweezers') {
            // SCENE 3B: INSPECTING RUSTY CLINTON-ERA TWEEZERS AT MID-CHEST
            leftShoulderAngle = 8;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm holding tweezers upright at mid-chest level (hand at 345, 450 - mouth & face unblocked!)
            rightShoulderAngle = 10;
            rightElbowAngle = 124;
            rightWristAngle = 0;
            rightHandPose = 'hold_tweezers';
            isRightArmForeground = true;
          } else if (action === 'pluck_yank') {
            // SCENE 4: THE TRAUMATIC YANK! (Lateral grip on brow hair, snapping outward on yank)
            leftShoulderAngle = 18;
            leftElbowAngle = -8;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Clamped onto eyebrow hair from lateral side, violently snapping outward
            const yankOffset = Math.sin(frame * 0.4) * 8;
            rightShoulderAngle = -160 + yankOffset;
            rightElbowAngle = -95 + yankOffset;
            rightWristAngle = 0;
            rightHandPose = 'hold_tweezers';
            isRightArmForeground = true;
          } else if (action === 'touch_two_brows') {
            // SCENE 5: CONFIDENT REVELATION (Hands planted proudly on hips, chest open, face 100% visible)
            leftShoulderAngle = 32;
            leftElbowAngle = 65;
            leftWristAngle = 5;
            leftHandPose = 'fist';
            isLeftArmForeground = true;

            rightShoulderAngle = -20;
            rightElbowAngle = 110;
            rightWristAngle = 0;
            rightHandPose = 'thumbs_up';
            isRightArmForeground = true;
          } else if (action === 'pull_lip') {
            // DAY 26 BEAT 2: PULL LOWER LIP DOWN TO INSPECT TARTAR
            // Left arm resting relaxed at side
            leftShoulderAngle = 12;
            leftElbowAngle = -4;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm reaching up to jawline (fingers just below lower lip at y=410, face completely unblocked!)
            rightShoulderAngle = -12;
            rightElbowAngle = 112;
            rightWristAngle = -5;
            rightHandPose = 'point';
            isRightArmForeground = true;
          } else if (action === 'squeeze_paste') {
            // DAY 26 BEAT 3: CHOKING THE 2017 TOOTHPASTE TUBE LIKE A PYTHON
            // Symmetrical two-handed grip physically clamping and squeezing tube at mid-chest
            const strain = Math.sin(frame * 0.35);
            const squeezeSway = Math.max(0, strain) * 3;
            leftShoulderAngle = 30 - squeezeSway;
            leftElbowAngle = -120 - squeezeSway * 1.5;
            leftWristAngle = 5;
            leftHandPose = 'fist';
            isLeftArmForeground = true;

            rightShoulderAngle = -24 + squeezeSway;
            rightElbowAngle = 125 + squeezeSway * 1.5;
            rightWristAngle = -5;
            rightHandPose = 'fist';
            isRightArmForeground = true;
          } else if (action === 'brush_teeth') {
            // DAY 26 BEAT 4: SONIC VIOLENCE SCRUB (Vibrating toothbrush bristles placed directly in mouth!)
            // Left arm resting naturally at left side
            leftShoulderAngle = 10;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm sweeping up from cheek, holding vibrating brush head right at mouth (317, 371) with fast dual harmonic!
            const vibe = Math.sin(frame * 1.6) * 5 + Math.cos(frame * 2.8) * 2.2;
            rightShoulderAngle = 10 + vibe * 0.25;
            rightElbowAngle = 140 + vibe;
            rightWristAngle = -10 + vibe * 0.4;
            rightHandPose = 'hold_brush';
            isRightArmForeground = true;
          } else if (action === 'rinse_spit') {
            // DAY 26 BEAT 5A: RINSING & SPITTING BLUE FOAM INTO SINK
            // Both arms resting on sink basin edge
            leftShoulderAngle = 28;
            leftElbowAngle = 35;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            rightShoulderAngle = -28;
            rightElbowAngle = 35;
            rightWristAngle = 0;
            rightHandPose = 'fist';
          } else if (action === 'smile_reveal' || action === 'thumbs_up') {
            // DAY 26 BEAT 5B: GLEAMING SPARKLING SMILE REVELATION (+14% GLOW-UP)
            // Left arm resting naturally at side
            leftShoulderAngle = 12;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';
            isLeftArmForeground = false;

            // Right arm raised proudly in lateral heroic thumbs-up at right side of chest (open torso!)
            rightShoulderAngle = -15;
            rightElbowAngle = -140;
            rightWristAngle = 0;
            rightHandPose = 'thumbs_up';
            isRightArmForeground = true;
          } else if (action === 'pinch_nose' || pinchNoseWeight > 0.01) {
            // SCENE 2: PINCH NOSE (Disgust Recoil!)
            // Left arm drops down in revulsion
            leftShoulderAngle = 14;
            leftElbowAngle = -6;
            leftWristAngle = 0;
            leftHandPose = 'fist';

            // Right arm sweeps up across chest in tight V-bend directly to nostrils at (320, 345)
            rightShoulderAngle = 69;
            rightElbowAngle = 106;
            rightWristAngle = -10;
            rightHandPose = 'pinch';
            isRightArmForeground = true; // FOREGROUND: IN FRONT OF FACE & NECK!
          } else if (action === 'sniff_armpit' || sniffWeight > 0.01) {
            // SCENE 2: SNIFF ARMPIT (Screen-Left arm raised high, hand behind head, exposing armpit)
            showLeftArmpit = true;
            leftShoulderAngle = 145;
            leftElbowAngle = 95;
            leftWristAngle = 15;
            leftHandPose = 'fist';

            // Right arm resting at side
            rightShoulderAngle = -8;
            rightElbowAngle = 6;
            rightWristAngle = 0;
            rightHandPose = 'fist';
          } else if (applyDeoWeight > 0.01) {
            // SCENE 4: APPLY DEODORANT (The Climax)
            // Left Arm: Raised high up-left (+145 deg), forearm bending over head (+95 deg)
            showLeftArmpit = true;
            leftShoulderAngle = interpolate(applyDeoWeight, [0, 1], [8, 145]);
            leftElbowAngle = interpolate(applyDeoWeight, [0, 1], [-6, 95]);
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
            isRightArmForeground = true;
          } else if (pointStickerWeight > 0.01) {
            // SCENE 1: POINT AT COMMENT STICKER
            leftShoulderAngle = interpolate(pointStickerWeight, [0, 1], [8, 158]);
            leftElbowAngle = interpolate(pointStickerWeight, [0, 1], [-6, -5]);
            leftWristAngle = interpolate(pointStickerWeight, [0, 1], [0, 0]);
            if (pointStickerWeight > 0.4) leftHandPose = 'point';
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

          // Save to module/scope for foreground render after head
          armGlobals = {
            leftShoulderPivot,
            leftShoulderAngle,
            leftElbowAngle,
            leftWristAngle,
            leftHandPose,
            leftChalk,
            leftFrost,
            rightShoulderPivot,
            rightShoulderAngle,
            rightElbowAngle,
            rightWristAngle,
            rightHandPose,
            rightChalk,
            rightFrost,
            isRightArmForeground,
            isLeftArmForeground,
          };

          return (
            <g id="arms-group" transform={`scale(${chestBreatheScaleX}, ${chestBreatheScaleY}) translateY(${shoulderLiftY}px)`} style={{ transformOrigin: '320px 480px' }}>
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
                  {applyDeoWeight > 0.1 && (
                    <>
                      <path d="M 176,430 Q 200,446 226,436" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
                      <path d="M 182,442 Q 204,455 228,445" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
                    </>
                  )}
                </g>
              )}

              {/* Background Left 3-Joint Articulated Arm */}
              {!isLeftArmForeground && (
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
              )}

              {/* Background Right 3-Joint Articulated Arm */}
              {!isRightArmForeground && (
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
              )}
            </g>
          );
        })()}

{/* 7. SHORT WIDE NECK & DOUBLE CHIN */}
        <g id="neck-group" transform={`translate(${headTransX * 0.3}, ${headTransY * 0.3 + shoulderLiftY * 0.4})`}>
          {/* Thick sloped neck connecting head smoothly into torso */}
          <path
            d="M 270,360
               C 266,390 250,405 235,412
               C 275,425 365,425 405,412
               C 390,405 374,390 370,360
               Z"
            fill={skinShadow}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Double chin crease folds */}
          <path d="M266 384 Q320 408 374 384" stroke="#9A623E" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M276 398 Q320 420 364 398" stroke="#9A623E" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>

        {/* 8. ICONIC HEAD & EXPRESSIVE FACE (Smiling Goofy 'HI!' Expression) */}
        <g
          id="head-group"
          transform={`rotate(${headRot} 320 340) translate(${headTransX}, ${headTransY})`}
        >
          {/* Head Shape: soft chubby pear shape with round cheeks and gentle chin */}
          <path
            d="M 246,300
               C 216,348 240,402 320,402
               C 400,402 424,348 394,300
               C 406,230 370,190 320,190
               C 270,190 234,230 246,300
               Z"
            fill={skin}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Ears with yellow earring/earwax dot */}
          <ellipse cx="240" cy="316" rx="15" ry="22" fill={skin} stroke="#221C16" strokeWidth="5" />
          <circle cx="238" cy="328" r="3.5" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />

          <ellipse cx="400" cy="316" rx="15" ry="22" fill={skin} stroke="#221C16" strokeWidth="5" />
          <circle cx="402" cy="328" r="3.5" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />

          {/* Hair (Receding messy brown with cowlicks) or Shower Cap */}
          {!showShowerCap ? (
            <g id="hair">
              {/* Receding hairline shape */}
              <path
                d="M 240,300
                   C 230,225 275,188 320,188
                   C 365,188 410,225 400,300
                   C 392,266 374,242 355,246
                   C 336,250 326,228 312,232
                   C 296,236 285,250 268,246
                   C 252,242 242,266 240,300
                   Z"
                fill={hair}
                stroke="#221C16"
                strokeWidth="4.5"
              />
              {/* Stray antenna cowlicks on top */}
              <path d="M314 188 Q306 165 298 172" stroke={hair} strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <path d="M326 188 Q338 162 346 168" stroke={hair} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            /* Pink shower cap with white polka dots */
            <g id="shower-cap">
              <ellipse cx="320" cy="215" rx="84" ry="58" fill="#F472B6" stroke="#221C16" strokeWidth="5.5" />
              <path
                d="M238 250 Q255 264 272 250 Q289 264 306 250 Q323 264 340 250 Q357 264 374 250 Q391 264 402 250"
                stroke="#BE185D"
                strokeWidth="5.5"
                fill="none"
              />
              <circle cx="280" cy="205" r="5.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="320" cy="190" r="6.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="360" cy="205" r="5.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="300" cy="228" r="5.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="340" cy="228" r="5.5" fill="#FFFFFF" opacity="0.9" />
              {/* Bouncing water splash droplets from overhead stream */}
              {[0, 1, 2, 3].map((b) => (
                <circle
                  key={b}
                  cx={280 + b * 28 + Math.sin(frame * 0.8 + b) * 8}
                  cy={175 - ((frame * 6 + b * 15) % 25)}
                  r={3.5}
                  fill="#E0F2FE"
                  opacity={0.8}
                />
              ))}
            </g>
          )}

          {/* Eyebrow State Handling: unibrow, tugging, severing, or two_brows */}
          {eyebrowState === 'two_brows' ? (
            <g id="two-eyebrows" transform={`translate(0, ${unibrowY}) rotate(${unibrowRot} 320 270)`}>
              {/* Left Eyebrow */}
              <path
                d="M 258,275 Q 285,262 306,269 Q 285,258 258,275 Z"
                fill="#23170E"
                stroke="#120B06"
                strokeWidth="4"
              />
              {/* Right Eyebrow */}
              <path
                d="M 334,269 Q 355,262 382,275 Q 355,258 334,269 Z"
                fill="#23170E"
                stroke="#120B06"
                strokeWidth="4"
              />
              {/* Tiny Plucked Red Irritation Spot on Central Bridge */}
              <circle cx="320" cy="268" r="4.5" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.2" />
              <circle cx="320" cy="268" r="2" fill="#FCA5A5" />
            </g>
          ) : eyebrowState === 'tugging' ? (
            <g id="unibrow-tugging" transform={`translate(0, ${unibrowY}) rotate(${unibrowRot} 320 270)`}>
              {/* Unibrow stretched upward and rightward under finger tension */}
              <path
                d="M 258,275
                   Q 290,265 328,256
                   Q 350,265 382,275
                   Q 360,260 328,248
                   Q 280,260 258,275
                   Z"
                fill="#23170E"
                stroke="#120B06"
                strokeWidth="4"
              />
              {/* Tension lines */}
              <line x1="318" y1="258" x2="330" y2="252" stroke="#451A0A" strokeWidth="2" />
            </g>
          ) : eyebrowState === 'severing' ? (
            <g id="unibrow-severing" transform={`translate(0, ${unibrowY}) rotate(${unibrowRot} 320 270)`}>
              {/* Left half snapping left */}
              <path d="M 258,275 Q 285,263 310,265 L 308,260 Q 285,258 258,275 Z" fill="#23170E" stroke="#120B06" strokeWidth="4" />
              {/* Right half snapping right */}
              <path d="M 330,265 Q 355,263 382,275 Q 355,258 332,260 L 330,265 Z" fill="#23170E" stroke="#120B06" strokeWidth="4" />
              {/* Severing comic lightning spark & plucked hairs */}
              <path d="M 314,258 L 324,268 L 318,272 L 326,280" stroke="#FACC15" strokeWidth="3" fill="none" />
              <circle cx="320" cy="266" r="6" fill="#EF4444" opacity="0.85" />
            </g>
          ) : (
            /* Standard Full Unibrow */
            <g
              id="unibrow"
              transform={`translate(0, ${unibrowY}) rotate(${unibrowRot} 320 270)`}
            >
              <path
                d="M 258,275
                   Q 290,265 320,272
                   Q 350,265 382,275
                   Q 360,260 320,262
                   Q 280,260 258,275
                   Z"
                fill="#23170E"
                stroke="#120B06"
                strokeWidth="4"
              />
            </g>
          )}

          {/* Cheerful/Goofy Pink Blush on cheeks */}
          <ellipse cx="260" cy="336" rx="18" ry="10" fill="#F43F5E" opacity={expression === 'blush' ? 0.65 : 0.38} />
          <ellipse cx="380" cy="336" rx="18" ry="10" fill="#F43F5E" opacity={expression === 'blush' ? 0.65 : 0.38} />

          {/* Floating pink heart for blushing daydream */}
          {expression === 'blush' && (
            <g transform={`translate(${375 + Math.sin(frame * 0.1) * 4}, ${168 + Math.cos(frame * 0.1) * 3})`}>
              <path
                d="M 12,21.35 l -1.45,-1.32 C 5.4,15.36 2,12.28 2,8.5 C 2,5.42 4.42,3 7.5,3 c 1.74,0 3.41,0.81 4.5,2.09 C 13.09,3.81 14.76,3 16.5,3 C 19.58,3 22,5.42 22,8.5 c 0,3.78 -3.4,6.86 -8.55,11.54 L 12,21.35 z"
                fill="#F43F5E"
                stroke="#BE123C"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Nervous Cold Sweat Drop on temple for awkward roast moments */}
          {expression === 'awkward' && (
            <g id="awkward-sweat" transform={`translate(386, ${256 + Math.sin(frame * 0.15) * 2.5})`}>
              <path d="M 0,0 C -6,9 -6,15 0,20 C 6,15 6,9 0,0 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.8" />
              <circle cx="-1.5" cy="11" r="1.8" fill="#FFFFFF" opacity="0.85" />
            </g>
          )}

          {/* Tired Eye Bags (Purple crescents) */}
          <path d="M262 312 Q288 330 314 312" stroke="#9333EA" strokeWidth="4" opacity="0.5" fill="none" />
          <path d="M326 312 Q352 330 378 312" stroke="#9333EA" strokeWidth="4" opacity="0.5" fill="none" />

          {/* Sclera & Pupils with Blink & Live Gaze */}
          {(() => {
            const isDrinking = expression === 'drinking';
            const eyeGazeX = isDrinking ? -3 : curGazeX;
            const eyeGazeY = isDrinking ? 4.5 : curGazeY;
            const eyeScaleY = expression === 'blush' ? 0.08 : isDrinking ? 0.65 : curScaleY;
            return (
              <>
                <g transform={`scale(1, ${eyeScaleY})`} style={{ transformOrigin: '288px 296px' }}>
                  <ellipse cx="288" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={290 + eyeGazeX} cy={294 + eyeGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={293 + eyeGazeX} cy={291 + eyeGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>

                <g transform={`scale(1, ${eyeScaleY})`} style={{ transformOrigin: '352px 296px' }}>
                  <ellipse cx="352" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={350 + eyeGazeX} cy={294 + eyeGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={353 + eyeGazeX} cy={291 + eyeGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>
              </>
            );
          })()}

          {/* Upward curved smiling eyelids (or blushing eye arcs) */}
          {expression === 'blush' ? (
            <g stroke="#221C16" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M 272,298 Q 288,284 304,298" />
              <path d="M 336,298 Q 352,284 368,298" />
            </g>
          ) : (
            <>
              <path d="M269 292 Q288 284 307 292" stroke="#221C16" strokeWidth="4" fill="none" />
              <path d="M333 292 Q352 284 371 292" stroke="#221C16" strokeWidth="4" fill="none" />
            </>
          )}

          {/* Big Square Glasses (Black frames, tape bridge, cracked lens) */}
          <g id="glasses">
            <rect x="260" y="276" width="52" height="44" rx="10" fill="rgba(255,255,255,0.22)" stroke="#171717" strokeWidth="6" />
            <path d="M270 280 L292 300 L284 316" stroke="#171717" strokeWidth="2.8" fill="none" />

            <rect x="328" y="276" width="52" height="44" rx="10" fill="rgba(255,255,255,0.22)" stroke="#171717" strokeWidth="6" />

            <line x1="312" y1="296" x2="328" y2="296" stroke="#171717" strokeWidth="6" />
            <rect x="312" y="286" width="16" height="20" rx="3" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
            <line x1="320" y1="288" x2="320" y2="304" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="3 2" />

            <line x1="260" y1="294" x2="240" y2="312" stroke="#171717" strokeWidth="5" />
            <line x1="380" y1="294" x2="400" y2="312" stroke="#171717" strokeWidth="5" />
          </g>

          {/* Bulbous Nose with Nostrils */}
          <g id="nose">
            <path
              d="M310 304 C308 332 294 340 308 350 C316 355 324 355 332 350 C346 340 332 332 330 304 Z"
              fill={skin}
              stroke="#221C16"
              strokeWidth="5"
            />
            <circle cx="312" cy="344" r="3.2" fill="#784B2B" />
            <circle cx="328" cy="344" r="3.2" fill="#784B2B" />
          </g>

          {/* 5-O'Clock Shadow */}
          <g id="stubble">
            <path
              d="M265 345 Q320 358 375 345 C380 385 365 402 320 402 C275 402 260 385 265 345 Z"
              fill="#9A6E4F"
              opacity="0.32"
            />
            <g fill="#432E1E" opacity={stinkOpacity}>
              <circle cx="285" cy="366" r="2" />
              <circle cx="296" cy="370" r="2" />
              <circle cx="306" cy="366" r="2" />
              <circle cx="334" cy="366" r="2" />
              <circle cx="344" cy="370" r="2" />
              <circle cx="355" cy="366" r="2" />
              <circle cx="295" cy="386" r="2" />
              <circle cx="308" cy="392" r="2" />
              <circle cx="320" cy="394" r="2" />
              <circle cx="332" cy="392" r="2" />
              <circle cx="345" cy="386" r="2" />
            </g>
          </g>

          {/* Concentric Target Pimples */}
          <g id="acne-zits">
            <g transform="translate(300, 230)">
              <circle cx="0" cy="0" r="7.5" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="5.5" fill="#DC2626" />
              <circle cx="0" cy="0" r="2.8" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.2" fill="#FFFFFF" />
            </g>
            <g transform="translate(340, 226)">
              <circle cx="0" cy="0" r="8" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="3" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.3" fill="#FFFFFF" />
            </g>
            <circle cx="320" cy="216" r="4" fill="#DC2626" />

            <g transform="translate(256, 332)">
              <circle cx="0" cy="0" r="8" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="3" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.3" fill="#FFFFFF" />
            </g>
            <circle cx="272" cy="348" r="4.5" fill="#DC2626" />
            <circle cx="260" cy="362" r="4" fill="#B91C1C" />

            <g transform="translate(384, 332)">
              <circle cx="0" cy="0" r="8" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="3" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.3" fill="#FFFFFF" />
            </g>
            <circle cx="368" cy="348" r="4.5" fill="#DC2626" />
            <circle cx="380" cy="362" r="4" fill="#B91C1C" />

            <g transform="translate(320, 382)">
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="2.6" fill="#FEF08A" />
            </g>
          </g>

          {/* Mouth: Wide Goofy "HI!" Smile showing crooked yellow teeth with dynamic talking */}
          <g id="mouth" transform={`translate(0, ${jawDrop})`}>
            {expression === 'drinking' ? (
              <g id="drinking-mouth">
                {/* Natural compact mouth cavity with crooked yellow teeth matching frame_009.png */}
                <path
                  d="M 292,364
                     C 305,360 322,360 334,365
                     C 336,378 326,388 312,388
                     C 298,388 290,378 292,364
                     Z"
                  fill="#3B1D16"
                  stroke="#221C16"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Tongue inside cavity */}
                <ellipse cx="313" cy="382" rx="12" ry="5" fill="#DC2626" />

                {/* Crooked yellow teeth on lower jaw visible below milk spout */}
                <rect x="296" y="372" width="7" height="9" rx="1.5" fill="#FDE047" stroke="#78350F" strokeWidth="1" transform="rotate(-6 299 376)" />
                <rect x="304" y="373" width="7.5" height="9.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                <rect x="312" y="373" width="7" height="9" rx="1.5" fill="#EAB308" stroke="#78350F" strokeWidth="1" transform="rotate(4 315 377)" />
                <rect x="320" y="371" width="6.5" height="8.5" rx="1.5" fill="#FDE047" stroke="#78350F" strokeWidth="1" transform="rotate(8 323 375)" />

                {/* Curdled white Greek yogurt / expired milk drop dripping on chin */}
                <path
                  d="M 310,386
                     Q 312,398 310,405
                     Q 308,398 310,386
                     Z"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="0.8"
                />
                <circle cx="310" cy="407" r="2.8" fill="#FFFFFF" />
              </g>
            ) : expression === 'awkward' ? (
              <g id="awkward-mouth">
                {/* Nervous wavy clenched mouth cavity */}
                <path
                  d="M 286,366
                     C 302,362 338,362 354,366
                     C 356,380 342,386 320,386
                     C 298,386 284,380 286,366
                     Z"
                  fill="#4E1515"
                  stroke="#221C16"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Clenched yellow teeth grid */}
                <rect x="290" y="364" width="8" height="12" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1" />
                <rect x="299" y="364" width="9" height="12" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1" />
                <rect x="309" y="364" width="9" height="12" rx="1.5" fill="#EAB308" stroke="#221C16" strokeWidth="1" />
                <rect x="319" y="364" width="9" height="12" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1" />
                <rect x="329" y="364" width="9" height="12" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1" />
                <rect x="339" y="364" width="8" height="12" rx="1.5" fill="#EAB308" stroke="#221C16" strokeWidth="1" />
                {/* Horizontal tooth separation line */}
                <line x1="288" y1="370" x2="352" y2="370" stroke="#221C16" strokeWidth="1.5" />
                {/* Nervous squiggly lip contour */}
                <path d="M 282,366 Q 300,360 320,366 Q 340,372 358,366" stroke="#221C16" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              </g>
            ) : expression === 'shocked' ? (
              <g id="shocked-mouth">
                {/* Wide circular agape 'O' gasp mouth */}
                <ellipse cx="320" cy="378" rx="20" ry="24" fill="#3B1010" stroke="#221C16" strokeWidth="5" />
                {/* 3 Yellow teeth at top rim */}
                <rect x="310" y="356" width="7" height="8" rx="1" fill="#FDE047" stroke="#221C16" strokeWidth="1" />
                <rect x="318" y="355" width="8" height="9" rx="1" fill="#FACC15" stroke="#221C16" strokeWidth="1" />
                <rect x="327" y="356" width="7" height="8" rx="1" fill="#EAB308" stroke="#221C16" strokeWidth="1" />
                {/* Red tongue inside throat */}
                <ellipse cx="320" cy="394" rx="12" ry="6" fill="#DC2626" />
              </g>
            ) : expression === 'neutral' ? (
              <g id="neutral-mouth">
                {/* Deadpan droopy straight mouth line */}
                <path d="M 292,374 Q 320,370 348,374" stroke="#221C16" strokeWidth="5" strokeLinecap="round" fill="none" />
                <path d="M 290,372 L 293,377" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 350,372 L 347,377" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            ) : expression === 'blush' ? (
              <g id="blush-mouth">
                {/* Cute small shy smile */}
                <path d="M 302,366 Q 320,378 338,366" stroke="#221C16" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              </g>
            ) : expression === 'disgust' ? (
              <g id="disgust-mouth">
                {/* Downward wavy gag mouth with tongue sticking out */}
                <path d="M 284,374 Q 302,362 320,376 Q 338,362 356,374" stroke="#221C16" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                <path d="M 314,374 Q 320,392 326,374" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" fill="#EF4444" />
              </g>
            ) : expression === 'cringe' ? (
              <g id="cringe-mouth">
                {/* Clenched grit teeth */}
                <path d="M 286,368 L 354,368 L 350,384 L 290,384 Z" fill="#FACC15" stroke="#221C16" strokeWidth="4" strokeLinejoin="round" />
                <line x1="288" y1="376" x2="352" y2="376" stroke="#221C16" strokeWidth="2" />
                <line x1="300" y1="368" x2="300" y2="384" stroke="#221C16" strokeWidth="1.5" />
                <line x1="312" y1="368" x2="312" y2="384" stroke="#221C16" strokeWidth="1.5" />
                <line x1="324" y1="368" x2="324" y2="384" stroke="#221C16" strokeWidth="1.5" />
                <line x1="336" y1="368" x2="336" y2="384" stroke="#221C16" strokeWidth="1.5" />
              </g>
            ) : expression === 'scared' ? (
              <g id="scared-mouth">
                {/* Wide trembling open mouth */}
                <ellipse cx="320" cy="380" rx="24" ry="16" fill="#3B1010" stroke="#221C16" strokeWidth="4.5" />
                <path d="M 298,374 Q 320,368 342,374" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
                <ellipse cx="320" cy="388" rx="14" ry="6" fill="#DC2626" />
              </g>
            ) : teethState === 'brushing' ? (
              <g id="brushing-mouth">
                {/* Wide open foaming mouth cavity */}
                <ellipse cx="320" cy="376" rx="30" ry="18" fill="#1E293B" stroke="#0F172A" strokeWidth="4" />
                {/* Active boiling foam bubbles with dynamic secondary pulsation */}
                {(() => {
                  const b1 = Math.sin(frame * 0.8) * 3;
                  const b2 = Math.cos(frame * 0.7) * 3.5;
                  const b3 = Math.sin(frame * 0.9 + 1) * 3;
                  const b4 = Math.cos(frame * 1.1 + 2) * 2.5;
                  return (
                    <g id="active-boiling-foam">
                      <circle cx={304 + b1} cy={370 + b2} r={13 + Math.sin(frame * 0.5) * 2} fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
                      <circle cx={324 + b2} cy={368 + b1} r={16 + Math.cos(frame * 0.6) * 2} fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
                      <circle cx={338 + b3} cy={372 + b4} r={12 + Math.sin(frame * 0.7) * 2} fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
                      <circle cx={312 + b4} cy={382 + b3} r={14 + Math.cos(frame * 0.5) * 2} fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                      <circle cx={330 + b1} cy={384 + b2} r={11 + Math.sin(frame * 0.4) * 2} fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
                      <circle cx={296 + b3} cy={366 + b4} r={6} fill="#FFFFFF" opacity={0.9} />
                      <circle cx={346 + b2} cy={378 + b1} r={7} fill="#FFFFFF" opacity={0.9} />
                      <circle cx={320 + b1} cy={392 + b3} r={8} fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
                    </g>
                  );
                })()}
                {/* Ballistic flying yellow tartar shards */}
                {(() => {
                  const det1X = 290 - ((frame * 6) % 36);
                  const det1Y = 360 - ((frame * 4) % 28);
                  const det2X = 348 + ((frame * 7) % 40);
                  const det2Y = 362 - ((frame * 5) % 30);
                  return (
                    <g id="flying-tartar-shards">
                      <polygon points="0,-4 4,2 -4,3" fill="#EAB308" stroke="#713F12" strokeWidth="1.2" transform={`translate(${det1X}, ${det1Y}) rotate(${frame * 15})`} />
                      <polygon points="0,-5 5,1 -3,4" fill="#FACC15" stroke="#713F12" strokeWidth="1.2" transform={`translate(${det2X}, ${det2Y}) rotate(${frame * -18})`} />
                    </g>
                  );
                })()}
                {/* Blue foaming moustache overflow onto upper lip */}
                <path d="M 292,362 Q 306,355 320,360 Q 334,355 348,362" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" fill="none" />
              </g>
            ) : teethState === 'clean_sparkle' ? (
              <g id="clean-sparkle-mouth">
                {/* Broad confident proud smile */}
                <path
                  d="M 282,360
                     C 294,356 346,356 358,360
                     C 356,388 344,396 320,396
                     C 296,396 284,388 282,360
                     Z"
                  fill="#450A0A"
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Tongue inside */}
                <ellipse cx="320" cy="390" rx="16" ry="6" fill="#DC2626" />
                {/* Pristine pearly white teeth */}
                <rect x="290" y="358" width="9" height="11" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                <rect x="300" y="358" width="10" height="12" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
                {/* POLISHED MIRROR GOLD TOOTH IN CENTER GAP */}
                <g id="gold-tooth-gleam">
                  <rect x="312" y="357" width="12" height="13" rx="2" fill="url(#goldToothShine)" stroke="#B45309" strokeWidth="1.5" />
                  <line x1="314" y1="359" x2="322" y2="367" stroke="#FEF08A" strokeWidth="1.5" strokeLinecap="round" />
                </g>
                <rect x="326" y="358" width="10" height="12" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
                <rect x="338" y="358" width="9" height="11" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                {/* Lower pearly white teeth */}
                <rect x="298" y="380" width="9" height="8" rx="1.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                <rect x="308" y="380" width="10" height="9" rx="1.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
                <rect x="320" y="380" width="10" height="9" rx="1.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
                <rect x="331" y="380" width="9" height="8" rx="1.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                {/* Specular Starburst Sparkle Pinging on Gold Tooth */}
                <g transform={`translate(318, 363) rotate(${(frame * 8) % 360}) scale(${0.9 + Math.sin(frame * 0.3) * 0.3})`}>
                  <path d="M 0,-14 L 3,-4 L 14,0 L 3,4 L 0,14 L -3,4 L -14,0 L -3,-4 Z" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1" />
                  <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
                </g>
                {/* Second sparkle pinging on canine */}
                <g transform={`translate(294, 362) scale(${Math.max(0, Math.sin(frame * 0.25))})`}>
                  <path d="M 0,-9 L 2,-2 L 9,0 L 2,2 L 0,9 L -2,2 L -9,0 L -2,-2 Z" fill="#38BDF8" />
                </g>
              </g>
            ) : teethState === 'yellow_plaque' ? (
              <g id="yellow-plaque-mouth">
                {/* Leaning into mirror mouth cavity */}
                <path
                  d={`M 284,360
                     Q 320,${350 - mouthOpen * 0.25} 356,360
                     C 358,${388 + mouthOpen} 344,${395 + mouthOpen} 320,${395 + mouthOpen}
                     C 296,${395 + mouthOpen} 282,${388 + mouthOpen} 284,360
                     Z`}
                  fill="#381010"
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Yellow Calcified Plaque Fortress Teeth */}
                <rect x="292" y="358" width="9" height="11" rx="1.5" fill="#FACC15" stroke="#713F12" strokeWidth="1.2" />
                <rect x="303" y="357" width="9.5" height="13" rx="1.5" fill="#EAB308" stroke="#713F12" strokeWidth="1.2" transform="rotate(6 307 363)" />
                {/* MARLON'S SIGNATURE UNPOLISHED GOLD TOOTH IN CENTER GAP */}
                <rect x="314" y="357" width="11" height="12.5" rx="1.5" fill="#CA8A04" stroke="#78350F" strokeWidth="1.5" />
                <rect x="326" y="358" width="9.5" height="12" rx="1.5" fill="#EAB308" stroke="#713F12" strokeWidth="1.2" transform="rotate(-6 330 364)" />
                <rect x="337" y="359" width="8.5" height="10" rx="1.5" fill="#FACC15" stroke="#713F12" strokeWidth="1.2" />
                {/* Lower Crusted Plaque Reef */}
                <rect x="296" y="378" width="10" height="9" rx="1.5" fill="#CA8A04" stroke="#713F12" strokeWidth="1.2" />
                <rect x="308" y="378" width="11" height="10" rx="1.5" fill="#A16207" stroke="#713F12" strokeWidth="1.2" />
                <rect x="321" y="378" width="11" height="10" rx="1.5" fill="#A16207" stroke="#713F12" strokeWidth="1.2" />
                <rect x="334" y="378" width="9" height="8.5" rx="1.5" fill="#CA8A04" stroke="#713F12" strokeWidth="1.2" />
                {/* Halitosis Green Smoke Wisps */}
                <path d="M 310,362 Q 306,346 312,338" stroke="#84CC16" strokeWidth="2" strokeDasharray="3 3" fill="none" opacity="0.7" />
                <path d="M 330,362 Q 334,346 328,338" stroke="#84CC16" strokeWidth="2" strokeDasharray="3 3" fill="none" opacity="0.7" />
              </g>
            ) : (
              <>
                <path
                  d={`M 284,360
                     Q 320,${352 - mouthOpen * 0.25} 356,360
                     C 358,${388 + mouthOpen} 344,${395 + mouthOpen} 320,${395 + mouthOpen}
                     C 296,${395 + mouthOpen} 282,${388 + mouthOpen} 284,360
                     Z`}
                  fill="#4E1515"
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Teeth */}
                {!showBraces ? (
                  <g id="yellow-teeth">
                    <rect x="294" y="358" width="9" height="11" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1.2" />
                    <rect x="306" y="357" width="10" height="13" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1.2" transform="rotate(7 311 363)" />
                    <rect x="322" y="358" width="9" height="12" rx="1.5" fill="#EAB308" stroke="#221C16" strokeWidth="1.2" transform="rotate(-7 326 364)" />
                    <rect x="334" y="359" width="8" height="10" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1.2" />
                    <rect x="314" y={380 + mouthOpen * 0.8} width="10" height="8" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1.2" />
                  </g>
                ) : (
                  <g id="braces">
                    <rect x="292" y="358" width="56" height="10" rx="1.5" fill="#FFFFFF" stroke="#221C16" strokeWidth="1.2" />
                    <line x1="290" y1="363" x2="350" y2="363" stroke="#0284C7" strokeWidth="3.2" />
                    <rect x="296" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="308" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="320" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="332" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="344" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                  </g>
                )}
              </>
            )}
          </g>
        </g>

        {/* FOREGROUND ACTION: DRINKING EXPIRED MILK / YOGURT CARTON (Matching frame_009.png 1:1) */}
        {expression === 'drinking' && (
          <g id="drinking-action-foreground">
            {/* 1. Forearm: Chunky fleshy cartoon arm matching Dale's left arm proportions */}
            <path
              d="M 486,470
                 L 354,394
                 C 342,388 330,400 338,414
                 C 358,446 410,488 450,512
                 C 472,514 482,492 486,470
                 Z"
              fill={skin}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />

            {/* 4 Forearm hair carets along top edge matching frame_009.png */}
            <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
              <path d="M 466,457 L 473,444" />
              <path d="M 436,440 L 443,427" />
              <path d="M 406,423 L 413,410" />
              <path d="M 376,406 L 383,393" />
            </g>

            {/* 2. Sleeve Drape Over Arm (Exact standard right sleeve covering shoulder and arm root) */}
            <path
              d="M 452,416
                 C 482,432 506,450 516,470
                 C 500,484 470,486 452,482
                 C 448,460 448,438 452,416
                 Z"
              fill={shirt}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Sleeve armpit shadow */}
            <ellipse cx="462" cy="466" rx="18" ry="22" fill={shirtShadow} opacity="0.85" />
            {/* Sleeve wrinkle crease */}
            <path d="M 488,446 Q 476,460 468,472" stroke={shirtShadow} strokeWidth="3" fill="none" strokeLinecap="round" />

            {/* 3. Authentic Milk Carton Tipped into Mouth (Under nose, matching frame_009.png) */}
            <g transform="translate(322, 356) rotate(-38)">
              {/* Drop shadow */}
              <path d="M -14,4 L 36,-4 L 36,54 L -14,64 Z" fill="rgba(0,0,0,0.18)" />

              {/* Front Face (White panel facing left) */}
              <polygon
                points="-14,4 0,11 0,58 -14,51"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Side Face (Vibrant Blue panel facing right) */}
              <polygon
                points="0,11 36,-3 36,47 0,58"
                fill="#2563EB"
                stroke="#1E293B"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Expiration date / nutrition green dots on front face */}
              <circle cx="-7" cy="45" r="2.8" fill="#84CC16" />
              <circle cx="-7" cy="36" r="2.8" fill="#84CC16" />

              {/* Gable Top - Front Slant (White) */}
              <polygon
                points="-14,4 0,11 0,0 -14,-7"
                fill="#F1F5F9"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              {/* Gable Top - Side Slant (Light Blue) */}
              <polygon
                points="0,11 36,-3 36,-15 0,0"
                fill="#60A5FA"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              {/* Gable Ridge / Fin Peak */}
              <polygon
                points="-14,-7 0,0 36,-15 22,-19"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              {/* Open Spout Peak (Tipped right into Dale's mouth) */}
              <polygon
                points="-14,4 -21,-3 -14,-7 -7,-4"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <polygon
                points="-21,-3 -14,4 -10,0"
                fill="#93C5FD"
                stroke="#1E293B"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />

              {/* Bold White "MILK" text on blue side */}
              <text
                x="5"
                y="32"
                fontSize="13"
                fontWeight="900"
                fontFamily="Impact, Arial Black, sans-serif"
                fill="#FFFFFF"
                letterSpacing="1"
                transform="skewY(-20)"
              >
                MILK
              </text>
            </g>

            {/* 4. Chunky Cartoon Hand Cupping the Carton (Matching frame_009.png) */}
            <g id="hand-holding-carton">
              {/* Palm / Fist Base cupping carton bottom corner */}
              <ellipse cx="348" cy="404" rx="16" ry="14" fill={skin} stroke="#221C16" strokeWidth="4.5" />
              {/* Rounded thumb holding front of carton */}
              <circle cx="334" cy="392" r="8.5" fill={skin} stroke="#221C16" strokeWidth="4" />
              {/* Knuckle curve creases */}
              <path d="M 354,396 Q 350,404 352,412" stroke="#221C16" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* 8B. FOREGROUND ARTICULATED ARMS (In Front of Torso, Neck & Face for Nose Pinch & Props) */}
        {armGlobals && (
          <g id="foreground-arms" transform={`scale(${chestBreatheScaleX}, ${chestBreatheScaleY}) translateY(${shoulderLiftY}px)`} style={{ transformOrigin: '320px 480px' }}>
            {armGlobals.isLeftArmForeground && (
              <ArticulatedArm
                side="left"
                shoulderPivot={armGlobals.leftShoulderPivot}
                shoulderAngle={armGlobals.leftShoulderAngle}
                elbowAngle={armGlobals.leftElbowAngle}
                wristAngle={armGlobals.leftWristAngle}
                handPose={armGlobals.leftHandPose}
                skinTone={skin}
                skinShadow={skinShadow}
                outlineColor="#221C16"
                strokeWidth={5.5}
                chalkTrails={armGlobals.leftChalk}
                frostSparkles={armGlobals.leftFrost}
                frame={frame}
              />
            )}
            {armGlobals.isRightArmForeground && (
              <ArticulatedArm
                side="right"
                shoulderPivot={armGlobals.rightShoulderPivot}
                shoulderAngle={armGlobals.rightShoulderAngle}
                elbowAngle={armGlobals.rightElbowAngle}
                wristAngle={armGlobals.rightWristAngle}
                handPose={armGlobals.rightHandPose}
                skinTone={skin}
                skinShadow={skinShadow}
                outlineColor="#221C16"
                strokeWidth={5.5}
                chalkTrails={armGlobals.rightChalk}
                frostSparkles={armGlobals.rightFrost}
                frame={frame}
              />
            )}
          </g>
        )}

        {/* 9. BUZZING FLIES (Foreground with Lissajous organic flight) */}
        {showFlies && (
          <g id="flies">
            <g transform={`translate(${fly1X}, ${fly1Y})`}>
              <ellipse cx="0" cy="0" rx="5" ry="4" fill="#18181B" />
              <ellipse cx="-3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${-30 + fly1Wing})`} />
              <ellipse cx="3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${30 - fly1Wing})`} />
              <path d="M-8 8 Q-12 2 -4 -4" stroke="#71717A" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>

            <g transform={`translate(${fly2X}, ${fly2Y})`}>
              <ellipse cx="0" cy="0" rx="5" ry="4" fill="#18181B" />
              <ellipse cx="-3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${-30 + fly2Wing})`} />
              <ellipse cx="3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${30 - fly2Wing})`} />
              <path d="M-8 8 Q-14 4 -6 -6" stroke="#71717A" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>

            <g transform={`translate(${fly3X}, ${fly3Y})`}>
              <ellipse cx="0" cy="0" rx="5" ry="4" fill="#18181B" />
              <ellipse cx="-3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${-30 + fly3Wing})`} />
              <ellipse cx="3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${30 - fly3Wing})`} />
              <path d="M8 8 Q14 4 6 -6" stroke="#71717A" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>
          </g>
        )}
        {/* 10. DYNAMIC ACTION GRAPHICS & COMEDIC BADGES */}
        {action === 'shiver_knees' && (
          <g id="shiver-sweat">
            <ellipse cx="220" cy="220" rx="6" ry="12" fill="#38BDF8" transform="rotate(-30 220 220)" />
            <ellipse cx="420" cy="220" rx="6" ry="12" fill="#38BDF8" transform="rotate(30 420 220)" />
            <ellipse cx="450" cy="260" rx="5" ry="9" fill="#38BDF8" transform="rotate(45 450 260)" />
          </g>
        )}

        {action === 'point_socks' && (
          <g transform="translate(320, 890)">
            <rect x="-165" y="-22" width="330" height="44" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
            <text x="0" y="7" textAnchor="middle" fill="#38BDF8" fontSize="16" fontWeight="900">
              🧦 SOCKS STAY ON! (NON-NEGOTIABLE)
            </text>
          </g>
        )}

        {action === 'touch_curtain' && (
          <g transform="translate(140, 480)">
            <rect x="-85" y="-18" width="170" height="36" rx="10" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
              ⚡ ZAP! HOSTILE PORTAL
            </text>
          </g>
        )}

        {action === 'pinch_nose' && (
          <g transform="translate(420, 290)">
            <ellipse cx="0" cy="0" rx="34" ry="26" fill="#84CC16" opacity="0.8" />
            <text x="0" y="8" textAnchor="middle" fontSize="26">💀</text>
            <text x="0" y="34" textAnchor="middle" fill="#14532D" fontSize="15" fontWeight="900">*GAAAG!*</text>
          </g>
        )}

        {action === 'sniff_armpit' && (
          <g transform="translate(190, 330)">
            <ellipse cx="0" cy="0" rx="42" ry="22" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" opacity="0.9" />
            <text x="0" y="6" textAnchor="middle" fill="#713F12" fontSize="15" fontWeight="900">*TEST SNIFF*</text>
            {/* Comic sniff wisps entering nostril */}
            <path d="M -15,18 Q -5,12 10,22" stroke="#166534" strokeWidth="2.5" fill="none" strokeDasharray="3 3" />
          </g>
        )}

        {action === 'reach_cabinet' && (
          <g transform="translate(480, 520)">
            <rect x="-110" y="-18" width="220" height="36" rx="10" fill="#1E293B" stroke="#FDE047" strokeWidth="2.5" opacity="0.92" />
            <text x="0" y="6" textAnchor="middle" fill="#FDE047" fontSize="14" fontWeight="900">🔍 EXCAVATING SINK...</text>
          </g>
        )}

        {action === 'hold_relic' && (
          <g transform="translate(480, 340)">
            <rect x="-115" y="-20" width="230" height="40" rx="12" fill="#78350F" stroke="#FACC15" strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="900">🏺 RELIC UNEARTHED!</text>
          </g>
        )}

        {action === 'point_sticker' && (
          <g transform="translate(200, 190)">
            <text x="0" y="0" fill="#EF4444" fontSize="32" fontWeight="900">⁉️</text>
          </g>
        )}

        {action === 'touch_brow' && (
          <g transform="translate(420, 210)">
            <ellipse cx="0" cy="0" rx="42" ry="20" fill="#451A0A" stroke="#F59E0B" strokeWidth="2.5" opacity="0.92" />
            <text x="0" y="6" textAnchor="middle" fill="#FCD34D" fontSize="14" fontWeight="900">👹 *GROWL...*</text>
          </g>
        )}

        {action === 'pluck_yank' && (
          <g transform="translate(250, 180)">
            <ellipse cx="0" cy="0" rx="55" ry="25" fill="#EF4444" stroke="#FFFFFF" strokeWidth="3" opacity="0.95" />
            <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">⚡ *CRITICAL HIT!*</text>
          </g>
        )}

        {action === 'pull_lip' && (
          <g transform="translate(420, 390)">
            <rect x="-105" y="-18" width="210" height="36" rx="10" fill="#1E293B" stroke="#EAB308" strokeWidth="2.5" opacity="0.92" />
            <text x="0" y="6" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900">🦷 4-YEAR TARTAR REEF</text>
          </g>
        )}

        {action === 'squeeze_paste' && (
          <g id="marlon-squeeze-paste-relic">
            {/* Petrified Toothpaste Tube clamped horizontally between hands with dynamic waist constriction */}
            {(() => {
              const squeezePulse = Math.sin(frame * 0.35);
              const waistPinch = Math.max(0, squeezePulse) * 8;
              const pelletPopY = 18 - Math.max(0, squeezePulse) * 14;
              return (
                <g transform="translate(320, 500) rotate(82) scale(0.48)">
                  <rect x="25" y="195" width="70" height="16" rx="3" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
                  <path
                    d={`M 30,195 C 28,160 ${18 + waistPinch},120 32,80 C 38,60 42,50 48,45 L 72,45 C 78,50 82,60 ${88 - waistPinch},80 C ${102 - waistPinch},120 92,160 90,195 Z`}
                    fill="#0284C7"
                    stroke="#0C4A6E"
                    strokeWidth="3.5"
                  />
                  {/* Crinkle folds */}
                  <path d="M 32,130 Q 60,145 88,125" stroke="#38BDF8" strokeWidth="3" fill="none" />
                  <text x="60" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900" fontFamily="Impact">
                    2017 TARTAR
                  </text>
                  {/* Rubbery Pellet popping out on squeeze stroke */}
                  <ellipse cx="60" cy={pelletPopY} rx="14" ry="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
                  <path d={`M 52,${pelletPopY} Q 60,${pelletPopY - 8} 68,${pelletPopY}`} stroke="#EF4444" strokeWidth="2" fill="none" />
                </g>
              );
            })()}

            {/* Splayed Toothbrush held below nozzle receiving the pellet */}
            <g transform="translate(345, 520) rotate(-35) scale(0.45)">
              <rect x="42" y="30" width="16" height="140" rx="8" fill="#0284C7" stroke="#0C4A6E" strokeWidth="3" />
              <rect x="36" y="10" width="28" height="30" rx="6" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M 37,20 Q 15,16 10,26" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
              <path d="M 63,20 Q 85,16 90,26" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        )}

        {action === 'brush_teeth' && (
          <g transform="translate(320, 160)">
            <rect x="-110" y="-20" width="220" height="40" rx="12" fill="#0369A1" stroke="#BAE6FD" strokeWidth="3" opacity="0.95" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">⚡ SONIC VIOLENCE!</text>
          </g>
        )}

        {action === 'rinse_spit' && (
          <g transform="translate(320, 470)">
            <rect x="-95" y="-18" width="190" height="36" rx="10" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" opacity="0.95" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">🌊 TIDAL WAVE SPIT</text>
          </g>
        )}
      </svg>
    </div>
  );
};
