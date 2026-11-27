import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post45/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.12)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 220}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number; color?: string}> = ({top = 1836, color = '#817c73'}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, color, fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.12}) => (
  <div style={{position: 'absolute', zIndex: 3, top, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.6}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 3, top: 1108, left: 432, width: 216, height: 216, borderRadius: 46, backgroundColor: '#fffdf9', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 22px rgba(40,34,27,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 140, height: 188, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 4, top: 1355, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 70, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={255} size={119} lineHeight={1.15}>
      <div>HOW YOUR</div><div style={{color: red}}>PLATYSMA</div><div>CHANGES YOUR</div><div>FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 3, top: 812, left: 46, right: 46, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.12, fontWeight: 950}}>(most men have never heard<br />of it)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, top: 950, left: 0, width: 1080, height: 930, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1850} color="#f4f1eb" />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', zIndex: 4, top: 420, left: 48, width: 460, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', zIndex: 4, top: 420, right: 48, width: 460, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 2, top: 570, left: 540, width: 3, height: 800, backgroundColor: '#26231f'}} />
    <Img src={asset('before.png')} style={{position: 'absolute', zIndex: 2, top: 575, left: 30, width: 510, height: 730, objectFit: 'contain', objectPosition: 'center top', filter: 'saturate(.72) contrast(.88) brightness(1.06)'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', zIndex: 2, top: 575, right: 30, width: 510, height: 730, objectFit: 'contain', objectPosition: 'center top', filter: 'saturate(1.08) contrast(1.14)'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1430, left: 50, right: 50, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: bodyFont, fontWeight: 950, fontStyle: 'italic', fontSize: 39}}>
      <span>SLIDE TO LEARN</span><span style={{fontSize: 62, lineHeight: 0.8}}>→</span>
    </div>
    <Footer top={1832} />
  </Paper>
);

const WhatIs: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={270} size={121} lineHeight={1.1}><div>WHAT IS THE</div><div style={{color: red}}>PLATYSMA?</div></Headline>
    <Img src={asset('anatomy-platysma.png')} style={{position: 'absolute', zIndex: 2, top: 605, left: 30, width: 495, height: 435, objectFit: 'contain'}} />
    <Img src={asset('anatomy-skull.png')} style={{position: 'absolute', zIndex: 2, top: 605, right: 30, width: 495, height: 435, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1055, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.2, fontWeight: 950}}>
      A broad, thin muscle running from<br />your chest and shoulders all the way<br />up into your jawline and lower face.<br />It’s attached <span style={{color: red}}>directly to skin</span> instead<br />of bone — which is exactly why it<br />has so much pull over your jawline<br />definition.
    </div>
    <Footer top={1846} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={258} size={132} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <Img src={asset('problem-bands.png')} style={{position: 'absolute', zIndex: 2, top: 570, left: 4, width: 365, height: 350, objectFit: 'contain'}} />
    <Img src={asset('problem-pull.png')} style={{position: 'absolute', zIndex: 2, top: 570, left: 350, width: 380, height: 350, objectFit: 'contain'}} />
    <Img src={asset('problem-posture.png')} style={{position: 'absolute', zIndex: 2, top: 570, right: 4, width: 365, height: 350, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 962, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>
      <div style={{marginBottom: 20}}>The muscle tightens with age causing <span style={{color: red}}>neck bands</span></div>
      <div style={{marginBottom: 20}}>That tightening curls inward and drags down your jawline</div>
      <div style={{marginBottom: 20}}><span style={{color: red}}>Forward head posture</span> pulls it down daily, before age even factors in</div>
      <div>It tugs your mouth corners too — neck looks worse mid-conversation</div>
    </div>
    <Footer top={1840} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={252} size={137} lineHeight={1.08}>THE <span style={{color: red}}>FIX</span></Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 505, left: 48, width: 660, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.16, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: green}}>Fix forward head posture</span> —<br />stop the daily downward drag</div>
      <div style={{position: 'absolute', top: 295}}><span style={{color: green}}>Chin tucks and resisted neck<br />extension</span> — direct strengthening</div>
      <div style={{position: 'absolute', top: 590}}><span style={{color: green}}>Avoid chronic jaw clenching</span><br />and neck tension</div>
      <div style={{position: 'absolute', top: 920, fontSize: 54, color: ink, letterSpacing: 1}}>SAVE THIS!</div>
    </div>
    <Img src={asset('fix-posture.png')} style={{position: 'absolute', zIndex: 2, top: 485, right: 20, width: 400, height: 255, objectFit: 'contain'}} />
    <Img src={asset('fix-chin-tuck.png')} style={{position: 'absolute', zIndex: 2, top: 785, right: 20, width: 400, height: 260, objectFit: 'contain'}} />
    <Img src={asset('fix-jaw-clench.png')} style={{position: 'absolute', zIndex: 2, top: 1080, right: 20, width: 400, height: 290, objectFit: 'contain'}} />
    <Footer top={1846} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={330} size={97} lineHeight={1.25}>
      <div>YOUR JAWLINE ISN’T</div><div>JUST WEAK.</div><div>YOUR NECK MUSCLE IS</div><div>QUIETLY PULLING IT</div><div>DOWN.</div>
    </Headline>
    <AppCTA />
    <div style={{position: 'absolute', zIndex: 5, top: 1690, left: 60, right: 60, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 34, lineHeight: 1.12, fontWeight: 950}}>(Send this to your friend<br />with a weak jawline)</div>
    <Footer top={1850} color="#f4f1eb" />
  </Paper>
);

export const PotentialAIPlatysmaCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatIs key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};


