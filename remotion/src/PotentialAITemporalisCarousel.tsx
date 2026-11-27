import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post48/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.12)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number; color?: string}> = ({top = 1838, color = '#817c73'}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, textAlign: 'center', color, fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => (
  <div style={{position: 'absolute', zIndex: 4, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>
);
const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 4, top: 1120, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1370, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={265} size={106} lineHeight={1.04}>
      <div>HOW YOUR</div><div style={{color: red}}>TEMPORALIS</div><div>CHANGES YOUR</div><div>FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 720, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, lineHeight: 1.12, fontWeight: 950}}>(The muscle most men have never heard of)</div>
    <Img src={asset('cover-profile-bw.png')} style={{position: 'absolute', zIndex: 2, left: -18, top: 835, width: 1116, height: 1050, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer top={1835} color="#f3f0e9" />
  </Paper>
);

const WhatIsTemporalis: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={265} size={112} lineHeight={1.13}><div>WHAT IS YOUR</div><div style={{color: red}}>TEMPORALIS?</div></Headline>
    <Img src={asset('temporalis-pair.png')} style={{position: 'absolute', top: 555, left: 24, width: 1032, height: 485, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1090, left: 64, right: 64, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.2, fontWeight: 950}}>
      It’s the fan-shaped muscle at your temple that closes and retracts your jaw every time you chew. Consistent chewing load keeps the <span style={{color: red}}>temporal bone</span> itself full and rounded; without it, the bone underneath actually caves inward, not just the muscle and fat.
    </div>
    <Footer top={1835} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={248} size={118} lineHeight={1.06}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <div style={{position: 'absolute', top: 580, left: 58, width: 700, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: red}}>Soft diets</span> - less stimulation<br />shrinking the muscles</div>
      <div style={{position: 'absolute', top: 276}}><span style={{color: red}}>Not chewing enough</span> - Again<br />less stimulation and creates<br />strain elsewhere</div>
      <div style={{position: 'absolute', top: 585}}><span style={{color: red}}>Not chewing properly</span> - not<br />just molars all the time</div>
      <div style={{position: 'absolute', top: 850}}><span style={{color: red}}>Heavy grinding or clenching</span> -<br />over activity can overdevelop<br />the muscle</div>
    </div>
    <Img src={asset('soft-food.png')} style={{position: 'absolute', top: 535, right: 12, width: 330, height: 240, objectFit: 'contain'}} />
    <Img src={asset('eating-apple.png')} style={{position: 'absolute', top: 820, right: 8, width: 330, height: 250, objectFit: 'contain'}} />
    <Img src={asset('jaw-chewing.png')} style={{position: 'absolute', top: 1100, right: 2, width: 340, height: 250, objectFit: 'contain'}} />
    <Img src={asset('clenching-man.png')} style={{position: 'absolute', top: 1400, right: 2, width: 336, height: 250, objectFit: 'contain'}} />
    <Footer top={1835} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={260} size={126} lineHeight={1.08}>THE <span style={{color: red}}>FIX</span></Headline>
    <div style={{position: 'absolute', top: 505, left: 58, width: 700, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.14, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: green}}>Chew tough food</span> regularly —<br />keeps the muscle and bone<br />underneath maintained</div>
      <div style={{position: 'absolute', top: 265}}><span style={{color: green}}>Correct chewing</span> - using molars<br />and premolars and equal either side</div>
      <div style={{position: 'absolute', top: 505}}><span style={{color: green}}>Avoid constant clenching</span> —<br />this is what tips it into overgrowth<br />and headaches</div>
      <div style={{position: 'absolute', top: 790}}><span style={{color: green}}>Fix nighttime grinding</span><br />if you have it</div>
      <div style={{position: 'absolute', top: 1000}}><span style={{color: green}}>Comment</span> if your struggling with<br />grinding or chewing</div>
    </div>
    <Img src={asset('tough-meat.png')} style={{position: 'absolute', top: 490, right: 10, width: 330, height: 232, objectFit: 'contain'}} />
    <Img src={asset('jaw-chewing.png')} style={{position: 'absolute', top: 760, right: 2, width: 340, height: 235, objectFit: 'contain'}} />
    <Img src={asset('clenching-man.png')} style={{position: 'absolute', top: 1030, right: 2, width: 334, height: 240, objectFit: 'contain'}} />
    <Img src={asset('night-grinding.png')} style={{position: 'absolute', top: 1320, right: 6, width: 332, height: 230, objectFit: 'contain'}} />
    <Footer top={1835} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={475} size={94} lineHeight={1.36}>
      <div>YOUR TEMPLES AREN’T</div><div>JUST AGING.</div><div>THEY’RE UNDER-TRAINED.</div>
    </Headline>
    <AppCTA />
    <Footer top={1835} />
  </Paper>
);

export const PotentialAITemporalisCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <WhatIsTemporalis key="2" />, <Problem key="3" />, <Fix key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
