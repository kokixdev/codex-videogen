import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post5/${name}`);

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
    <div style={{position: 'absolute', zIndex: 2, top: 270, left: 42, right: 42, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1.1, letterSpacing: 1}}>
      <div>HOW <span style={{color: red}}>MYOSTATIN</span></div>
      <div>IS CAPPING</div>
      <div>YOUR GAINS</div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 615, left: 92, right: 92, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, lineHeight: 1.25}}>
      (A natural signal that helps regulate<br />how much muscle your body builds)
    </div>
    <Img src={asset('cover-muscle.png')} style={{position: 'absolute', left: 25, top: 760, width: 1030, height: 1160, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', left: 72, top: 1512, color: '#e2ded5', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.1}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfterSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 290, left: 28, width: 480, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 290, right: 20, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 430, left: 539, height: 1045, width: 3, backgroundColor: ink}} />
    <Img src={asset('before-muscle.png')} style={{position: 'absolute', left: 12, top: 515, width: 520, height: 850, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('after-muscle.png')} style={{position: 'absolute', left: 548, top: 515, width: 520, height: 850, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, fontStyle: 'italic', color: '#494743'}}>
      SWIPE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 46, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

const WhatIsSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 260, left: 55, right: 55, textAlign: 'center', fontFamily: displayFont, fontSize: 98, lineHeight: 1.1, letterSpacing: 0.7}}>
      <div>WHAT IS</div>
      <div><span style={{color: red}}>MYOSTATIN</span>?</div>
    </div>
    <Img src={asset('protein-ribbon.png')} style={{position: 'absolute', top: 500, left: 32, width: 512, height: 420, objectFit: 'contain'}} />
    <Img src={asset('muscular-cow.png')} style={{position: 'absolute', top: 530, right: 38, width: 475, height: 385, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 970, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.31, fontWeight: 800}}>
      <span>Your muscles make myostatin (GDF‑8), a signal that helps </span><span style={{color: red}}>regulate muscle growth.</span>{' '}
      <span>Scientists first studied it in cattle and mice with rare gene changes; some developed unusually muscular bodies. Rare MSTN variants can also raise muscle mass in people. </span><span style={{color: green}}>That does not make online “myostatin blockers” proven or safe shortcuts for healthy gains.</span>
    </div>
    <div style={{position: 'absolute', top: 1465, left: 95, right: 95, textAlign: 'center', fontFamily: bodyFont, fontSize: 31, lineHeight: 1.2, fontWeight: 800, fontStyle: 'italic'}}>
      SWIPE TO SEE SMARTER TRAINING <span style={{display: 'inline-block', marginLeft: 16, fontSize: 42, fontStyle: 'normal'}}>⟶</span>
    </div>
    <BrandFooter top={1775} />
  </Paper>
);

const TrainingSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 255, left: 34, right: 34, textAlign: 'center', fontFamily: displayFont, fontSize: 104, lineHeight: 1.08}}>
      HOW TO <span style={{color: red}}>LOWER</span> IT
    </div>
    <div style={{position: 'absolute', left: 70, top: 412, width: 565, fontFamily: bodyFont}}>
      <div style={{fontSize: 38, lineHeight: 1.12, fontWeight: 900}}><span>01 / </span><span style={{color: red}}>Resistance training</span></div>
      <div style={{marginTop: 18, fontSize: 33, lineHeight: 1.29, fontWeight: 700}}>Some studies report changes in myostatin signals after training; results vary. Progressive strength work builds muscle.</div>
    </div>
    <Img src={asset('resistance-band-squat.png')} style={{position: 'absolute', top: 410, right: 22, width: 362, height: 400, objectFit: 'contain', objectPosition: 'center'}} />
    <div style={{position: 'absolute', left: 70, top: 830, width: 565, fontFamily: bodyFont}}>
      <div style={{fontSize: 38, lineHeight: 1.12, fontWeight: 900}}><span>02 / </span><span style={{color: red}}>Challenging loads</span></div>
      <div style={{marginTop: 18, fontSize: 33, lineHeight: 1.29, fontWeight: 700}}>Use weights you can control. Extreme loads or taking every set to failure are not required.</div>
    </div>
    <Img src={asset('bench-press.png')} style={{position: 'absolute', top: 810, right: 10, width: 425, height: 390, objectFit: 'contain', objectPosition: 'center'}} />
    <div style={{position: 'absolute', left: 70, top: 1225, width: 565, fontFamily: bodyFont}}>
      <div style={{fontSize: 38, lineHeight: 1.12, fontWeight: 900}}><span>03 / </span><span style={{color: red}}>Consistency</span></div>
      <div style={{marginTop: 18, fontSize: 32, lineHeight: 1.28, fontWeight: 700}}>A repeatable plan and recovery matter more than one brutal session. No workout guarantees a myostatin change.</div>
    </div>
    <Img src={asset('training-consistency.png')} style={{position: 'absolute', top: 1175, right: 4, width: 400, height: 390, objectFit: 'contain', objectPosition: 'center'}} />
    <div style={{position: 'absolute', top: 1347, left: 910, width: 100, textAlign: 'center', color: '#343434', fontFamily: bodyFont, fontSize: 11, lineHeight: 1, fontWeight: 900, letterSpacing: 0.4}}>CONSISTENCY</div>
    <div style={{position: 'absolute', top: 1607, left: 210, width: 660, padding: '17px 14px', textAlign: 'center', backgroundColor: '#45433f', color: 'white', fontFamily: bodyFont, fontSize: 32, lineHeight: 1.12, fontWeight: 900, letterSpacing: 0.6}}>SAVE THIS AND START TODAY</div>
    <BrandFooter top={1740} />
  </Paper>
);

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 315, left: 75, right: 75, textAlign: 'center', fontFamily: displayFont, fontSize: 91, lineHeight: 1.22, letterSpacing: 0.5}}>
      <div>YOUR BODY ISN'T</div>
      <div>JUST BUILDING</div>
      <div>MUSCLE.</div>
      <div>IT'S REGULATING IT.</div>
    </div>
    <div style={{position: 'absolute', top: 1000, left: 88, right: 88, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 31, lineHeight: 1.3, fontWeight: 900}}>
      SEND THIS TO A FRIEND WHO TRAINS
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1165, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1335, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 54, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 35, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <div style={{position: 'absolute', top: 1664, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 20, lineHeight: 1.28, fontWeight: 600, color: '#656057'}}>
      Avoid unapproved myostatin blockers; ask a clinician about medical treatments.
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, BeforeAfterSlide, WhatIsSlide, TrainingSlide, EndSlide];

export const PotentialAIMyostatinCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
