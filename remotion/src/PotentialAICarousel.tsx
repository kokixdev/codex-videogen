import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';

const BrandHeader: React.FC = () => (
  <div style={{position: 'absolute', top: 160, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 26, lineHeight: 1.18, fontWeight: 600, letterSpacing: 2.1}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const BrandFooter: React.FC<{top?: number}> = ({top = 1740}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, textAlign: 'center'}}>
    POTENTIAL AI
  </div>
);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={staticFile('potential-ai-eye-bags/crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255, 253, 248, 0.16)'}} />
    {children}
  </AbsoluteFill>
);

const PaperFade: React.FC<{start: number; end: number}> = ({start, end}) => {
  const mask = `linear-gradient(to bottom, transparent 0%, transparent ${start}%, black ${end}%, black 100%)`;
  return <Img src={staticFile('potential-ai-eye-bags/crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', maskImage: mask, WebkitMaskImage: mask}} />;
};

const Arrow: React.FC<{left: number; top: number; width: number; height: number; color?: string}> = ({left, top, width, height, color = red}) => (
  <svg style={{position: 'absolute', left, top, width, height, overflow: 'visible'}} viewBox="0 0 260 120" aria-hidden="true">
    <path d="M12 104 C74 87, 125 42, 225 16" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" />
    <path d="M202 10 L235 13 L216 41" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CoverSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 238, left: 75, right: 75, textAlign: 'center', fontFamily: displayFont, fontWeight: 400, letterSpacing: 2, lineHeight: 1}}>
      <div style={{fontSize: 112}}>HOW TO</div>
      <div style={{marginTop: 48, fontSize: 112}}>ACTUALLY FIX</div>
      <div style={{marginTop: 48, color: red, fontSize: 112}}>EYE BAGS</div>
    </div>
    <div style={{position: 'absolute', top: 755, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, fontWeight: 800, lineHeight: 1.35}}>
      (One check shows if yours is<br />even fixable)
    </div>
    <Img src={staticFile('potential-ai-eye-bags/man-before.png')} style={{position: 'absolute', left: 105, top: 885, width: 870, height: 1160, objectFit: 'contain', objectPosition: 'center top'}} />
    <Arrow left={182} top={1318} width={205} height={96} />
    <BrandFooter top={1600} />
  </Paper>
);

const ComparisonSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 320, left: 68, width: 440, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 68, letterSpacing: 1}}>
      BEFORE
    </div>
    <div style={{position: 'absolute', top: 320, right: 68, width: 440, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 68, letterSpacing: 1}}>
      AFTER
    </div>
    <div style={{position: 'absolute', left: 539, top: 468, width: 2, height: 630, backgroundColor: '#292724'}} />
    <Img src={staticFile('potential-ai-eye-bags/man-before-color.png')} style={{position: 'absolute', left: 44, top: 470, width: 492, height: 656, objectFit: 'contain', objectPosition: 'center top'}} />
    <Img src={staticFile('potential-ai-eye-bags/man-after-color.png')} style={{position: 'absolute', left: 544, top: 470, width: 492, height: 656, objectFit: 'contain', objectPosition: 'center top'}} />
    <PaperFade start={50} end={59} />
    <div style={{position: 'absolute', top: 1272, left: 105, right: 185, textAlign: 'center', fontFamily: bodyFont, fontSize: 30, fontWeight: 900, fontStyle: 'italic', lineHeight: 1.35}}>
      SWIPE TO SEE WHAT’S<br />CAUSING YOUR EYE BAGS
    </div>
    <svg style={{position: 'absolute', top: 1314, right: 88, width: 105, height: 55}} viewBox="0 0 105 55" aria-hidden="true">
      <path d="M6 27 H84 M64 8 L85 27 L64 46" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <BrandFooter top={1688} />
  </Paper>
);

const EyeDiagram: React.FC<{kind: 'fluid' | 'fat'}> = ({kind}) => (
  <div style={{width: 440, height: 280, overflow: 'hidden'}}>
    <Img src={staticFile(`potential-ai-eye-bags/${kind}-eye-anatomy.png`)} alt={kind === 'fluid' ? 'Fluid-related under-eye anatomy' : 'Under-eye orbital fat anatomy'} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
  </div>
);

const CausesSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 258, left: 60, right: 60, textAlign: 'center', fontFamily: displayFont, fontSize: 80, lineHeight: 1.02, letterSpacing: 1}}>
      <div>WHAT CAUSES</div>
      <div style={{marginTop: 4, color: red}}>EYE BAGS?</div>
    </div>
    <div style={{position: 'absolute', top: 445, left: 78, width: 420, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 46, letterSpacing: 1}}>
      FLUID
    </div>
    <div style={{position: 'absolute', top: 445, right: 78, width: 420, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 46, letterSpacing: 1}}>
      FAT
    </div>
    <div style={{position: 'absolute', top: 502, left: 66}}><EyeDiagram kind="fluid" /></div>
    <div style={{position: 'absolute', top: 502, right: 66}}><EyeDiagram kind="fat" /></div>
    <div style={{position: 'absolute', top: 813, left: 92, width: 396, textAlign: 'center', fontFamily: bodyFont, fontSize: 26, fontWeight: 800, lineHeight: 1.42}}>
      The lower eyelid is very thin.<br />Fluid can collect overnight.<br />Salt, allergies, rubbing and poor sleep may add to it.
    </div>
    <div style={{position: 'absolute', top: 813, right: 92, width: 396, textAlign: 'center', fontFamily: bodyFont, fontSize: 26, fontWeight: 800, lineHeight: 1.42}}>
      A natural fat pad supports the eye.<br />As support changes with age, it can push forward.<br />Structure can be harder to change.
    </div>
    <div style={{position: 'absolute', top: 1138, left: 112, right: 112, textAlign: 'center', fontFamily: bodyFont, fontSize: 26, fontWeight: 600, lineHeight: 1.5}}>
      <span style={{color: red, fontWeight: 800}}>YOUR CHECK: </span>
      Compare a morning photo with one taken a few hours later. A change can be a clue, not a diagnosis.
    </div>
    <div style={{position: 'absolute', top: 1458, left: 90, right: 145, textAlign: 'center', fontFamily: bodyFont, fontSize: 28, fontWeight: 900, fontStyle: 'italic'}}>
      SWIPE TO SEE HOW TO HELP
    </div>
    <svg style={{position: 'absolute', top: 1464, right: 87, width: 90, height: 50}} viewBox="0 0 90 50" aria-hidden="true">
      <path d="M5 25 H70 M53 8 L72 25 L53 42" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <BrandFooter top={1690} />
  </Paper>
);

const TipDrawing: React.FC<{kind: 'sleep' | 'salt' | 'allergy' | 'cool'}> = ({kind}) => {
  const stroke = '#282724';
  return (
    <svg viewBox="0 0 210 150" width="210" height="150" aria-hidden="true">
      <rect x="3" y="3" width="204" height="144" rx="18" fill="rgba(255,253,247,0.54)" stroke="#c9c1b4" strokeWidth="2" />
      {kind === 'sleep' && <>
        <path d="M39 106 H177 M48 106 V123 M168 106 V123 M49 103 V78 Q49 67 62 67 H91 Q103 67 103 80 V91 H172 V106" fill="none" stroke={stroke} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M61 65 Q71 50 88 62 L98 79 H60Z" fill="#d4b1a0" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
        <path d="M147 31 C131 43 143 60 158 57 C144 71 121 58 127 40 C131 29 140 25 147 31Z" fill="#e0b955" stroke={stroke} strokeWidth="3" />
      </>}
      {kind === 'salt' && <>
        <path d="M78 51 H130 L124 118 Q103 131 82 118Z" fill="#f4eee1" stroke={stroke} strokeWidth="6" strokeLinejoin="round" />
        <path d="M83 51 L89 36 H119 L126 51 M96 30 H112" fill="none" stroke={stroke} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M93 79 H115" stroke={red} strokeWidth="7" strokeLinecap="round" />
        <circle cx="74" cy="127" r="4" fill={red} /><circle cx="136" cy="130" r="4" fill={red} /><circle cx="145" cy="116" r="3" fill={red} />
      </>}
      {kind === 'allergy' && <>
        <path d="M51 82 Q105 37 159 82 Q105 127 51 82Z" fill="#fffdfa" stroke={stroke} strokeWidth="6" />
        <ellipse cx="105" cy="82" rx="15" ry="22" fill="#788892" stroke={stroke} strokeWidth="4" />
        <circle cx="111" cy="74" r="5" fill="#fff" />
        <path d="M62 40 L73 51 M151 40 L140 51 M106 25 V41" stroke={red} strokeWidth="5" strokeLinecap="round" />
        <path d="M40 117 Q54 107 63 117 L77 132 M40 117 L31 127 M49 112 L40 102" fill="none" stroke={stroke} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      {kind === 'cool' && <>
        <path d="M54 65 Q105 42 157 65 L149 106 Q105 126 61 106Z" fill="#e8f0f1" stroke={stroke} strokeWidth="6" strokeLinejoin="round" />
        <path d="M67 72 Q105 87 145 72 M72 98 Q105 112 140 98" fill="none" stroke="#7698a0" strokeWidth="5" strokeLinecap="round" />
        <path d="M41 38 L49 48 M168 39 L160 49 M105 24 V38" stroke="#5d8fa2" strokeWidth="5" strokeLinecap="round" />
        <path d="M93 81 H117" stroke={red} strokeWidth="5" strokeLinecap="round" />
      </>}
    </svg>
  );
};

const tips = [
  {number: '01', title: 'Raise your head when sleeping', detail: 'A slight incline may help with morning fluid. Keep your neck comfortable.', kind: 'sleep' as const},
  {number: '02', title: 'Go lighter on late-night salt', detail: 'A salty evening meal can contribute to fluid retention for some people.', kind: 'salt' as const},
  {number: '03', title: 'Itchy eyes? Don’t rub.', detail: 'Address allergy triggers and avoid rubbing delicate skin around the eyes.', kind: 'allergy' as const},
  {number: '04', title: 'Try a cool compress', detail: 'A cool, damp cloth can temporarily ease morning puffiness.', kind: 'cool' as const},
];

const TipsSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 250, left: 74, right: 74, textAlign: 'center', fontFamily: displayFont, fontSize: 92, lineHeight: 1.03, letterSpacing: 1}}>
      <span>HOW TO </span><span style={{color: red}}>GET RID</span>
    </div>
    {tips.map((tip, index) => {
      const y = 415 + index * 282;
      return (
        <React.Fragment key={tip.number}>
          <div style={{position: 'absolute', top: y, left: 78, width: 610, fontFamily: bodyFont}}>
            <div style={{fontSize: 33, fontWeight: 900, lineHeight: 1.12}}>
              <span>{tip.number} / </span><span style={{color: red}}>{tip.title}</span>
            </div>
            <div style={{marginTop: 13, maxWidth: 590, fontSize: 29, lineHeight: 1.35, fontWeight: 600, color: '#373430'}}>{tip.detail}</div>
          </div>
          <div style={{position: 'absolute', top: y - 14, right: 75}}><TipDrawing kind={tip.kind} /></div>
          {index < tips.length - 1 && <div style={{position: 'absolute', top: y + 218, left: 78, right: 75, height: 1, backgroundColor: 'rgba(75,68,58,0.2)'}} />}
        </React.Fragment>
      );
    })}
    <div style={{position: 'absolute', top: 1583, left: 210, width: 660, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#302e2b', color: '#fffdfa', fontFamily: bodyFont, fontSize: 28, fontWeight: 900, letterSpacing: 1.5}}>
      SAVE THIS AND START TODAY
    </div>
    <BrandFooter top={1720} />
  </Paper>
);

const CTA: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 665, left: 95, right: 95, textAlign: 'center', fontFamily: displayFont, fontSize: 72, lineHeight: 1.15, letterSpacing: 0.7}}>
      <div>FIX THE FLUID FIRST</div>
      <div>THEN THINK ABOUT</div>
      <div>THE FAT</div>
    </div>
    <Img src={staticFile('potential-ai-eye-bags/potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1150, left: 420, width: 240, height: 180, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1350, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.32, letterSpacing: 0.8}}>
      <div style={{fontSize: 36, fontWeight: 800}}>DOWNLOAD</div>
      <div style={{fontSize: 52, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

const slides = [CoverSlide, ComparisonSlide, CausesSlide, TipsSlide, CTA];

export const PotentialAICarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
