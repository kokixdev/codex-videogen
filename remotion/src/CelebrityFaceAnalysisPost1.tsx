import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from 'remotion';

const W = 720;
const H = 1280;
const PAPER = '#000000';
const INK = '#f3f5f2';
const BLUE = '#79aefb';
const HAIRLINE = '#283b54';
const MUTED = '#a4aea8';
const CARD = 'rgba(25, 43, 65, 0.40)';
const CARD_EDGE = 'rgba(177, 211, 255, 0.52)';
const ACCENT_TEXT = '#081629';
const PORTRAIT = 'celebrity-face-analysis-post1/portrait-clean-full-body.png';
const AVATAR_SPRITE = 'celebrity-face-analysis-post1/cta-avatars-source-crop.png';
const CHART_SPRITE = 'celebrity-face-analysis-post1/jaw-comparison-source-crop.png';

const avatarCenter = (index: number) => ({
  x: (index < 14 ? index : index - 14) * 43.1 + 30,
  y: index < 14 ? 65 : 117,
});

const SpriteFace = ({index, size = 38, style = {}}: {index: number; size?: number; style?: React.CSSProperties}) => {
  const point = avatarCenter(index % 29);
  const scale = size / 37;
  return (
    <div style={{
      width: size, height: size, flex: '0 0 auto', borderRadius: '50%',
      backgroundColor: '#182337', backgroundImage: `url(${staticFile(AVATAR_SPRITE)})`,
      backgroundSize: `${660 * scale}px ${151 * scale}px`,
      backgroundPosition: `${size / 2 - point.x * scale}px ${size / 2 - point.y * scale}px`,
      backgroundRepeat: 'no-repeat', border: '1px solid #d9e0db',
      boxShadow: '0 2px 7px rgba(0,0,0,.35)', boxSizing: 'border-box', ...style,
    }} />
  );
};

const chartFaceCenters = [
  {x: 218, y: 91}, {x: 285, y: 91}, {x: 446, y: 91}, {x: 197, y: 143},
  {x: 274, y: 143}, {x: 357, y: 143}, {x: 430, y: 143}, {x: 195, y: 198},
  {x: 256, y: 198}, {x: 341, y: 198}, {x: 423, y: 198}, {x: 470, y: 179},
];

const ChartSpriteFace = ({index, size}: {index: number; size: number}) => {
  const point = chartFaceCenters[index];
  const scale = size / (index === 11 ? 76 : 42);
  return <div style={{width: size, height: size, borderRadius: '50%', overflow: 'hidden',
    backgroundImage: `url(${staticFile(CHART_SPRITE)})`, backgroundSize: `${610*scale}px ${255*scale}px`,
    backgroundPosition: `${size/2-point.x*scale}px ${size/2-point.y*scale}px`, backgroundRepeat: 'no-repeat',
    border: index === 11 ? `2px solid ${BLUE}` : '1.5px solid #e4e8e5',
    boxShadow: '0 2px 8px rgba(0,0,0,.35)', boxSizing: 'border-box'}} />;
};

const AvatarGrid = ({opacity = 1}: {opacity?: number}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 709, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, opacity, zIndex: 4}}>
    <div style={{fontFamily: 'Courier New,monospace', fontSize: 9, letterSpacing: 2.1, color: MUTED}}>29 FACES MEASURED SO FAR</div>
    <div style={{display: 'flex', gap: 5, alignItems: 'center'}}>
      {Array.from({length: 14}, (_, index) => <SpriteFace key={`top-${index}`} index={index} size={35} />)}
      <div style={{width: 35, height: 35, borderRadius: '50%', border: `1px solid ${BLUE}`, color: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial,sans-serif', fontSize: 25, lineHeight: 1}}>+</div>
    </div>
    <div style={{display: 'flex', gap: 5, alignItems: 'center'}}>
      {Array.from({length: 15}, (_, index) => <SpriteFace key={`bottom-${index}`} index={index + 14} size={35} />)}
    </div>
  </div>
);

const CAPTIONS: Array<{start: number; end: number; text: string}> = [
  {start: 3, end: 27, text: 'We tried to scan'},
  {start: 30, end: 87, text: 'Jason Momoa’s face'},
  {start: 87, end: 108, text: 'The beard got in'},
  {start: 108, end: 144, text: 'the way'},
  {start: 144, end: 174, text: 'That turned out to'},
  {start: 174, end: 207, text: 'be the answer'},
  {start: 180, end: 207, text: 'His jaw measures'},
  {start: 210, end: 270, text: '85% as wide as his'},
  {start: 270, end: 300, text: 'cheekbones'},
  {start: 300, end: 330, text: 'That ties Henry'},
  {start: 330, end: 345, text: 'Cavill for the'},
  {start: 345, end: 384, text: 'widest jaw we’ve'},
  {start: 387, end: 405, text: 'measured'},
  {start: 405, end: 432, text: 'But the scanner'},
  {start: 432, end: 462, text: 'can’t tell where'},
  {start: 462, end: 492, text: 'the jaw ends and'},
  {start: 492, end: 528, text: 'the beard begins'},
  {start: 528, end: 552, text: 'Neither can anyone'},
  {start: 552, end: 579, text: 'else'},
  {start: 579, end: 612, text: 'The beard is'},
  {start: 612, end: 645, text: 'drawing the jaw'},
  {start: 645, end: 663, text: 'The eyes are all'},
  {start: 675, end: 705, text: 'him'},
  {start: 705, end: 732, text: 'They tilt up about'},
  {start: 732, end: 765, text: 'five degrees'},
  {start: 765, end: 783, text: 'the highest of any'},
  {start: 795, end: 828, text: 'man we’ve measured'},
  {start: 840, end: 870, text: 'Add a heavy brow'},
  {start: 870, end: 900, text: 'ridge and you get'},
  {start: 900, end: 927, text: 'the look he’s known'},
  {start: 927, end: 945, text: 'for'},
  {start: 945, end: 984, text: 'Intense then'},
  {start: 984, end: 1035, text: 'suddenly laughing'},
  {start: 1035, end: 1062, text: 'And the beard does'},
  {start: 1062, end: 1107, text: 'more than shape'},
  {start: 1107, end: 1152, text: 'A 2013 study showed'},
  {start: 1152, end: 1185, text: 'women the same men'},
  {start: 1185, end: 1203, text: 'clean shaven'},
  {start: 1203, end: 1233, text: 'with stubble and'},
  {start: 1233, end: 1305, text: 'with full beards'},
  {start: 1305, end: 1320, text: 'Full beards were'},
  {start: 1320, end: 1350, text: 'rated highest for'},
  {start: 1350, end: 1389, text: 'looking healthy'},
  {start: 1392, end: 1407, text: 'and for looking'},
  {start: 1407, end: 1455, text: 'like a good father'},
  {start: 1455, end: 1500, text: 'So yes'},
  {start: 1500, end: 1530, text: 'Aquaman tests well'},
  {start: 1530, end: 1572, text: 'as a dad'},
  {start: 1572, end: 1617, text: 'The bones are his'},
  {start: 1620, end: 1638, text: 'The beard shape'},
  {start: 1650, end: 1677, text: 'the brows and the'},
  {start: 1680, end: 1734, text: 'skin are habits'},
  {start: 1734, end: 1752, text: 'If you want your'},
  {start: 1752, end: 1800, text: 'own 468 point'},
  {start: 1800, end: 1845, text: 'facial scan in 30'},
  {start: 1845, end: 1884, text: 'seconds download'},
  {start: 1875, end: 1965, text: 'Potential AI measured your face like that.'},
];

const cap = (v: number, a: number, b: number, outA: number, outB: number) =>
  interpolate(v, [a, b], [outA, outB], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const smoothstep = (v: number, a: number, b: number) => {
  const t = cap(v, a, b, 0, 1);
  return t * t * (3 - 2 * t);
};

const introZoom = (frame: number) => 1 + 1.6 * smoothstep(frame, 48, 108);

const Paper = () => (
  <AbsoluteFill
    style={{
      backgroundColor: PAPER,
      backgroundImage:
        'radial-gradient(circle, rgba(121,174,251,0.075) 0.55px, transparent 0.8px)',
      backgroundSize: '11px 11px',
      backgroundPosition: '3px 4px',
    }}
  >
    <AbsoluteFill style={{backgroundColor: 'rgba(0,0,0,0.18)'}} />
  </AbsoluteFill>
);


const Caption = ({frame}: {frame: number}) => {
  const item = CAPTIONS.find((c) => frame >= c.start && frame < c.end);
  if (!item) return null;
  const fadeIn = smoothstep(frame, item.start - 5, item.start) * (1 - smoothstep(frame, item.end - 5, item.end));
  const blue = /85%|widest|measured|beard|jaw|5\\.4|healthy|father|468|Potential AI|measure/.test(item.text);
  return (
    <div style={{position: 'absolute', left: 36, right: 36, top: frame >= 414 && frame < 1034 ? 1100 : 1000, height: 90,
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      opacity: fadeIn, transform: 'translateY(' + cap(frame, item.start - 5, item.start, 12, 0) + 'px)',
      fontFamily: 'Arial, sans-serif', fontSize: item.text.length > 32 ? 31 : 34, fontWeight: 700,
      letterSpacing: -0.6, textAlign: 'center', color: INK, zIndex: 30}}>
      <span style={{color: blue ? BLUE : INK}}>{item.text.split(' ').slice(0, Math.max(1, item.text.split(' ').length - 1)).join(' ')}</span>
      <span style={{marginLeft: 6, color: blue ? INK : BLUE}}>{item.text.split(' ').slice(-1)[0]}</span>
    </div>
  );
};

const Portrait = ({frame, top = 295, width = 540, height = 635, zoom = 1, focusY = 50, opacity = 1, fit = 'contain', clipTop = top, clipWidth = width, clipHeight = height, overlay}: {
  frame: number; top?: number; width?: number; height?: number; zoom?: number; focusY?: number; opacity?: number;
  fit?: 'contain' | 'cover'; clipTop?: number; clipWidth?: number; clipHeight?: number; overlay?: React.ReactNode;
}) => {
  const p = spring({frame: Math.max(0, frame - 5), fps: 30, config: {damping: 18, stiffness: 90}});
  const scale = (0.94 + p * 0.06) * zoom;
  const portraitScale = fit === 'cover' ? Math.max(width / 1024, height / 1536) : Math.min(width / 1024, height / 1536);
  const paintedWidth = 1024 * portraitScale;
  const paintedHeight = 1536 * portraitScale;
  const paintedLeft = (width - paintedWidth) / 2;
  const paintedTop = (height - paintedHeight) * 0.1;
  return (
    <div style={{position: 'absolute', left: '50%', top: clipTop, width: clipWidth, height: clipHeight,
      transform: 'translateX(-50%)', opacity, overflow: 'hidden', zIndex: 2}}>
      <div style={{position: 'absolute', left: '50%', top: 0, width, height,
        transform: 'translateX(-50%) translateY(' + (top - clipTop) + 'px) scale(' + scale + ')',
        transformOrigin: '50% ' + focusY + '%'}}>
        <Img src={staticFile(PORTRAIT)} style={{width: '100%', height: '100%', objectFit: fit,
          objectPosition: '50% 10%'}} />
        {overlay && <svg viewBox="0 0 1024 1536" preserveAspectRatio="none"
          style={{position: 'absolute', left: paintedLeft, top: paintedTop, width: paintedWidth, height: paintedHeight,
            overflow: 'visible', pointerEvents: 'none'}}>{overlay}</svg>}
      </div>
    </div>
  );
};

const MetricTag = ({x, y, label, value, opacity = 1}: {x: number; y: number; label: string; value: string; opacity?: number}) => (
  <div style={{position: 'absolute', left: x, top: y, zIndex: 8, width: 142,
      border: `1px solid ${CARD_EDGE}`, borderRadius: 16, background: CARD, backdropFilter: 'blur(20px) saturate(145%)', WebkitBackdropFilter: 'blur(20px) saturate(145%)', opacity,
    backgroundImage: 'linear-gradient(145deg, rgba(142,190,255,.19), rgba(14,29,48,.08) 58%, rgba(4,11,20,.15))',
    padding: '10px 13px', boxShadow: '0 12px 32px rgba(0,0,0,.42), inset 0 1px 0 rgba(225,240,255,.12)'}}>
      <div style={{fontFamily: 'Courier New,monospace', fontSize: 12, letterSpacing: 1.6, color: MUTED}}>{label}</div>
    <div style={{fontFamily: 'Arial,sans-serif', fontSize: 21, lineHeight: 1.2, fontWeight: 700, color: INK}}>{value}</div>
  </div>
);

const Opening = ({frame}: {frame: number}) => {
  const titleIn = 1 - smoothstep(frame, 35, 48);
  return (
    <>
      <div style={{position: 'absolute', top: 180, left: 55, right: 55, textAlign: 'center',
        opacity: titleIn, zIndex: 10, color: INK}}>
        <div style={{fontFamily: 'Georgia,serif', fontSize: 64, lineHeight: 1.02, letterSpacing: -3}}>
          Jason Momoa’s beard<br />beat our <i style={{color: BLUE, fontWeight: 400}}>scanner.</i>
        </div>
      </div>
      <Portrait frame={frame} top={365} width={558} height={624} focusY={16} clipTop={165} clipWidth={W} clipHeight={845} />
      <MetricTag x={552} y={542} label="EYE TILT" value="5.4°" opacity={1-smoothstep(frame,38,48)} />
      <MetricTag x={508} y={866} label="JAW / CHEEKS" value="85%" opacity={1-smoothstep(frame,38,48)} />
      <div style={{position: 'absolute', left: 47, top: 560, writingMode: 'vertical-rl',
        transform: 'rotate(180deg)', fontFamily: 'Courier New,monospace', fontSize: 9,
        letterSpacing: 2, color: MUTED, opacity: 1-smoothstep(frame,38,48)}}>PHOTO · GAGE SKIDMORE · CC BY-SA 2.0</div>
    </>
  );
};

const JawChart = ({frame}: {frame: number}) => {
  const face = 1 - smoothstep(frame, 307, 327);
  const chartOpacity = smoothstep(frame, 307, 327);
  const axisY = 704;
  const xFor = (value: number) => 82 + (value - 76) * 54.5;
  const points = [
    {index: 0, value: 78.7, y: 538, size: 38},
    {index: 1, value: 80.0, y: 538, size: 38},
    {index: 2, value: 83.2, y: 538, size: 38},
    {index: 3, value: 79.3, y: 590, size: 38},
    {index: 4, value: 80.8, y: 590, size: 38},
    {index: 5, value: 82.4, y: 590, size: 38},
    {index: 6, value: 83.8, y: 590, size: 38},
    {index: 7, value: 79.2, y: 646, size: 38},
    {index: 8, value: 80.4, y: 646, size: 38},
    {index: 9, value: 82.0, y: 646, size: 38},
    {index: 10, value: 83.6, y: 646, size: 38},
    {index: 11, value: 84.8, y: 640, size: 52},
  ];
  return (
    <>
      <div style={{position: 'absolute', top: 180, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 8, opacity: chartOpacity}}>
        <div style={{border: `1px solid ${CARD_EDGE}`, borderRadius: 24, padding: '7px 18px',
          fontFamily: 'Courier New,monospace', letterSpacing: 2, fontSize: 14, color: INK, background: CARD, backdropFilter: 'blur(20px) saturate(145%)', WebkitBackdropFilter: 'blur(20px) saturate(145%)', backgroundImage: 'linear-gradient(145deg, rgba(142,190,255,.19), rgba(14,29,48,.08))', boxShadow: '0 10px 28px rgba(0,0,0,.34), inset 0 1px 0 rgba(225,240,255,.12)'}}>
          <b style={{background: BLUE, color: ACCENT_TEXT, borderRadius: '50%', padding: '4px 7px', marginRight: 12}}>01</b>
          JAW VS CHEEKBONES
        </div>
      </div>
      {frame < 330 && <Portrait frame={frame} top={365} width={558} height={624} zoom={introZoom(frame)} focusY={16} opacity={face} clipTop={165} clipWidth={W} clipHeight={845} />}
      <div style={{position: 'absolute', inset: 0, opacity: chartOpacity, zIndex: 6}}>
        <svg style={{position: 'absolute', inset: 0, width: W, height: H}} viewBox="0 0 720 1280">
          <path d={`M82 ${axisY} H627`} stroke={INK} strokeWidth="1.5" fill="none" opacity=".9" />
          {Array.from({length: 11}, (_, i) => {
            const x = xFor(76 + i);
            return <g key={i}>
              <path d={`M${x} ${axisY-7} V${axisY+2}`} stroke={INK} strokeWidth="1.2" />
              <text x={x} y={axisY+24} textAnchor="middle" fill={MUTED} fontSize="11" fontFamily="Courier New">{76+i}</text>
            </g>;
          })}
          {points.map((point) => {
            const reveal = cap(frame, 307 + point.index * 1.15, 314 + point.index * 1.15, 0, 1);
            return <line key={`stem-${point.index}`} x1={xFor(point.value)} y1={point.y+point.size/2-3}
              x2={xFor(point.value)} y2={axisY} stroke={BLUE} strokeWidth="1" opacity={0.22*reveal} />;
          })}
          <circle cx={xFor(84.8)} cy={axisY} r="5" fill={BLUE} />
        </svg>
        {points.map((point) => {
          const reveal = cap(frame, 307 + point.index * 1.15, 314 + point.index * 1.15, 0, 1);
          return <div key={point.index} style={{position: 'absolute', left: xFor(point.value)-point.size/2,
            top: point.y-point.size/2, opacity: reveal, transform: `scale(${0.86+0.14*reveal})`,
            transformOrigin: 'center', zIndex: point.index===11 ? 4 : 2}}>
            <ChartSpriteFace index={point.index} size={point.size} />
          </div>;
        })}
        <div style={{position: 'absolute', left: 350, top: 552, opacity: cap(frame, 311, 322, 0, 1),
          background: '#3978c6', color: '#f4f7f4', borderRadius: 18, padding: '7px 16px',
          fontFamily: 'Courier New,monospace', fontSize: 11, letterSpacing: 1.2, whiteSpace: 'nowrap', zIndex: 5}}>
          TIED WIDEST · WITH HENRY CAVILL
        </div>
      </div>
    </>
  );
};

const FaceSketch = ({beard, label, frame, dotsProgress = 0, focus = 0}: {
  beard: number; label: string; frame: number; dotsProgress?: number; focus?: number;
}) => {
  const draw = smoothstep(frame, 8, 32);
  const dotCount = beard * 25;
  const dots = Array.from({length: 84}, (_, i) => ({
    x: 25 + ((i*37) % 70), y: 88 + ((i*29) % 49), r: 0.55 + ((i*11)%5)*0.14,
  })).filter((dot, i) => beard > 0 && i < dotCount && dot.y > 94 && dot.y < 131 &&
    Math.abs(dot.x-60) < 37 && !(dot.y < 105 && Math.abs(dot.x-60) < 16));
  return (
    <div style={{width: 148, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7,
      borderRadius: 16, background: `rgba(35,58,88,${0.04+focus*0.22})`,
      boxShadow: `0 0 0 1px rgba(121,174,251,${0.12+focus*0.55})`,
      transform: `scale(${1+focus*0.025})`, transformOrigin: 'center center'}}>
      <svg width="116" height="166" viewBox="0 0 120 166" aria-label={label} style={{opacity: 0.74+focus*0.26}}>
        <g style={{strokeDasharray: 230, strokeDashoffset: 230 * (1 - draw)}}>
        <path d="M20 29 Q25 9 59 10 Q95 9 101 31 L104 83 Q103 128 61 147 Q18 129 17 84 Z" fill="none" stroke="#d2d9d4" strokeWidth="1.4"/>
        <path d="M29 47 Q39 39 50 48 M70 48 Q81 39 92 47" fill="none" stroke="#d2d9d4" strokeWidth="1.3"/>
        <path d="M29 57 Q39 52 49 57 M71 57 Q82 52 92 57" fill="none" stroke="#d2d9d4" strokeWidth="1.2"/>
        <path d="M32 64 Q40 60 47 64 Q40 69 32 64 M73 64 Q81 60 89 64 Q81 69 73 64" fill="none" stroke="#d2d9d4" strokeWidth="1.1"/>
        <path d="M60 62 L57 87 Q60 91 66 88" fill="none" stroke="#d2d9d4" strokeWidth="1.1"/>
        <path d="M44 102 Q60 96 77 102 Q61 116 44 102 Z" fill="none" stroke="#d2d9d4" strokeWidth="1.1"/>
        <path d="M46 101 Q60 104 76 101" fill="none" stroke="#d2d9d4" strokeWidth=".8"/>
        <path d="M25 83 Q30 121 60 139 Q90 122 96 83" fill="none" stroke={beard===3 ? BLUE : '#7890ae'}
          strokeWidth={beard===3 ? 1.7 : 1} opacity={beard===3 ? .9*smoothstep(dotsProgress,.15,.8) : .55}/>
        </g>
        {dots.map((dot, i) => <circle key={i} cx={dot.x} cy={dot.y} r={dot.r} fill={BLUE}
          opacity={smoothstep(dotsProgress, (i/dotCount)-0.035, i/dotCount+0.035) * (beard===1 ? .62 : .78)}/>)}
      </svg>
      <div style={{fontFamily: 'Courier New,monospace', fontSize: 9, letterSpacing: 1.4,
        color: MUTED, opacity: 0.68+focus*0.32, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
};

const FaceVariantsRow = ({frame}: {frame: number}) => {
  const cleanFocus = smoothstep(frame, 151, 158) * (1-smoothstep(frame, 165, 171));
  const stubbleFocus = smoothstep(frame, 169, 176) * (1-smoothstep(frame, 188, 199));
  const fullFocus = smoothstep(frame, 199, 207) * (1-smoothstep(frame, 355, 367));
  return (
    <div style={{position: 'absolute', top: 338, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', zIndex: 5}}>
      <FaceSketch beard={0} label="CLEAN" frame={frame} focus={cleanFocus} />
      <FaceSketch beard={1} label="LIGHT STUBBLE" frame={frame} dotsProgress={smoothstep(frame, 169, 181)} focus={stubbleFocus} />
      <FaceSketch beard={2} label="HEAVY STUBBLE" frame={frame} dotsProgress={smoothstep(frame, 181, 196)} focus={stubbleFocus} />
      <FaceSketch beard={3} label="FULL BEARD" frame={frame} dotsProgress={smoothstep(frame, 199, 218)} focus={fullFocus} />
    </div>
  );
};

// Landmark coordinates measured on portrait-clean-full-body.png (1024 × 1536).
const BeardGuide = ({local, opacity}: {local: number; opacity: number}) => {
  const draw = smoothstep(local,28,74);
  return <g opacity={opacity*smoothstep(local,24,48)}>
    <path d="M355.8 263.6 C356.5 267.5 357.9 279.2 359.6 287.4 C361.2 295.7 363.0 304.3 365.7 313.0 C368.3 321.6 371.7 331.6 375.3 339.3 C378.7 347.0 383.0 353.5 386.9 359.1 C390.8 364.6 394.2 368.6 398.9 372.8 C403.5 376.8 409.8 380.5 414.9 383.4 C419.9 386.2 424.4 387.8 429.4 389.7 C434.3 391.6 439.3 393.4 444.7 394.6 C450.0 396.0 455.4 397.4 461.7 397.6 C468.1 398.0 475.8 397.6 482.8 396.8 C489.9 396.3 497.8 395.1 504.2 393.4 C510.8 391.8 516.3 389.4 522.0 387.0 C527.7 384.5 532.9 381.7 538.1 378.7 C543.3 375.7 547.9 372.9 553.2 368.8 C558.4 364.7 564.9 359.2 569.7 354.0 C574.5 348.7 578.0 343.6 581.5 337.1 C585.0 330.5 588.2 322.9 590.4 314.5 C592.4 306.2 593.5 295.8 593.9 286.7 C594.2 277.7 593.4 268.7 592.5 260.1 C591.7 251.5 589.3 239.6 588.6 235.5" fill="none" stroke={BLUE} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" opacity=".98"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
    <circle cx="355.8" cy="263.6" r={5*draw} fill={BLUE} opacity={draw}/><circle cx="482.8" cy="396.8" r={5*draw} fill={BLUE} opacity={draw}/><circle cx="588.6" cy="235.5" r={5*draw} fill={BLUE} opacity={draw}/>
  </g>;
};

const EyeGuide = ({local, opacity}: {local: number; opacity: number}) => {
  const draw = smoothstep(local,237,270);
  return <g opacity={opacity*smoothstep(local,237,248)}>
    <path d="M392.6 229.8 C394.1 228.9 398.7 225.4 401.3 224.2 C403.9 223.0 405.9 222.7 408.4 222.4 C410.9 222.1 413.5 221.9 416.3 222.2 C419.1 222.4 422.5 223.2 425.2 223.9 C427.9 224.6 430.6 225.8 432.4 226.6 C434.2 227.3 435.7 228.0 435.9 228.4 C436.1 228.8 434.9 228.8 433.7 229.0 C432.4 229.2 430.6 229.2 428.4 229.5 C426.2 229.8 423.3 230.5 420.7 231.0 C418.1 231.5 415.6 232.2 413.0 232.5 C410.4 232.8 407.3 233.1 405.2 233.1 C403.1 233.1 402.2 233.1 400.1 232.5 C398.0 231.9 393.9 230.2 392.6 229.8 Z" fill="none" stroke={BLUE} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
    <path d="M487.9 223.8 C488.4 223.4 489.4 222.2 490.9 221.1 C492.4 220.0 494.6 218.4 497.0 217.1 C499.4 215.8 502.5 214.3 505.2 213.5 C507.9 212.7 510.7 212.2 513.3 212.0 C515.8 211.8 517.5 211.5 520.5 212.1 C523.5 212.7 530.6 214.3 531.1 215.6 C531.6 216.9 525.9 218.8 523.8 219.7 C521.7 220.6 520.7 220.7 518.6 221.1 C516.5 221.5 513.8 222.0 511.2 222.3 C508.6 222.6 505.8 222.6 503.2 222.7 C500.6 222.8 497.8 222.8 495.7 223.0 C493.6 223.2 491.9 223.5 490.6 223.6 C489.3 223.7 488.3 223.8 487.9 223.8 Z" fill="none" stroke={BLUE} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
    <circle cx="392.6" cy="229.8" r={4.5*draw} fill={BLUE} opacity={draw}/><circle cx="435.9" cy="228.4" r={4.5*draw} fill={BLUE} opacity={draw}/>
    <circle cx="487.9" cy="223.8" r={4.5*draw} fill={BLUE} opacity={draw}/><circle cx="531.1" cy="215.6" r={4.5*draw} fill={BLUE} opacity={draw}/>
  </g>;
};

const BrowGuide = ({local, opacity}: {local: number; opacity: number}) => {
  const draw = smoothstep(local,435,467);
  return <g opacity={opacity*smoothstep(local,435,450)}>
    <path d="M366.6 208.8 C367.8 207.2 370.4 201.8 373.8 199.5 C377.2 197.2 381.8 195.2 387.3 194.7 C392.9 194.2 399.9 195.7 407.1 196.5 C414.3 197.3 425.5 197.1 430.3 199.7 C435.1 202.2 435.1 209.8 436.0 211.8" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
    <path d="M477.1 195.5 C480.9 194.2 492.4 190.0 499.7 187.8 C507.0 185.6 514.3 182.8 520.7 182.1 C527.1 181.4 533.1 182.3 538.1 183.8 C543.1 185.3 548.6 189.8 550.7 191.0" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
    <circle cx="366.6" cy="208.8" r={4.5*draw} fill={BLUE} opacity={draw}/><circle cx="436.0" cy="211.8" r={4.5*draw} fill={BLUE} opacity={draw}/>
    <circle cx="477.1" cy="195.5" r={4.5*draw} fill={BLUE} opacity={draw}/><circle cx="550.7" cy="191.0" r={4.5*draw} fill={BLUE} opacity={draw}/>
  </g>;
};

const FaceAnalysis = ({frame}: {frame: number}) => {
  const local = frame - 414;
  const beardProgress = smoothstep(local, 0, 186);
  const fade = local > 606 ? 1 - cap(local, 606, 620, 0, 1) : 1;
  const beardToEyes = smoothstep(local, 225, 245);
  const eyesToBrow = smoothstep(local, 420, 440);
  const beardLayer = 1 - beardToEyes;
  const eyesLayer = beardToEyes * (1 - eyesToBrow);
  const browLayer = eyesToBrow;
  const section = local < 237 ? 'THE BEARD' : local < 435 ? 'EYE TILT' : 'THE LOOK';
  return (
    <>
      <div style={{position:'absolute',top:182,left:0,right:0,textAlign:'center',
        fontFamily:'Courier New,monospace',fontSize:13,letterSpacing:2,color:BLUE,zIndex:10,opacity:fade}}>
        <span style={{border:`1px solid ${CARD_EDGE}`,borderRadius:18,padding:'7px 16px',background:CARD,
          backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',
          backgroundImage:'linear-gradient(145deg,rgba(142,190,255,.19),rgba(14,29,48,.09))'}}>◉ &nbsp;{section}</span>
      </div>
      <Portrait frame={frame} top={248} width={800} height={1200}
        zoom={1.10+0.14*beardProgress-0.06*beardToEyes} focusY={0} fit="contain"
        clipTop={235} clipWidth={W} clipHeight={1045}
        overlay={<g>
          <BeardGuide local={local} opacity={fade*beardLayer}/>
          <EyeGuide local={local} opacity={fade*eyesLayer}/>
          <BrowGuide local={local} opacity={fade*browLayer}/>
        </g>} />
      {eyesLayer > 0 && <>
        <div style={{position:'absolute',top:885,left:0,right:0,textAlign:'center',fontFamily:'Georgia,serif',zIndex:8,
          color:INK,fontSize:76,lineHeight:1,opacity:fade*eyesLayer*smoothstep(local,300,312)}}>5.4°</div>
        <div style={{position:'absolute',top:965,left:0,right:0,textAlign:'center',fontFamily:'Courier New,monospace',zIndex:8,
          color:MUTED,fontSize:10,letterSpacing:1.6,opacity:fade*eyesLayer*smoothstep(local,300,312)}}>OUTER CORNER VS INNER CORNER</div>
        <div style={{position:'absolute',top:992,left:0,right:0,textAlign:'center',fontFamily:'Courier New,monospace',zIndex:8,
          color:BLUE,fontSize:11,letterSpacing:1.6,opacity:fade*eyesLayer*smoothstep(local,351,363)}}>HIGHEST OF 14 MEN</div>
      </>}
      {browLayer > 0 && local >= 534 && local < 612 && <div style={{position:'absolute',top:900,left:0,right:0,textAlign:'center',zIndex:8,
        fontFamily:'Courier New,monospace',fontSize:11,letterSpacing:1.7,color:BLUE,opacity:fade*browLayer*smoothstep(local,534,546)*(1-smoothstep(local,600,612))}}>
        INTENSE, THEN SUDDENLY LAUGHING
      </div>}
    </>
  );
};

const Study = ({frame}: {frame: number}) => {
  const local = frame - 1034;
  const exitOpacity = 1-smoothstep(frame, 1443, 1458);
  const faceOpacity = smoothstep(local, 8, 22)*exitOpacity;
  const cardOpacity = cap(local, 30, 58, 0, 1)*exitOpacity;
  const portraitOpacity=1-smoothstep(local,0,24);
  return (
    <>
      {local<24&&<Portrait frame={frame} top={248} width={800} height={1200} zoom={1.18} focusY={0} opacity={portraitOpacity}
        fit="contain" clipTop={235} clipWidth={W} clipHeight={1045}/> }
      <div style={{opacity: faceOpacity}}><FaceVariantsRow frame={local} /></div>
      <div style={{position:'absolute',left:48,right:48,top:720,height:196,borderRadius:20,
        background:CARD,backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',backgroundImage:'linear-gradient(145deg,rgba(142,190,255,.19),rgba(14,29,48,.1))',boxShadow:'0 12px 34px rgba(0,0,0,.4),inset 0 1px 0 rgba(225,240,255,.1)',
        border:`1px solid ${CARD_EDGE}`,padding:'18px 26px',boxSizing:'border-box',
        opacity:cardOpacity,transform:'translateY('+cap(local,30,58,10,0)+'px)',zIndex:4}}>
        <div style={{fontFamily:'Courier New,monospace',fontSize:10,letterSpacing:1.7,
          color:ACCENT_TEXT,background:BLUE,borderRadius:12,padding:'5px 10px',display:'inline-block'}}>STUDY · 2013</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontFamily:'Georgia,serif',fontSize:27,color:INK}}>Dixon &amp; Brooks</div>
          <div style={{fontFamily:'Courier New,monospace',fontSize:10,color:MUTED,letterSpacing:1}}>EVOLUTION AND HUMAN BEHAVIOR</div>
        </div>
        <div style={{height:1,background:HAIRLINE,margin:'9px 0 10px'}}/>
        <div style={{fontFamily:'Arial,sans-serif',fontSize:18,lineHeight:1.38,color:'#dbe5f1'}}>
          <div style={{opacity:smoothstep(local,265,277)}}>Full beards were rated highest for looking healthy,</div>
          <div style={{opacity:smoothstep(local,349,362)}}>and for looking like a good father.</div>
        </div>
      </div>
    </>
  );
};

const DadSummary = ({frame, portraitOpacity = 1}: {frame: number; portraitOpacity?: number}) => {
  const local=frame-1455;
  const shrink=smoothstep(local,20,205);
  const card=smoothstep(local,42,66);
  const bonesReveal=smoothstep(local,117,129);
  const habitsReveal=smoothstep(local,165,177);
  const w=680-260*shrink;
  const h=740-260*shrink;
  const top=205-5*shrink;
  return (
    <>
      <Portrait frame={frame} top={top} width={w} height={h} opacity={portraitOpacity} />
      {local>=42&&local<230&&<div style={{position:'absolute',top:152,left:140,right:140,zIndex:12,
        textAlign:'center',transform:'rotate(-4deg)',background:CARD,backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',
        border:'1.5px solid '+BLUE,borderRadius:12,padding:'8px 10px',fontFamily:'Courier New,monospace',
        letterSpacing:2,fontSize:14,color:INK,opacity:cap(local,42,66,0,1)}}>
        TESTS WELL AS A DAD
        <small style={{display:'block',fontSize:8,letterSpacing:2,color:BLUE}}>AQUAMAN</small>
      </div>}
      <div style={{position:'absolute',left:48,right:48,top:667,
        minHeight:255,borderRadius:20,background:CARD,backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',
        border:`1px solid ${CARD_EDGE}`,backgroundImage:'linear-gradient(145deg,rgba(142,190,255,.19),rgba(14,29,48,.1))',boxShadow:'0 12px 34px rgba(0,0,0,.42),inset 0 1px 0 rgba(225,240,255,.11)',
        padding:'18px 22px',boxSizing:'border-box',display:'grid',gridTemplateColumns:'1fr 1fr',
        opacity:card,transform:'translateY('+(16*(1-card))+'px)',zIndex:10}}>
        <div style={{borderRight:'1px solid '+HAIRLINE,fontFamily:'Georgia,serif',fontSize:22,color:INK,lineHeight:1.4}}>
          <small style={{display:'block',fontFamily:'Courier New,monospace',fontSize:9,letterSpacing:1.5,
            background:'#1a2a40',borderRadius:10,width:60,textAlign:'center',color:MUTED}}>HIS</small>
          <span style={{opacity:bonesReveal}}>Bones<br/>Eye tilt</span>
        </div>
        <div style={{paddingLeft:22,fontFamily:'Georgia,serif',fontSize:20,color:BLUE,lineHeight:1.45}}>
            <small style={{display:'block',fontFamily:'Courier New,monospace',fontSize:9,letterSpacing:1.5,
            background:'#1a2a40',borderRadius:10,width:68,textAlign:'center',color:BLUE,opacity:habitsReveal}}>HABITS</small>
          <span style={{opacity:smoothstep(local,165,177)}}>• Beard shape</span><br/>
          <span style={{opacity:smoothstep(local,195,207)}}>• Brows</span><br/>
          <span style={{opacity:smoothstep(local,225,237)}}>• Skin</span>
        </div>
      </div>
    </>
  );
};

const WireframeFace = ({frame}: {frame: number}) => {
  const reveal = cap(frame, 0, 22, 0, 1);
  const sweepY = 24 + ((Math.max(0, frame) * 3.4) % 102);
  return (
  <svg width="244" height="200" viewBox="0 0 180 150" style={{display: 'block', margin: '0 auto', transform: 'translateY(18px)'}}>
    <g opacity={reveal}>
      <path d="M39 33 Q48 8 90 10 Q132 8 141 33 L136 87 Q129 126 90 139 Q51 126 44 87 Z" fill="none" stroke="#8abaff" strokeWidth="1.5"/>
      {Array.from({length: 7}, (_, i) => <path key={`h${i}`} d={`M${46-i*0.5} ${38+i*13} Q90 ${25+i*14} ${136+i*0.5} ${38+i*13}`} fill="none" stroke="#77a9e9" strokeWidth=".65" opacity=".7"/>)}
      {Array.from({length: 8}, (_, i) => <path key={`v${i}`} d={`M${52+i*10} 26 Q${42+i*11} 77 ${90+(i-3.5)*6} 135`} fill="none" stroke="#77a9e9" strokeWidth=".6" opacity=".58"/>)}
      {Array.from({length: 7}, (_, i) => <path key={`d${i}`} d={`M${48+i*12} 33 L${126-i*7} ${121-i*2}`} fill="none" stroke="#77a9e9" strokeWidth=".55" opacity=".5"/>)}
      <path d="M57 60 Q70 51 82 60 M98 60 Q110 51 123 60 M61 64 Q70 61 79 64 M102 64 Q111 61 120 64 M90 58 L86 85 L94 87 M72 104 Q90 96 108 104 Q90 116 72 104" fill="none" stroke="#789cd0" strokeWidth="1.1"/>
      {Array.from({length: 28}, (_, i) => <circle key={`n${i}`} cx={52+(i*31)%77} cy={37+(i*23)%83} r="1.2" fill="#6ea9ff" opacity={.75*reveal}/>)}
    </g>
    <path d={`M43 ${sweepY} H137`} fill="none" stroke="#b5d6ff" strokeWidth="1.2" opacity={0.84 * reveal} />
  </svg>
  );
};

const PhoneMockup = ({score, scanFrame}: {score: number; scanFrame: number}) => {
  const metrics = [
    ['EYE AREA', '7.1', 72], ['SYMMETRY', '8.2', 82], ['JAWLINE', '6.4', 64],
    ['SKIN', '6.8', 68], ['PROPORTIONS', '7.5', 75],
  ] as const;
  return (
    <div style={{position: 'absolute', left: 198, top: 310, width: 324, height: 660, opacity: 1,
      zIndex: 8, borderRadius: 43, background: '#111b2a', border: '7px solid #2a3a50',
      boxShadow: '0 20px 45px rgba(0,0,0,.65)', padding: 7, boxSizing: 'border-box'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 31, overflow: 'hidden',
        background: '#f1f0eb', color: '#1c211e', fontFamily: 'Arial,sans-serif'}}>
        <div style={{position: 'absolute', left: '50%', top: 6, transform: 'translateX(-50%)', width: 86, height: 17,
          borderRadius: 12, background: '#141715', zIndex: 3}} />
        <div style={{height: '100%', boxSizing: 'border-box', padding: '57px 18px 12px', display: 'flex', flexDirection: 'column'}}>
          <div style={{fontFamily: 'Courier New,monospace', fontSize: 8, letterSpacing: 2.5, color: '#718199'}}>SCAN</div>
          <div style={{fontFamily: 'Georgia,serif', fontSize: 25, lineHeight: 1.08, marginTop: 9}}>Your face, measured</div>
          <div style={{marginTop: 21, height: 268, flex: '0 0 268px', borderRadius: 12, background: '#e5edf7',
            boxSizing: 'border-box', paddingTop: 8, position: 'relative'}}>
            <WireframeFace frame={scanFrame} />
            <div style={{position: 'absolute', left: 12, right: 12, bottom: 7, display: 'flex', alignItems: 'end', justifyContent: 'space-between'}}>
              <span style={{fontFamily: 'Courier New,monospace', fontSize: 8, letterSpacing: 1.7, color: '#738199'}}>POINTS</span>
              <span style={{fontFamily: 'Georgia,serif', fontSize: 27, lineHeight: 1}}>{score}</span>
            </div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 4, flex: 1, marginTop: 7}}>
            {metrics.map(([label, value, width]) => <div key={label}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Courier New,monospace', fontSize: 8, letterSpacing: 1.3, color: '#52647d', lineHeight: '13px'}}>
                <span>{label}</span><span>{value}</span>
              </div>
              <div style={{height: 5, marginTop: 4, background: '#d3deec', borderRadius: 3}}>
                <div style={{height: 5, width: `${width}%`, borderRadius: 3, background: '#4f91ee'}} />
              </div>
            </div>)}
          </div>
          <div style={{height: 33, display: 'flex', justifyContent: 'space-around', alignItems: 'center',
            borderTop: '1px solid #d3deec', marginTop: 5, fontFamily: 'Arial,sans-serif', fontSize: 7, color: '#667991'}}>
            <span>○<br/>HOME</span><span>◌<br/>PROGRESS</span>
            <span style={{background: '#397fd4', color: 'white', borderRadius: 5, padding: '4px 8px'}}>◉<br/>SCAN</span><span>▤<br/>PROFILE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PhoneCTA = ({frame}: {frame: number}) => {
  const local=frame-1732;
  const reveal=cap(local,0,18,0,1);
  const badgeReveal=cap(local,45,65,0,1);
  const score=Math.min(468,402+Math.floor(Math.max(0,local-18)*1.32));
  return (
    <>
      <div style={{position:'absolute',top:204,left:0,right:0,textAlign:'center',
        fontFamily:'Courier New,monospace',fontSize:13,letterSpacing:3,color:MUTED,opacity:reveal,zIndex:4}}>
        YOUR OWN SCAN
      </div>
      <div style={{opacity: reveal}}><PhoneMockup score={score} scanFrame={local} /></div>
      <div style={{position:'absolute',left:40,top:428,width:169,height:116,borderRadius:18,
        border:`1.5px solid ${BLUE}`,background:CARD,backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',boxShadow:'0 4px 12px rgba(0,0,0,.5)',
        padding:'10px 16px',boxSizing:'border-box',zIndex:9,opacity:badgeReveal}}>
        <div style={{fontFamily:'Georgia,serif',fontSize:46,lineHeight:1,color:INK}}>{score}</div>
        <div style={{fontFamily:'Courier New,monospace',fontSize:12,letterSpacing:2,color:MUTED}}>POINTS</div>
      </div>
      {local>=102&&<div style={{position:'absolute',right:74,top:535,width:66,height:66,borderRadius:'50%',
        border:`1.5px solid ${BLUE}`,background:CARD,backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',display:'flex',alignItems:'center',
        justifyContent:'center',fontFamily:'Georgia,serif',fontSize:24,color:INK,zIndex:12}}>
        30<small style={{fontSize:10,marginLeft:1}}>s</small>
      </div>}
      {local>=178&&<div style={{position:'absolute',right:58,top:107,zIndex:22,display:'flex',alignItems:'center',
        gap:6,fontFamily:'Georgia,serif',fontSize:15,color:MUTED}}>
        <span style={{background:BLUE,color:ACCENT_TEXT,padding:'3px 5px',fontFamily:'Georgia,serif'}}>◈</span>Potential AI
      </div>}
    </>
  );
};

const Ending = ({frame}: {frame: number}) => {
  const local=frame-1921;
  const faces=cap(local,25,55,0,1);
  const titleReveal=(threshold:number)=>smoothstep(local,threshold,threshold+7);
  return (
    <>
      <div style={{position:'absolute',inset:0,opacity:1-cap(frame-1995,0,10,0,1)}}>
      <div style={{position:'absolute',top:322,left:'50%',transform:'translateX(-50%)',width:115,height:70,
        borderRadius:22,background:BLUE,display:'flex',alignItems:'center',justifyContent:'center',
        gap:9,boxShadow:'0 5px 12px rgba(48,86,142,.18)',opacity:cap(local,0,12,0,1),zIndex:5}}>
        <span style={{width:9,height:9,borderRadius:'50%',background:'white'}}/>
        <span style={{width:9,height:9,borderRadius:'50%',background:'white'}}/>
        <span style={{width:9,height:9,borderRadius:'50%',background:'white'}}/>
        <i style={{position:'absolute',left:25,bottom:-13,width:0,height:0,borderTop:'18px solid '+BLUE,
          borderRight:'14px solid transparent',transform:'rotate(7deg)'}}/>
      </div>
      <div style={{position:'absolute',top:470,left:55,right:55,textAlign:'center',
        fontFamily:'Georgia,serif',fontSize:46,lineHeight:1.06,color:INK,opacity:smoothstep(local,8,15)}}>
        Who should<span style={{opacity:titleReveal(27)}}> we</span>
        <i style={{color:BLUE,fontWeight:400,opacity:titleReveal(42)}}> measure</i>
        <span style={{opacity:titleReveal(57)}}><br/><i style={{color:BLUE,fontWeight:400}}>next?</i></span>
      </div>
      <div style={{opacity: faces, transform: `translateY(${cap(local,25,55,8,0)}px)`}}><AvatarGrid /></div>
      </div>
      {frame>=1995&&<div style={{position:'absolute',inset:0,background:PAPER,zIndex:20,
        opacity:cap(frame-1995,0,10,0,1)}}>
        <Opening frame={frame-1995} />
      </div>}
    </>
  );
};

export const CelebrityFaceAnalysisPost1: React.FC = () => {
  const frame=useCurrentFrame();
  const cheekUpperDraw=smoothstep(frame,207,225);
  const cheekLowerDraw=smoothstep(frame,213,231);
  const scene=frame<48?0:frame<307?1:frame<414?2:frame<1034?3:
    frame<1440?4:frame<1732?5:frame<1921?6:7;
  return (
    <AbsoluteFill style={{backgroundColor:PAPER,color:INK,overflow:'hidden'}}>
      <Paper />
      {scene===0&&<Opening frame={frame}/>}
      {scene===1&&<>
      <Portrait frame={frame} top={365} width={558} height={624} zoom={introZoom(frame)} focusY={16} clipTop={165} clipWidth={W} clipHeight={845}
        overlay={frame>=205&&frame<307&&<g opacity={smoothstep(frame,205,215)*(1-smoothstep(frame,295,307))}>
          <path d="M355.8 263.6 L588.6 235.5" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1-cheekUpperDraw}/>
          <path d="M386.9 359.1 L581.5 337.1" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1-cheekLowerDraw}/>
          <path d="M354.6 251.7 L357.0 275.5 M587.4 223.6 L589.8 247.4" fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1-cheekUpperDraw}/>
          <path d="M385.8 347.2 L388.0 371.0 M580.3 325.2 L582.7 349.0" fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1-cheekLowerDraw}/>
          <path d="M355.8 263.6 L386.9 359.1 M588.6 235.5 L581.5 337.1" fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="6 8"
            opacity={.65*Math.max(cheekUpperDraw,cheekLowerDraw)}/>
          <circle cx="355.8" cy="263.6" r={5*cheekUpperDraw} fill={BLUE} opacity={cheekUpperDraw}/>
          <circle cx="588.6" cy="235.5" r={5*cheekUpperDraw} fill={BLUE} opacity={cheekUpperDraw}/>
          <circle cx="386.9" cy="359.1" r={5*cheekLowerDraw} fill={BLUE} opacity={cheekLowerDraw}/>
          <circle cx="581.5" cy="337.1" r={5*cheekLowerDraw} fill={BLUE} opacity={cheekLowerDraw}/>
        </g>}/>
        {frame>=108&&frame<156&&<div style={{position:'absolute',inset:0,opacity:smoothstep(frame,108,118)*(1-smoothstep(frame,146,156))}}>
          <div style={{position:'absolute',left:210,top:226,width:300,height:120,boxSizing:'border-box',
            padding:'14px 18px',background:CARD,backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',backgroundImage:'linear-gradient(145deg,rgba(142,190,255,.19),rgba(14,29,48,.08))',border:'3px solid #5c8ed0',
            borderRadius:9,boxShadow:'0 6px 14px rgba(40,40,30,.14)',transform:'rotate(-4deg)',
            textAlign:'center',zIndex:11,color:INK}}>
            <div style={{fontFamily:'Courier New,monospace',fontSize:26,fontWeight:700,letterSpacing:2}}>SCAN ERROR</div>
            <div style={{fontFamily:'Courier New,monospace',fontSize:12,letterSpacing:2.2,marginTop:5}}>BEARD IN THE WAY</div>
          </div>
        </div>}
        {frame>=205&&frame<307&&<div style={{position:'absolute',inset:0,opacity:smoothstep(frame,205,215)*(1-smoothstep(frame,295,307))}}>
          <div style={{position:'absolute',top:180,left:0,right:0,textAlign:'center',zIndex:10,
            fontFamily:'Courier New,monospace',fontSize:14,letterSpacing:2,color:INK}}>
      <span style={{border:`1px solid ${CARD_EDGE}`,borderRadius:24,padding:'7px 18px',background:CARD,backdropFilter:'blur(20px) saturate(145%)',WebkitBackdropFilter:'blur(20px) saturate(145%)',backgroundImage:'linear-gradient(145deg,rgba(142,190,255,.19),rgba(14,29,48,.09))'}}>
        <b style={{background:BLUE,color:ACCENT_TEXT,borderRadius:'50%',padding:'4px 7px',marginRight:12}}>01</b>JAW VS CHEEKBONES
            </span>
          </div>
          <div style={{position:'absolute',left:0,right:0,top:775,textAlign:'center',zIndex:10,
            fontFamily:'Georgia,serif',fontSize:70,lineHeight:1,color:INK}}>
            {Math.round(interpolate(frame,[202,210],[66,85],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}))}<i style={{color:BLUE,fontSize:42}}>%</i>
          </div>
          <div style={{position:'absolute',left:0,right:0,top:850,textAlign:'center',zIndex:10,
            fontFamily:'Courier New,monospace',fontSize:11,letterSpacing:1.7,color:MUTED}}>
            JAW WIDTH ÷ CHEEKBONE WIDTH
          </div>
        </div>}
      </>}
      {scene===2&&frame<402&&<JawChart frame={frame}/>}
      {frame>=402&&frame<=414&&<>
        <div style={{position:'absolute',inset:0,opacity:1-smoothstep(frame,402,414)}}><JawChart frame={frame}/></div>
        <div style={{position:'absolute',inset:0,opacity:smoothstep(frame,402,414)}}><FaceAnalysis frame={frame}/></div>
      </>}
      {scene===3&&frame>414&&frame<1016&&<FaceAnalysis frame={frame}/>}
      {frame>=1016&&frame<1034&&<FaceAnalysis frame={frame}/>}
      {scene===4&&frame>=1034&&<Study frame={frame}/>}
      {frame>=1440&&frame<1470&&<>
        <Study frame={frame}/>
        <DadSummary frame={frame} portraitOpacity={smoothstep(frame,1443,1458)}/>
      </>}
      {scene===5&&frame>=1470&&<DadSummary frame={frame}/>}
      {scene===6&&frame<1918&&<>
        {frame<1750&&<div style={{position:'absolute',inset:0,zIndex:3,opacity:1-smoothstep(frame,1732,1750)}}><DadSummary frame={frame}/></div>}
        <PhoneCTA frame={frame}/>
      </>}
      {frame>=1918&&frame<=1946&&<>
        <div style={{position:'absolute',inset:0,opacity:1-smoothstep(frame,1918,1946)}}><PhoneCTA frame={frame}/></div>
        <div style={{position:'absolute',inset:0,opacity:smoothstep(frame,1918,1946)}}><Ending frame={frame}/></div>
      </>}
      {scene===7&&frame>1946&&<Ending frame={frame}/>}
      {frame<1995&&<Caption frame={frame}/>}
      <Audio src={staticFile('celebrity-face-analysis-post1/narration.wav')}/>
      <Audio src={staticFile('celebrity-face-analysis-post1/music.wav')} volume={0.65}/>
      <Audio src={staticFile('celebrity-face-analysis-post1/effects.wav')} volume={1}/>
    </AbsoluteFill>
  );
};



