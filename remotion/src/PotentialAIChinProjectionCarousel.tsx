import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const green = '#288345';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post24/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', zIndex: 9, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 23, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 238, left: 26, right: 26, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.06}}>
      <div>HOW TO ACHIEVE</div><div>BETTER</div><div style={{color: red}}>CHIN PROJECTION</div>
    </div>
    <div style={{position: 'absolute', top: 610, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.15, fontWeight: 950}}>(What actually works after<br />trying everything)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 710, left: 12, width: 1056, height: 1030, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1650, left: 72, color: '#d8d3cb', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.4}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 330, left: 12, width: 520, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 136, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 330, right: 12, width: 520, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 136, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 510, left: 0, width: 1080, height: 680, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 470, left: 538, height: 760, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1450, left: 75, right: 75, textAlign: 'center', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 20, fontSize: 64, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1765} />
  </Paper>
);

const Definition: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 220, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.04}}>
      <div>WHAT ACTUALLY</div><div>DEFINES <span style={{color: red}}>CHIN</span></div><div><span style={{color: red}}>PROJECTION</span>?</div>
    </div>
    <Img src={asset('chin-projection-pair.png')} style={{position: 'absolute', top: 610, left: 10, width: 1060, height: 465, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 790, left: 484, height: 250, width: 2, backgroundColor: 'rgba(25,25,25,.72)'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 790, left: 918, height: 250, width: 2, backgroundColor: 'rgba(25,25,25,.72)'}} />
    <div style={{position: 'absolute', top: 1092, left: 38, right: 38, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.05, fontWeight: 950}}>
      <div><span style={{color: red}}>Pogonion</span> is the clinical term</div>
      <div>for the most forward point of</div>
      <div>your chin. It’s <span style={{color: green}}>measured against</span></div>
      <div><span style={{color: green}}>a line dropped from your lower lip,</span></div>
      <div>perpendicular to a level head position.</div>
      <div>A chin that falls behind that line reads</div>
      <div>as <span style={{color: red}}>weak</span></div>
    </div>
    <div style={{position: 'absolute', top: 1480, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>
      SLIDE TO SEE IF YOURS IS WEAK <span style={{fontSize: 64, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1780} />
  </Paper>
);

const StepTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{width: 660, fontFamily: bodyFont, fontSize: 56, lineHeight: 1.04, fontWeight: 950}}>{children}</div>
);

const StepBody: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{width: 600, marginTop: 10, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.1, fontWeight: 950}}>{children}</div>
);

const HowToFix: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 225, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 124, lineHeight: 1.03}}>
      HOW TO <span style={{color: red}}>FIX</span> IT
    </div>
    <div style={{position: 'absolute', top: 395, left: 55, width: 660}}>
      <StepTitle>01 / <span style={{color: red}}>Fixing your posture</span></StepTitle>
      <StepBody>Forward head posture<br />recedes the line of your chin<br />even further back than it<br />should be</StepBody>
    </div>
    <Img src={asset('posture-pair.png')} style={{position: 'absolute', top: 390, right: 0, width: 420, height: 315, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 3, top: 535, right: 166, fontFamily: bodyFont, color: red, fontSize: 58, fontWeight: 950}}>⟶</div>

    <div style={{position: 'absolute', top: 715, left: 55, width: 600}}>
      <StepTitle>02 / <span style={{color: red}}>Raising your<br />hyoid</span></StepTitle>
      <StepBody>Chin tucks and neck curls<br />tighten the muscles under<br />your chin, sharpening the line<br />without changing the bone</StepBody>
    </div>
    <Img src={asset('chin-tuck.png')} style={{position: 'absolute', top: 715, right: 28, width: 230, height: 205, objectFit: 'contain'}} />
    <Img src={asset('neck-curl.png')} style={{position: 'absolute', top: 905, right: 28, width: 355, height: 170, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1120, left: 55, width: 600}}>
      <StepTitle>03 / <span style={{color: red}}>Mewing all day</span></StepTitle>
      <StepBody>Constant low level<br />engagement - fundamental<br />for all maxilla and jaw<br />and chin development</StepBody>
    </div>
    <Img src={asset('mewing-anatomy.png')} style={{position: 'absolute', top: 1090, right: 20, width: 400, height: 280, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1450, left: 145, right: 145, padding: '22px 18px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS AND START<br />TODAY</div>
    <Footer top={1780} />
  </Paper>
);

const AppCTA: React.FC = () => (
  <>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1270, left: 455, width: 170, height: 170, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1445, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 44, fontWeight: 950}}>DOWNLOAD</div>
      <div style={{fontSize: 76, fontWeight: 950, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 44, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 600, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.12}}>
      <div>CHIN PROJECTION</div><div>CAN MAKE OR</div><div>BREAK YOUR FACE</div>
    </div>
    <div style={{position: 'absolute', top: 1085, left: 50, right: 50, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.16, fontWeight: 950}}>(COMMENT IF YOU THINK YOUR<br />CHIN IS RECESSED)</div>
    <AppCTA />
    <Footer top={1790} />
  </Paper>
);

export const PotentialAIChinProjectionCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Definition key="3" />, <HowToFix key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
