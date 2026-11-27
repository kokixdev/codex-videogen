import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const green = '#288345';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post25/' + name);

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
    <div style={{position: 'absolute', top: 230, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.05}}>
      <div>HOW TO</div><div>ACTUALLY RAISE</div><div>YOUR <span style={{color: red}}>HYOID</span></div>
    </div>
    <div style={{position: 'absolute', top: 610, left: 44, right: 44, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.14, fontWeight: 950}}>(What actually works after<br />trying everything)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 710, left: 0, width: 1080, height: 1045, objectFit: 'contain', objectPosition: 'center top'}} />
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

const HyoidDefinition: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 230, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.06}}>
      <div>WHAT ACTUALLY</div><div>IS THE <span style={{color: red}}>HYOID</span>?</div>
    </div>
    <Img src={asset('hyoid-triptych.png')} style={{position: 'absolute', top: 515, left: 15, width: 1050, height: 410, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 750, left: 610, padding: '6px 14px', backgroundColor: 'rgba(255,253,248,.93)', color: ink, fontFamily: bodyFont, fontSize: 28, fontWeight: 950}}>Hyoid bone</div>
    <div style={{position: 'absolute', zIndex: 4, top: 704, left: 552, color: red, fontFamily: bodyFont, fontSize: 46, lineHeight: 1, fontWeight: 950}}>↖</div>
    <div style={{position: 'absolute', zIndex: 4, top: 705, left: 824, color: red, fontFamily: bodyFont, fontSize: 46, lineHeight: 1, fontWeight: 950}}>↗</div>
    <div style={{position: 'absolute', top: 955, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.05, fontWeight: 950}}>
      <div>Your hyoid is the only bone in</div>
      <div>your body <span style={{color: red}}>not attached to</span></div>
      <div><span style={{color: red}}>any other bone.</span> It floats, held</div>
      <div>entirely in position by the</div>
      <div><span style={{color: red}}>suprahyoid</span> and <span style={{color: red}}>infrahyoid</span></div>
      <div>muscles and soft tissue around it.</div>
      <div>You can train the muscle holding it up,</div>
      <div>which is why <span style={{color: green}}>you can change its</span></div>
      <div><span style={{color: green}}>appearance</span></div>
    </div>
    <div style={{position: 'absolute', top: 1450, left: 35, right: 35, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>
      SLIDE TO SEE HOW TO RAISE IT <span style={{fontSize: 64, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1780} />
  </Paper>
);

const StepTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: bodyFont, fontSize: 56, lineHeight: 1.04, fontWeight: 950}}>{children}</div>
);

const StepBody: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{width: 640, marginTop: 8, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.1, fontWeight: 950}}>{children}</div>
);

const Steps: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 225, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 124, lineHeight: 1.03}}>
      HOW TO <span style={{color: red}}>RAISE</span> IT
    </div>
    <div style={{position: 'absolute', top: 385, left: 55, width: 650}}>
      <StepTitle>01 / <span style={{color: red}}>Chin tucks</span></StepTitle>
      <StepBody>3x30sec holds every day<br />minimum</StepBody>
    </div>
    <Img src={asset('chin-tuck.png')} style={{position: 'absolute', top: 365, right: 25, width: 250, height: 220, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 585, left: 55, width: 650}}>
      <StepTitle>02 / <span style={{color: red}}>Neck curls</span></StepTitle>
      <StepBody>Direct suprahyoid loading -<br />start with 4 sets of 20<br />not loaded</StepBody>
    </div>
    <Img src={asset('neck-curl.png')} style={{position: 'absolute', top: 610, right: 18, width: 400, height: 190, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 825, left: 55, width: 650}}>
      <StepTitle>03 / <span style={{color: red}}>Mewing all day</span></StepTitle>
      <StepBody>Constant low level engagement<br />- full tongue on palate, suction<br />held (comment for an easy cue<br />for perfect form)</StepBody>
    </div>
    <Img src={asset('mewing-anatomy.png')} style={{position: 'absolute', top: 820, right: 20, width: 340, height: 255, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1105, left: 55, width: 690}}>
      <StepTitle>04 / <span style={{color: red}}>Hard mew &amp; swallow</span></StepTitle>
      <StepBody>Hard mew and controlled<br />swallow - 3sets of 10 reps daily</StepBody>
    </div>
    <Img src={asset('hard-mew.png')} style={{position: 'absolute', top: 1090, right: 25, width: 305, height: 210, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1302, right: 72, width: 220, textAlign: 'center', fontFamily: bodyFont, fontSize: 25, fontWeight: 950, letterSpacing: 1}}>PUSH &amp; HOLD</div>

    <div style={{position: 'absolute', top: 1405, left: 145, right: 145, padding: '20px 18px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS AND START<br />TODAY</div>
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
    <div style={{position: 'absolute', top: 285, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1.12}}>
      <div>YOUR HYOID IS SO</div><div>IMPORTANT FOR</div><div>YOUR SIDE PROFILE</div><div>- AND ITS EASY TO</div><div>TRAIN</div>
    </div>
    <div style={{position: 'absolute', top: 1000, left: 45, right: 45, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.16, fontWeight: 950}}>(COMMENT IF YOU’VE IMPROVED<br />YOURS)</div>
    <AppCTA />
    <Footer top={1790} />
  </Paper>
);

export const PotentialAIHyoidCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <HyoidDefinition key="3" />, <Steps key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
