import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post55/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => (
  <div style={{position: 'absolute', zIndex: 4, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 4, top: 1195, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1445, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={278} size={99} lineHeight={1.08}>
      <div>HOW <span style={{color: red}}>HARD</span></div>
      <div><span style={{color: red}}>MEWING</span> CAN</div>
      <div>CHANGE YOUR</div><div>FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 695, left: 85, right: 85, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.12, fontWeight: 950}}>(most men haven’t pushed hard enough to try)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: 20, top: 840, width: 1040, height: 1030, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 420, left: 50, width: 470, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 56, fontWeight: 900, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 420, right: 50, width: 470, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 56, fontWeight: 900, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 515, bottom: 550, left: 538, width: 3, backgroundColor: '#77736c', opacity: 0.72}} />
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 520, left: 35, width: 1010, height: 850, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1485, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 48, fontWeight: 900, letterSpacing: 1}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer />
  </Paper>
);

const PanelTitle: React.FC<{left: number; children: React.ReactNode}> = ({left, children}) => (
  <div style={{position: 'absolute', top: 500, left, width: 332, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.08, fontWeight: 950}}>{children}</div>
);

const DiagramCard: React.FC<{name: string; left: number; top: number; size: number}> = ({name, left, top, size}) => (
  <div style={{position: 'absolute', left, top, width: size, height: size, borderRadius: 18, background: 'rgba(255,255,255,.48)', border: '1px solid rgba(70,70,70,.08)', overflow: 'hidden'}}>
    <Img src={asset(name)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
  </div>
);

const WhatIsHardMewing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={240} size={101} lineHeight={1.07}><div>WHAT IS <span style={{color: red}}>HARD</span></div><div><span style={{color: red}}>MEWING</span>?</div></Headline>
    <PanelTitle left={34}>1. Normal Mewing<br />(Light Resting Pressure)</PanelTitle>
    <PanelTitle left={374}>2. Hard Mewing<br />(Forceful Pressure)</PanelTitle>
    <PanelTitle left={714}>3. Effect on Maxilla<br />(Sustained Pressure)</PanelTitle>
    <DiagramCard name="hard-one.png" left={32} top={585} size={334} />
    <DiagramCard name="hard-two.png" left={373} top={585} size={334} />
    <DiagramCard name="hard-three.png" left={714} top={585} size={334} />
    <div style={{position: 'absolute', top: 1010, left: 68, right: 68, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, lineHeight: 1.18, fontWeight: 950}}>
      Hard mewing is essentially <span style={{color: red}}>forceful mewing</span> — pressing your tongue firmly into the softest part of your palate, at the back, rather than the light resting pressure of normal mewing. The idea is that deeper, sustained pressure drives more <span style={{color: green}}>forward growth</span> in the maxilla over time
    </div>
    <Footer />
  </Paper>
);

const HowToMew: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={235} size={116} lineHeight={1.08}><div>HOW TO <span style={{color: red}}>HARD</span></div><div><span style={{color: red}}>MEW</span>?</div></Headline>
    <div style={{position: 'absolute', zIndex: 8, top: 490, left: 42, width: 205, color: red, fontFamily: bodyFont, fontSize: 28, fontWeight: 950}}>SOFT PALATE</div>
    <div style={{position: 'absolute', zIndex: 8, top: 518, left: 200, width: 3, height: 40, background: red, transform: 'rotate(-28deg)', transformOrigin: 'top'}} />
    <DiagramCard name="step-one.png" left={30} top={550} size={334} />
    <DiagramCard name="step-two.png" left={373} top={550} size={334} />
    <DiagramCard name="step-three.png" left={716} top={550} size={334} />
    <div style={{position: 'absolute', top: 892, left: 20, width: 360, textAlign: 'center', fontFamily: displayFont, fontSize: 36, fontWeight: 900}}>PRESS</div>
    <div style={{position: 'absolute', top: 892, left: 360, width: 360, textAlign: 'center', fontFamily: displayFont, fontSize: 36, fontWeight: 900}}>PUSH &amp; HOLD</div>
    <div style={{position: 'absolute', top: 892, left: 700, width: 360, textAlign: 'center', fontFamily: displayFont, fontSize: 36, fontWeight: 900}}>EVEN PRESSURE <span style={{color: green}}>✓</span></div>
    <div style={{position: 'absolute', top: 1005, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.17, fontWeight: 950}}>
      Press your tongue <span style={{color: red}}>firmly</span> against the <span style={{color: red}}>soft palate</span> at the back of your mouth<br />Hold for extended sets
    </div>
    <div style={{position: 'absolute', top: 1290, left: 82, right: 82, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.17, fontWeight: 950}}>
      Keep pressure <span style={{color: red}}>even</span> on both sides — this is what actually shapes <span style={{color: red}}>symmetry</span>
    </div>
    <div style={{position: 'absolute', top: 1565, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.17, fontWeight: 950}}>
      Do it daily, consistency is what drives results
    </div>
    <Footer />
  </Paper>
);

const DoItProperly: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={250} size={121} lineHeight={1.08}><div>DO IT</div><div style={{color: red}}>PROPERLY</div></Headline>
    <div style={{position: 'absolute', top: 600, left: 85, right: 85, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, fontWeight: 950}}>Build up pressure <span style={{color: red}}>gradually</span></div>
    <div style={{position: 'absolute', top: 790, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 950}}>Stop at <span style={{color: red}}>sharp pain</span>, not just fatigue — fatigue is normal</div>
    <div style={{position: 'absolute', top: 1005, left: 78, right: 78, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.18, fontWeight: 950}}><span style={{color: red}}>Uneven pressure</span> is what causes uneven results — you can feel it when you do it properly so stay balanced side to side</div>
    <div style={{position: 'absolute', top: 1450, left: 30, width: 350, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('teeth-pair.png')} style={{width: 350, height: 260, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', top: 1450, left: 420, width: 240, height: 240, transform: 'rotate(45deg)', background: '#f4c321', border: '7px solid #171717', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: 'rotate(-45deg)', textAlign: 'center', fontFamily: displayFont, fontSize: 41, lineHeight: 1.04, fontWeight: 900}}>SAFETY<br />FIRST</div>
    </div>
    <Img src={asset('jaw-pain.png')} style={{position: 'absolute', top: 1435, right: 18, width: 350, height: 310, objectFit: 'contain'}} />
    <Footer />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={410} size={99} lineHeight={1.14}><div>MOST MEN MEW.</div></Headline>
    <Headline top={760} size={91} lineHeight={1.17}><div>FEW MEN PUSH HARD</div><div>ENOUGH TO ACTUALLY</div><div>SHIFT SOMETHING</div></Headline>
    <AppCTA />
    <Footer />
  </Paper>
);

export const PotentialAIHardMewingCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatIsHardMewing key="3" />, <HowToMew key="4" />, <DoItProperly key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
