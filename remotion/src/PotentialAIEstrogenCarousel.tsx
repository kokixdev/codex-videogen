import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post49/${name}`);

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
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.08}) => (
  <div style={{position: 'absolute', zIndex: 4, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>
);
const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 4, top: 1220, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1470, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={284} size={112} lineHeight={1.08}>
      <div>HOW <span style={{color: red}}>ESTROGEN</span></div><div>IS CHANGING</div><div>YOUR FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 665, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.12, fontWeight: 950}}>(most men have too much)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: -12, top: 765, width: 1104, height: 1145, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer top={1838} color="#f3f0e9" />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', zIndex: 5, top: 364, left: 28, width: 492, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 117, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', zIndex: 5, top: 364, right: 28, width: 492, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 117, lineHeight: 1}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 3, top: 530, left: 539, height: 895, width: 3, backgroundColor: ink}} />
    <Img src={asset('before.png')} style={{position: 'absolute', zIndex: 2, left: 12, top: 600, width: 526, height: 700, objectFit: 'cover', objectPosition: 'center top'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', zIndex: 2, right: 12, top: 600, width: 526, height: 700, objectFit: 'cover', objectPosition: 'center top', filter: 'contrast(1.04) saturate(1.04)'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 1510, left: 40, right: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: bodyFont, fontSize: 40, fontStyle: 'italic', fontWeight: 950}}><span>SLIDE TO LEARN</span><span style={{fontSize: 62, lineHeight: 0.8, fontStyle: 'normal'}}>→</span></div>
    <Footer top={1805} />
  </Paper>
);

const WhatIsEstrogen: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={250} size={103} lineHeight={1.1}><div>WHAT IS</div><div><span style={{color: red}}>ESTROGEN</span> IN</div><div>MEN?</div></Headline>
    <Img src={asset('estrogen-conversion.png')} style={{position: 'absolute', top: 602, left: 18, width: 1044, height: 350, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 985, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>
      About <span style={{color: red}}>90%</span> of a man’s estrogen comes from his own testosterone, converted by an enzyme called <span style={{color: red}}>aromatase</span>. It’s essential in small amounts — bone health, libido — but body fat contains this same enzyme, so more fat means more of your testosterone gets converted away.
    </div>
    <Footer top={1838} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={252} size={118} lineHeight={1.06}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <Img src={asset('body-fat-loop.png')} style={{position: 'absolute', top: 540, left: 24, width: 1032, height: 472, objectFit: 'contain', filter: 'contrast(1.08)'}} />
    <div style={{position: 'absolute', top: 1050, left: 68, right: 68, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.2, fontWeight: 950}}>
      High body fat - more testosterone converted to estrogen - excess estrogen encourages more fat storage (<span style={{color: red}}>stuck in a loop</span>)
    </div>
    <div style={{position: 'absolute', top: 1450, left: 68, right: 68, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.2, fontWeight: 950}}>
      Excess estrogen pulls in water, <span style={{color: red}}>softening and puffing out your face</span>
    </div>
    <Footer top={1838} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={250} size={126} lineHeight={1.08}>THE <span style={{color: red}}>FIX</span></Headline>
    <div style={{position: 'absolute', top: 505, left: 58, width: 704, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.13, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: green}}>Lower body fat</span> — cuts the<br />amount of aromatase</div>
      <div style={{position: 'absolute', top: 280}}><span style={{color: green}}>Zinc and magnesium</span> — both help<br />suppress aromatase naturally</div>
      <div style={{position: 'absolute', top: 560}}><span style={{color: green}}>Cut back alcohol</span> — stop<br />increasing aromatase activity</div>
      <div style={{position: 'absolute', top: 840}}><span style={{color: green}}>Strength training</span> — improves<br />your testosterone-to-estrogen<br />ratio over time</div>
    </div>
    <Img src={asset('lean-torso.png')} style={{position: 'absolute', top: 470, right: 4, width: 315, height: 240, objectFit: 'contain'}} />
    <Img src={asset('zinc-foods.png')} style={{position: 'absolute', top: 755, right: 10, width: 310, height: 215, objectFit: 'contain'}} />
    <Img src={asset('beer-whiskey-labelled.png')} style={{position: 'absolute', top: 1035, right: 10, width: 315, height: 228, objectFit: 'contain'}} />
    <Img src={asset('strength-training.png')} style={{position: 'absolute', top: 1322, right: -5, width: 338, height: 260, objectFit: 'contain'}} />
    <Footer top={1838} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={380} size={87} lineHeight={1.18}>
      <div>YOUR FACE ISN’T JUST</div><div>AGING.</div><div>IT’S YOUR OWN</div><div>HORMONES WORKING</div><div>AGAINST YOU.</div>
    </Headline>
    <div style={{position: 'absolute', top: 995, left: 44, right: 44, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.2, fontWeight: 950}}>(SEND THIS TO A FRIEND WITH TOO MUCH<br />ESTROGEN)</div>
    <AppCTA />
    <Footer top={1845} />
  </Paper>
);

export const PotentialAIEstrogenCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatIsEstrogen key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
