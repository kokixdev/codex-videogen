import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post4/${name}`);

const BrandHeader: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 5, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const BrandFooter: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>
    POTENTIAL AI
  </div>
);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255, 253, 248, 0.16)'}} />
    {children}
  </AbsoluteFill>
);

const CoverSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', zIndex: 2, top: 270, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 102, lineHeight: 1.08, letterSpacing: 1.1}}>
      <div>HOW TO FIX</div>
      <div style={{color: red}}>FORWARD HEAD</div>
      <div style={{color: red}}>POSTURE</div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 630, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 32, fontWeight: 800, lineHeight: 1.26}}>
      (The problem many people notice<br />and can work to improve)
    </div>
    <Img src={asset('cover-man.png')} style={{position: 'absolute', left: 10, top: 760, width: 1040, height: 1160, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', left: 72, top: 1505, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.1}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfterSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 290, left: 28, width: 480, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 290, right: 20, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 430, left: 539, height: 1050, width: 3, backgroundColor: ink}} />
    <Img src={asset('before-forward-head.png')} style={{position: 'absolute', left: 24, top: 565, width: 492, height: 770, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('after-aligned-head.png')} style={{position: 'absolute', left: 563, top: 565, width: 492, height: 770, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, fontStyle: 'italic', color: '#494743'}}>
      SWIPE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 46, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

const CauseSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 260, left: 55, right: 55, textAlign: 'center', fontFamily: displayFont, fontSize: 98, lineHeight: 1.1, letterSpacing: 0.7}}>
      <div>WHAT ACTUALLY</div>
      <div><span style={{color: red}}>CAUSES</span> IT?</div>
    </div>
    <Img src={asset('anatomy-comparison.png')} style={{position: 'absolute', top: 505, left: 58, width: 964, height: 625, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1080, left: 132, width: 330, padding: '9px 8px', textAlign: 'center', borderRadius: 9, backgroundColor: green, color: 'white', fontFamily: bodyFont, fontSize: 22, lineHeight: 1, fontWeight: 800}}>GOOD POSTURE</div>
    <div style={{position: 'absolute', top: 1080, right: 78, width: 465, padding: '9px 8px', textAlign: 'center', borderRadius: 9, backgroundColor: red, color: 'white', fontFamily: bodyFont, fontSize: 20, lineHeight: 1, fontWeight: 800}}>FORWARD HEAD POSTURE</div>
    <div style={{position: 'absolute', top: 1182, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 35, lineHeight: 1.32, fontWeight: 800}}>
      <span>Long hours with your head forward can load the neck differently.</span>{' '}
      <span style={{color: green}}>Screen height and posture habits matter;</span>{' '}
      <span>gentle neck and upper-back strengthening may help improve alignment.</span>
    </div>
    <div style={{position: 'absolute', top: 1655, left: 95, right: 95, textAlign: 'center', fontFamily: bodyFont, fontSize: 31, lineHeight: 1.2, fontWeight: 800, fontStyle: 'italic'}}>
      SWIPE TO SEE WHAT TO TRY <span style={{display: 'inline-block', marginLeft: 16, fontSize: 42, fontStyle: 'normal'}}>⟶</span>
    </div>
    <BrandFooter top={1775} />
  </Paper>
);

const ExerciseSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 255, left: 36, right: 36, textAlign: 'center', fontFamily: displayFont, fontSize: 106, lineHeight: 1.08}}>
      HOW TO <span style={{color: red}}>FIX</span> IT
    </div>
    <div style={{position: 'absolute', left: 70, top: 412, width: 565, fontFamily: bodyFont}}>
      <div style={{fontSize: 38, lineHeight: 1.12, fontWeight: 900}}><span>01 / </span><span style={{color: red}}>Lying chin tuck</span></div>
      <div style={{marginTop: 18, fontSize: 33, lineHeight: 1.29, fontWeight: 700}}>Lie on your back with a folded towel under your head. Gently nod “yes” and hold for 5–10 seconds. Keep the effort light.</div>
    </div>
    <Img src={asset('chin-tuck.png')} style={{position: 'absolute', top: 420, right: -12, width: 465, height: 330, objectFit: 'contain', objectPosition: 'center'}} />
    <div style={{position: 'absolute', left: 70, top: 815, width: 565, fontFamily: bodyFont}}>
      <div style={{fontSize: 38, lineHeight: 1.12, fontWeight: 900}}><span>02 / </span><span style={{color: red}}>Raise your screen</span></div>
      <div style={{marginTop: 18, fontSize: 33, lineHeight: 1.29, fontWeight: 700}}>Bring the top of your monitor near eye level. Hold your phone higher and change position regularly.</div>
    </div>
    <Img src={asset('phone-posture.png')} style={{position: 'absolute', top: 800, right: 26, width: 360, height: 365, objectFit: 'contain', objectPosition: 'center'}} />
    <div style={{position: 'absolute', left: 70, top: 1210, width: 565, fontFamily: bodyFont}}>
      <div style={{fontSize: 38, lineHeight: 1.12, fontWeight: 900}}><span>03 / </span><span style={{color: red}}>Pull + push</span></div>
      <div style={{marginTop: 18, fontSize: 32, lineHeight: 1.28, fontWeight: 700}}>Add rows or face pulls alongside your usual pushing exercises. Move smoothly through a comfortable range.</div>
    </div>
    <Img src={asset('face-pull.png')} style={{position: 'absolute', top: 1200, right: 0, width: 430, height: 390, objectFit: 'contain', objectPosition: 'center'}} />
    <div style={{position: 'absolute', top: 1607, left: 210, width: 660, padding: '17px 14px', textAlign: 'center', backgroundColor: '#45433f', color: 'white', fontFamily: bodyFont, fontSize: 32, lineHeight: 1.12, fontWeight: 900, letterSpacing: 0.6}}>SAVE THIS AND START TODAY</div>
    <BrandFooter top={1740} />
  </Paper>
);

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 350, left: 92, right: 92, textAlign: 'center', fontFamily: displayFont, fontSize: 94, lineHeight: 1.18, letterSpacing: 0.5}}>
      <div>YOUR JAWLINE ISN'T</div>
      <div>MISSING.</div>
      <div>YOUR HEAD MAY</div>
      <div>BE FORWARD.</div>
    </div>
    <div style={{position: 'absolute', top: 1055, left: 88, right: 88, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 31, lineHeight: 1.3, fontWeight: 900}}>
      COMMENT IF THIS LOOKS FAMILIAR
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1210, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1380, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 54, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 35, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <div style={{position: 'absolute', top: 1664, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 20, lineHeight: 1.28, fontWeight: 600, color: '#656057'}}>
      If movement increases pain or symptoms persist, ask a qualified clinician for guidance.
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, BeforeAfterSlide, CauseSlide, ExerciseSlide, EndSlide];

export const PotentialAIForwardHeadCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
