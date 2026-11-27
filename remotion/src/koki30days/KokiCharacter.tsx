import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

export type KokiVariantId = 'cozy' | 'lanky' | 'sporty' | 'creative' | 'street';
export type KokiAction = 'idle' | 'wave' | 'think';

type HairStyle = 'waves' | 'curls' | 'crop' | 'sweep' | 'beanie';
type OutfitStyle = 'hoodie' | 'overshirt' | 'track' | 'knit' | 'bomber';

export interface KokiVariant {
  id: KokiVariantId;
  title: string;
  subtitle: string;
  skin: string;
  skinShadow: string;
  hair: string;
  top: string;
  topShadow: string;
  accent: string;
  trousers: string;
  shoe: string;
  surface: string;
  hairStyle: HairStyle;
  outfit: OutfitStyle;
  bodyWidth: number;
  headWidth: number;
  heightScale: number;
  bodyBuild?: 'soft' | 'average';
  acne?: boolean;
  glasses?: boolean;
  freckles?: boolean;
}

export const KOKI_VARIANTS: Record<KokiVariantId, KokiVariant> = {
  cozy: {
    id: 'cozy',
    title: 'THE COZY ONE',
    subtitle: 'Warm • Wavy • Approachable',
    skin: '#D89E7B',
    skinShadow: '#B9785D',
    hair: '#30252B',
    top: '#417D78',
    topShadow: '#315E5B',
    accent: '#F1BD69',
    trousers: '#40516B',
    shoe: '#F1E5D4',
    surface: '#E5F1EA',
    hairStyle: 'waves',
    outfit: 'hoodie',
    bodyWidth: 1.02,
    headWidth: 1.02,
    heightScale: 1,
    freckles: true,
  },
  lanky: {
    id: 'lanky',
    title: 'THE LANKY ONE',
    subtitle: 'Tall • Thoughtful • Soft-spoken',
    skin: '#C98D6F',
    skinShadow: '#A96955',
    hair: '#251F2B',
    top: '#455C91',
    topShadow: '#32426E',
    accent: '#EAB774',
    trousers: '#44485A',
    shoe: '#E8D8C5',
    surface: '#E6EAF6',
    hairStyle: 'sweep',
    outfit: 'overshirt',
    bodyWidth: 0.88,
    headWidth: 0.96,
    heightScale: 1.045,
    glasses: true,
  },
  sporty: {
    id: 'sporty',
    title: 'THE SPORTY ONE',
    subtitle: 'Soft build • Upbeat • Energetic',
    skin: '#E8B18C',
    skinShadow: '#C38265',
    hair: '#58382D',
    top: '#DE765B',
    topShadow: '#B95449',
    accent: '#F7D27A',
    trousers: '#385B56',
    shoe: '#F7E8D6',
    surface: '#F9E9E2',
    hairStyle: 'curls',
    outfit: 'track',
    bodyWidth: 1.13,
    headWidth: 1.03,
    heightScale: 0.985,
    bodyBuild: 'soft',
    acne: true,
  },
  creative: {
    id: 'creative',
    title: 'THE CREATIVE ONE',
    subtitle: 'Curious • Expressive • Inventive',
    skin: '#BB805F',
    skinShadow: '#975F4C',
    hair: '#302731',
    top: '#9A6F87',
    topShadow: '#76556F',
    accent: '#A7C5A8',
    trousers: '#3A414F',
    shoe: '#E7D8C8',
    surface: '#F0E8F1',
    hairStyle: 'crop',
    outfit: 'knit',
    bodyWidth: 0.96,
    headWidth: 1.04,
    heightScale: 1.015,
    freckles: true,
  },
  street: {
    id: 'street',
    title: 'THE STREETWEAR ONE',
    subtitle: 'Grounded • Modern • Confident',
    skin: '#EBC09B',
    skinShadow: '#C48C6C',
    hair: '#302820',
    top: '#71865B',
    topShadow: '#536746',
    accent: '#E1B56D',
    trousers: '#444D47',
    shoe: '#F0E6D8',
    surface: '#EBEFDF',
    hairStyle: 'beanie',
    outfit: 'bomber',
    bodyWidth: 1,
    headWidth: 1,
    heightScale: 1,
  },
};

export const KOKI_VARIANT_IDS: KokiVariantId[] = ['cozy', 'lanky', 'sporty', 'creative', 'street'];

export interface KokiCharacterProps {
  variant?: KokiVariantId;
  action?: KokiAction;
  glowUpPercent?: number;
  width?: number | string;
  height?: number | string;
  frameOverride?: number;
  style?: React.CSSProperties;
}

const OUTLINE = '#302A39';
const LINE = '#594452';

export const KokiCharacter: React.FC<KokiCharacterProps> = ({
  variant = 'sporty',
  action = 'wave',
  glowUpPercent = 0,
  width = 460,
  height = 900,
  frameOverride,
  style,
}) => {
  const remotionFrame = useCurrentFrame();
  const frame = frameOverride === undefined ? remotionFrame : frameOverride;
  const data = KOKI_VARIANTS[variant];
  const progress = Math.max(0, Math.min(100, glowUpPercent));
  const progressRatio = progress / 100;
  const blinkPhase = frame % 96;
  const blink = interpolate(blinkPhase, [82, 85, 88], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const breath = Math.sin(frame * 0.055);
  const bob = Math.sin(frame * 0.035) * 1.8;
  const posture = (1 - progressRatio) * 2.2;
  const handWave = action === 'wave' ? Math.sin(frame * 0.14) * 8 : 0;
  const armAngle = action === 'wave'
    ? -126 + Math.sin(frame * 0.11) * 4
    : action === 'think'
      ? -34
      : 0;
  const smile = 3 + progressRatio * 6;
  const eyeScale = Math.max(0.12, 1 - blink * 0.9);
  const characterId = 'koki-' + data.id;
  const torsoScale = 'translate(230 0) scale(' + data.bodyWidth + ' 1) translate(-230 0)';
  const headScale = 'translate(230 215) scale(' + data.headWidth + ' 1) translate(-230 -215)';
  const heightTransform = 'translate(230 850) scale(1 ' + data.heightScale + ') translate(-230 -850)';
  const upperTransform = 'translate(0 ' + (bob - breath * 0.8) + ') rotate(' + posture + ' 230 405)';
  const torsoPath = data.bodyBuild === 'soft'
    ? 'M151 369 C174 345 200 338 230 340 C260 338 286 345 309 369 L322 558 C328 586 335 610 316 633 C295 654 263 665 230 666 C197 665 165 654 144 633 C125 610 132 586 138 558 Z'
    : 'M158 369 C177 348 201 340 230 340 C259 340 283 348 302 369 L321 568 Q325 603 304 619 Q230 652 156 619 Q135 603 139 568 Z';
  const trousersPath = data.bodyBuild === 'soft'
    ? 'M160 600 Q230 578 300 600 L310 783 Q309 811 286 820 L246 820 L229 687 L210 820 L174 820 Q151 811 150 783 Z'
    : 'M168 600 Q230 582 292 600 L301 793 Q300 811 284 814 L247 814 L229 682 L211 814 L174 812 Q158 808 160 790 Z';

  const drawSleeve = (side: 'left' | 'right') => {
    const isRight = side === 'right';
    const shoulderX = isRight ? 306 : 154;
    const shoulderAngle = isRight ? armAngle : 0;
    const elbowAngle = isRight && action === 'wave' ? -40 : isRight && action === 'think' ? -18 : 0;
    const transform = isRight
      ? 'translate(' + shoulderX + ' 383) rotate(' + shoulderAngle + ')'
      : 'translate(' + shoulderX + ' 383) scale(-1 1)';
    const wristRotate = 'rotate(' + (isRight ? handWave : 0) + ' 12 22)';
    const handPath = isRight && action === 'wave'
      ? 'M-12 1 C-19 7 -17 17 -11 23 L-3 39 Q2 46 8 39 L11 17 L16 37 Q20 44 25 37 L25 17 L31 33 Q36 39 40 31 L36 12 Q33 1 24 1 C13 -4 0 -3 -12 1 Z'
      : 'M-12 2 C-20 8 -17 20 -8 27 L2 38 Q11 44 22 37 L35 22 Q42 13 35 7 C29 3 23 9 18 14 L21 7 C24 -1 15 -5 10 2 L4 13 L2 5 C0 -1 -8 -3 -12 2 Z';
    return (
      <g key={side} id={characterId + '-' + side + '-shoulder'} data-rig="shoulder-elbow-wrist" data-pivot={shoulderX + ' 383'} transform={transform}>
        <path d="M0 0 C18 7 25 29 29 52 C33 76 37 97 22 117" fill="none" stroke={OUTLINE} strokeWidth="48" strokeLinecap="round" />
        <path d="M0 0 C18 7 25 29 29 52 C33 76 37 97 22 117" fill="none" stroke={'url(#' + characterId + '-top)'} strokeWidth="36" strokeLinecap="round" />
        <path d="M15 92 Q25 99 36 93" fill="none" stroke={data.topShadow} strokeWidth="5" strokeLinecap="round" />
        <g id={characterId + '-' + side + '-elbow'} data-pivot="22 115" transform={'translate(22 115) rotate(' + elbowAngle + ')'}>
          <circle cx="0" cy="0" r="22" fill={'url(#' + characterId + '-top)'} stroke={data.topShadow} strokeWidth="3" />
          <path d="M-11 -5 Q0 -11 11 -5" fill="none" stroke={data.topShadow} strokeWidth="3" strokeLinecap="round" opacity="0.75" />
          <path d="M0 0 C-5 27 1 56 10 88" fill="none" stroke={OUTLINE} strokeWidth="40" strokeLinecap="round" />
          <path d="M0 0 C-5 27 1 56 10 88" fill="none" stroke={'url(#' + characterId + '-top)'} strokeWidth="30" strokeLinecap="round" />
          <path d="M-1 72 Q9 78 21 70" fill="none" stroke={data.accent} strokeWidth="7" strokeLinecap="round" />
          <g id={characterId + '-' + side + '-wrist'} data-pivot="10 88" transform={'translate(10 88) ' + wristRotate}>
            <ellipse cx="10" cy="0" rx="16" ry="14" fill={'url(#' + characterId + '-top)'} />
            <path d="M-3 -7 Q10 -2 23 -7" fill="none" stroke={data.topShadow} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            <path d={handPath} fill={data.skin} stroke={OUTLINE} strokeWidth="6.5" strokeLinejoin="round" />
            <path d="M0 24 Q8 30 17 25 M15 14 Q21 17 26 14" fill="none" stroke={data.skinShadow} strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      </g>
    );
  };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 460 900"
      role="img"
      aria-label={'Koki character option: ' + data.title}
      style={{display: 'block', overflow: 'visible', ...style}}
    >
      <defs>
        <linearGradient id={characterId + '-skin'} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={data.skin} />
          <stop offset="100%" stopColor={data.skinShadow} />
        </linearGradient>
        <linearGradient id={characterId + '-top'} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={data.top} />
          <stop offset="100%" stopColor={data.topShadow} />
        </linearGradient>
      </defs>

      <ellipse cx="230" cy="856" rx="99" ry="18" fill="#242235" opacity="0.13" />
      <g transform={heightTransform}>
        <g>
          <g id={characterId + '-legs'} data-joints="hips knees ankles">
            <g id={characterId + '-hips'} data-pivot="230 610">
              <path d={trousersPath} fill={data.trousers} stroke={OUTLINE} strokeWidth="9" strokeLinejoin="round" />
              <path d="M229 622 Q230 699 230 778" fill="none" stroke="#263341" strokeWidth="5" opacity="0.45" />
            </g>
            <g id={characterId + '-left-knee'} data-pivot="185 711">
              <path d="M160 706 Q185 721 214 708" fill="none" stroke="#263341" strokeWidth="6" strokeLinecap="round" opacity={data.bodyBuild === 'soft' ? 0.3 : 0} />
              <path d="M164 700 Q188 712 211 702" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity={data.bodyBuild === 'soft' ? 0.16 : 0} />
            </g>
            <g id={characterId + '-right-knee'} data-pivot="275 711">
              <path d="M246 708 Q275 721 300 706" fill="none" stroke="#263341" strokeWidth="6" strokeLinecap="round" opacity={data.bodyBuild === 'soft' ? 0.3 : 0} />
              <path d="M249 702 Q272 712 296 700" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity={data.bodyBuild === 'soft' ? 0.16 : 0} />
            </g>
            <path d="M174 730 Q192 738 210 730 M251 730 Q269 738 287 730" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.17" />
            <path d="M174 788 Q193 796 213 790 M249 790 Q270 797 289 787" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.22" />
            <g id={characterId + '-left-ankle'} data-pivot="187 808">
              <path d="M168 791 Q146 796 143 818 Q139 833 152 842 Q189 854 227 842 L232 830 Q226 814 213 800 L211 791 Q194 800 168 791 Z" fill={data.shoe} stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round" />
              <path d="M148 832 Q185 841 227 831" fill="none" stroke={data.accent} strokeWidth="6" strokeLinecap="round" />
              <path d="M169 808 Q184 801 199 810" fill="none" stroke={data.accent} strokeWidth="4" strokeLinecap="round" />
            </g>
            <g id={characterId + '-right-ankle'} data-pivot="291 808">
              <path d="M248 791 Q246 810 258 823 Q277 843 315 842 Q331 838 327 822 Q321 805 296 796 L289 789 Q270 799 248 791 Z" fill={data.shoe} stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round" />
              <path d="M258 831 Q291 842 325 830" fill="none" stroke={data.accent} strokeWidth="6" strokeLinecap="round" />
              <path d="M276 810 Q294 802 307 813" fill="none" stroke={data.accent} strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        </g>

        <g transform={upperTransform}>
          <g transform={torsoScale}>
            {drawSleeve('left')}
            <path d={torsoPath} fill={'url(#' + characterId + '-top)'} stroke={OUTLINE} strokeWidth="10" strokeLinejoin="round" />
            <path d="M194 346 Q230 376 266 346 L252 395 Q230 411 208 395 Z" fill={data.skin} stroke={OUTLINE} strokeWidth="7" strokeLinejoin="round" />
            {data.outfit === 'hoodie' && (
              <g>
                <path d="M188 354 Q230 321 272 354 L266 383 Q230 405 194 383 Z" fill={data.topShadow} stroke={OUTLINE} strokeWidth="7" />
                <path d="M213 397 L211 479 M247 397 L249 479" stroke={data.accent} strokeWidth="5" strokeLinecap="round" />
                <circle cx="211" cy="482" r="5" fill={data.accent} />
                <circle cx="249" cy="482" r="5" fill={data.accent} />
                <path d="M181 533 Q230 548 279 533 L286 573 Q230 593 174 573 Z" fill={data.topShadow} stroke={OUTLINE} strokeWidth="6" strokeLinejoin="round" />
                <path d="M190 549 Q230 560 270 549" fill="none" stroke={data.accent} strokeWidth="4" opacity="0.8" />
              </g>
            )}
            {data.outfit === 'overshirt' && (
              <g>
                <path d="M163 373 L205 363 L230 398 L219 619 L157 611 L145 570 Z" fill={data.topShadow} opacity="0.92" stroke={OUTLINE} strokeWidth="6" strokeLinejoin="round" />
                <path d="M297 373 L255 363 L230 398 L241 619 L303 611 L315 570 Z" fill={data.topShadow} opacity="0.92" stroke={OUTLINE} strokeWidth="6" strokeLinejoin="round" />
                <path d="M205 363 L230 398 L255 363 L244 425 L230 437 L216 425 Z" fill={data.accent} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
                <path d="M176 449 L202 452 L200 484 L173 481 Z M258 452 L285 449 L287 481 L260 484 Z" fill={data.top} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
                <path d="M230 437 L230 610" stroke={data.accent} strokeWidth="4" opacity="0.8" />
              </g>
            )}
            {data.outfit === 'track' && (
              <g>
                <path d="M174 366 Q185 362 198 359 L210 419 L198 599 L167 608 L150 568 Z" fill={data.topShadow} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
                <path d="M286 366 Q275 362 262 359 L250 419 L262 599 L293 608 L310 568 Z" fill={data.topShadow} stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
                <path d="M184 372 L196 374 L206 590 L194 594 Z M276 372 L264 374 L254 590 L266 594 Z" fill={data.accent} />
                <path d="M211 393 Q230 411 249 393" fill="none" stroke={data.accent} strokeWidth="6" strokeLinecap="round" />
                {data.bodyBuild === 'soft' && (
                  <g id={characterId + '-soft-build-contours'} fill="none" strokeLinecap="round">
                    <path d="M159 571 Q230 597 301 571" stroke={data.topShadow} strokeWidth="5" opacity="0.35" />
                    <path d="M158 606 Q230 636 302 606" stroke="#F2A087" strokeWidth="5" opacity="0.54" />
                  </g>
                )}
              </g>
            )}
            {data.outfit === 'knit' && (
              <g>
                <path d="M194 356 Q230 386 266 356 L258 390 Q230 412 202 390 Z" fill={data.topShadow} stroke={OUTLINE} strokeWidth="5" />
                <path d="M171 473 Q230 488 289 473 M164 523 Q230 540 296 523" fill="none" stroke={data.topShadow} strokeWidth="5" opacity="0.7" />
                <path d="M220 414 L220 610 M240 414 L240 610" fill="none" stroke={data.accent} strokeWidth="3" opacity="0.7" />
                <path d="M211 456 Q230 465 249 456" fill="none" stroke={data.accent} strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
            {data.outfit === 'bomber' && (
              <g>
                <path d="M180 362 Q191 354 205 351 L230 389 L255 351 Q269 354 280 362 L268 418 L262 607 Q230 621 198 607 L192 418 Z" fill={data.topShadow} opacity="0.9" stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
                <path d="M205 351 Q230 370 255 351 L245 388 L230 402 L215 388 Z" fill={data.accent} stroke={OUTLINE} strokeWidth="5" />
                <path d="M230 402 L230 603" stroke={data.accent} strokeWidth="4" />
                <path d="M199 594 Q230 606 261 594 M194 400 Q205 405 215 400 M245 400 Q255 405 266 400" fill="none" stroke={data.accent} strokeWidth="5" strokeLinecap="round" />
              </g>
            )}
            <path d="M162 612 Q230 634 298 612" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.2" />
            {drawSleeve('right')}
          </g>

          <g transform={headScale}>
            <path d="M164 211 Q151 210 151 229 Q151 249 170 253 L175 238 Z M296 211 Q309 210 309 229 Q309 249 290 253 L285 238 Z" fill={data.skin} stroke={OUTLINE} strokeWidth="7" />
            <path d="M166 186 C166 137 192 108 230 108 C270 108 295 138 295 188 L289 251 C284 299 264 328 230 332 C196 328 176 299 171 251 Z" fill={'url(#' + characterId + '-skin)'} stroke={OUTLINE} strokeWidth="9" strokeLinejoin="round" />
            <path d="M177 248 Q190 256 202 249 M258 249 Q271 256 283 248" fill="none" stroke={data.skinShadow} strokeWidth="4" opacity="0.7" />
            {data.acne && (
              <g id={characterId + '-acne-details'} opacity={1 - progressRatio * 0.35}>
                {[
                  {x: 181, y: 221, r: 3.2}, {x: 189, y: 251, r: 3.7}, {x: 198, y: 274, r: 3.1},
                  {x: 279, y: 221, r: 3.2}, {x: 271, y: 251, r: 3.7}, {x: 262, y: 274, r: 3.1},
                  {x: 219, y: 303, r: 2.8}, {x: 243, y: 301, r: 2.8},
                ].map((spot, index) => (
                  <g key={index}>
                    <circle cx={spot.x} cy={spot.y} r={spot.r + 1.5} fill="#D67E74" opacity="0.34" />
                    <circle cx={spot.x} cy={spot.y} r={spot.r} fill="#B85B5B" opacity="0.78" />
                    <circle cx={spot.x - 0.7} cy={spot.y - 0.8} r={spot.r * 0.35} fill="#F6C2A7" opacity="0.92" />
                  </g>
                ))}
              </g>
            )}
            <g transform={'translate(0 230) scale(1 ' + eyeScale + ') translate(0 -230)'}>
              <ellipse cx="204" cy="225" rx="12" ry="16" fill="#FFF9F0" />
              <ellipse cx="256" cy="225" rx="12" ry="16" fill="#FFF9F0" />
              <ellipse cx={204 + Math.sin(frame * 0.025) * 1.5} cy="228" rx="5.5" ry="8" fill="#302A39" />
              <ellipse cx={256 + Math.sin(frame * 0.025) * 1.5} cy="228" rx="5.5" ry="8" fill="#302A39" />
              <circle cx={206 + Math.sin(frame * 0.025) * 1.5} cy="225" r="2" fill="#FFFFFF" />
              <circle cx={258 + Math.sin(frame * 0.025) * 1.5} cy="225" r="2" fill="#FFFFFF" />
            </g>
            <path d="M190 201 Q204 194 216 200 M244 200 Q257 194 270 201" fill="none" stroke={data.hair} strokeWidth="7" strokeLinecap="round" />
            <path d="M230 235 Q226 253 232 260" fill="none" stroke={data.skinShadow} strokeWidth="5" strokeLinecap="round" />
            <path d={'M210 278 Q230 ' + (286 + smile) + ' 250 278'} fill="none" stroke="#8D4E55" strokeWidth="6" strokeLinecap="round" />
            <path d="M213 281 Q230 286 247 281" fill="none" stroke="#FFF5E8" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
            <path d="M186 263 Q197 270 204 265 M256 265 Q263 270 274 263" fill="none" stroke="#D87D77" strokeWidth="5" strokeLinecap="round" opacity="0.28" />
            {data.freckles && (
              <g fill={data.skinShadow} opacity="0.72">
                <circle cx="188" cy="258" r="2.4" /><circle cx="197" cy="261" r="2.2" /><circle cx="205" cy="258" r="2.2" />
                <circle cx="255" cy="258" r="2.2" /><circle cx="263" cy="261" r="2.2" /><circle cx="272" cy="258" r="2.4" />
              </g>
            )}
            {data.glasses && (
              <g fill="none" stroke={OUTLINE} strokeWidth="5">
                <rect x="185" y="208" width="39" height="34" rx="11" />
                <rect x="236" y="208" width="39" height="34" rx="11" />
                <path d="M224 220 Q230 216 236 220 M185 218 L177 214 M275 218 L283 214" />
              </g>
            )}
            {data.hairStyle === 'waves' && (
              <g>
                <path d="M159 199 C151 163 160 132 187 116 C210 98 245 103 266 112 C292 123 304 152 299 191 L286 182 Q278 161 263 154 Q251 178 227 177 Q204 177 190 162 Q181 186 164 201 Z" fill={data.hair} stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round" />
                <path d="M179 141 Q202 112 226 125 M230 120 Q260 111 280 137" fill="none" stroke="#806070" strokeWidth="5" strokeLinecap="round" opacity="0.42" />
              </g>
            )}
            {data.hairStyle === 'curls' && (
              <g fill={data.hair} stroke={OUTLINE} strokeWidth="6" strokeLinejoin="round">
                <path d="M160 198 C153 164 168 132 197 117 Q230 95 262 112 Q295 128 300 194 L283 183 Q264 168 246 176 Q224 182 203 170 Q182 184 160 198 Z" />
                <circle cx="174" cy="141" r="16" /><circle cx="196" cy="121" r="17" /><circle cx="221" cy="113" r="16" />
                <circle cx="247" cy="116" r="17" /><circle cx="273" cy="131" r="16" /><circle cx="289" cy="154" r="15" />
              </g>
            )}
            {data.hairStyle === 'crop' && (
              <g>
                <path d="M160 199 C153 168 163 137 188 119 Q211 104 234 108 Q272 104 291 136 Q300 155 296 189 L281 178 Q270 164 255 167 L240 177 Q222 170 210 163 Q190 179 160 199 Z" fill={data.hair} stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round" />
                <path d="M180 139 Q202 119 220 125 M239 121 Q260 119 274 135" fill="none" stroke="#776176" strokeWidth="4" strokeLinecap="round" opacity="0.38" />
              </g>
            )}
            {data.hairStyle === 'sweep' && (
              <g>
                <path d="M158 201 C150 170 161 133 187 116 Q219 94 254 108 Q294 121 302 163 Q305 183 295 198 L280 184 Q272 167 254 160 Q235 177 208 174 Q182 173 158 201 Z" fill={data.hair} stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round" />
                <path d="M178 144 Q214 102 265 128 Q245 127 224 146 Q201 163 178 160" fill="#51404C" stroke={OUTLINE} strokeWidth="5" strokeLinejoin="round" />
              </g>
            )}
            {data.hairStyle === 'beanie' && (
              <g>
                <path d="M166 185 C169 145 187 116 230 112 C269 109 291 137 294 182 L278 180 Q262 164 246 167 Q220 179 198 169 Q181 178 166 185 Z" fill={data.hair} stroke={OUTLINE} strokeWidth="7" strokeLinejoin="round" />
                <path d="M158 151 Q165 112 202 99 Q238 85 273 101 Q301 117 305 151 L292 168 Q230 154 169 170 Z" fill={data.top} stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round" />
                <path d="M164 151 Q230 135 299 151 L300 170 Q232 154 163 173 Z" fill={data.topShadow} stroke={OUTLINE} strokeWidth="5" />
                <path d="M205 109 Q230 98 255 108" fill="none" stroke={data.accent} strokeWidth="5" strokeLinecap="round" />
              </g>
            )}
            {data.outfit === 'hoodie' && <path d="M183 337 Q230 361 277 337" fill="none" stroke={data.topShadow} strokeWidth="8" strokeLinecap="round" />}
          </g>
        </g>
      </g>
    </svg>
  );
};


