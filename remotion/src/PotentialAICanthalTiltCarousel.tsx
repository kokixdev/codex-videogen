import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 6, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 220}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top = 1840}) => (
  <div style={{position: 'absolute', zIndex: 6, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);
const title: React.CSSProperties = {position: 'absolute', left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontWeight: 900, lineHeight: 1.2};
const copy: React.CSSProperties = {fontFamily: bodyFont, fontWeight: 950, lineHeight: 1.22};

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 286, fontSize: 106, lineHeight: 1.2}}>
      <div>HOW TO FIX YOUR</div><div style={{color: red}}>NEGATIVE</div><div style={{color: red}}>CANTHAL TILT</div>
    </div>
    <div style={{position: 'absolute', top: 690, left: 34, right: 34, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.18, fontWeight: 950}}>(most men aren’t even trying)</div>
    <div style={{position: 'absolute', zIndex: 3, top: 852, left: 68, color: '#aaa69f', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.1}}>POTENTIAL AI</div>
    <Img src={asset('cover.png')} style={{position: 'absolute', top: 824, left: 40, width: 1000, height: 1300, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1860} />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 424, left: 22, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 142, fontWeight: 900}}>BEFORE</div>
    <div style={{position: 'absolute', top: 424, right: 22, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 142, fontWeight: 900}}>AFTER</div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 706, left: 0, width: 540, height: 820}}><Img src={asset('before.png')} style={{position: 'absolute', top: 0, left: -30, width: 600, height: 762, objectFit: 'contain', objectPosition: 'center top'}} /></div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 706, right: 0, width: 540, height: 820}}><Img src={asset('after.png')} style={{position: 'absolute', top: 0, left: -30, width: 600, height: 762, objectFit: 'contain', objectPosition: 'center top'}} /></div>
    <div style={{position: 'absolute', top: 590, bottom: 338, left: 538, width: 4, backgroundColor: 'rgba(50,45,39,.20)'}} />
    <div style={{position: 'absolute', top: 1510, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 55, fontWeight: 900, letterSpacing: 2}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer top={1848} />
  </Paper>
);

const TiltExplainer: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 267, fontSize: 126, lineHeight: 1.22}}><div>WHAT IS YOUR</div><div style={{color: red}}>CANTHAL TILT?</div></div>
    <Img src={asset('tilt-chart.png')} style={{position: 'absolute', top: 612, left: 10, width: 450, height: 448, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 734, left: 22, width: 112, padding: '2px 3px', backgroundColor: 'rgba(255,253,248,.75)', fontFamily: bodyFont, fontSize: 17, lineHeight: 1.1, fontWeight: 950}}>POSITIVE<br />TILT</div>
    <div style={{position: 'absolute', top: 884, left: 22, width: 112, padding: '2px 3px', backgroundColor: 'rgba(255,253,248,.75)', fontFamily: bodyFont, fontSize: 17, lineHeight: 1.1, fontWeight: 950}}>NEUTRAL<br />TILT</div>
    <div style={{position: 'absolute', top: 1032, left: 22, width: 112, padding: '2px 3px', backgroundColor: 'rgba(255,253,248,.75)', fontFamily: bodyFont, fontSize: 17, lineHeight: 1.1, fontWeight: 950}}>NEGATIVE<br />TILT</div>
    <Img src={asset('grayscale-eyes.png')} style={{position: 'absolute', top: 650, left: 454, width: 292, height: 405, objectFit: 'contain'}} />
    <Img src={asset('color-eye.png')} style={{position: 'absolute', top: 650, right: 10, width: 350, height: 405, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1098, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.2, fontWeight: 950}}>
      The angle between your<br />
      inner and outer eye corners.<br />
      <span style={{color: red}}>Negative</span> reads as tired,<br />
      <span style={{color: green}}>positive</span> reads as sharp.<br />
      Mostly bone and tendon —<br />
      your maxilla forms part of<br />
      the floor beneath, so its<br />
      development plays a role too.
    </div>
    <Footer top={1850} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 250, fontSize: 139, lineHeight: 1.2}}><div>THE</div><div style={{color: red}}>PROBLEM</div></div>
    <Img src={asset('hunter.png')} style={{position: 'absolute', top: 552, left: 28, width: 325, height: 438, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('phone-user.png')} style={{position: 'absolute', top: 584, left: 349, width: 360, height: 390, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('eye-anatomy.png')} style={{position: 'absolute', top: 618, right: 8, width: 372, height: 330, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1000, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 950}}>
      The canthal tilt is largely<br /><span style={{color: red}}>genetic.</span> A long time ago<br />
      hunting and horizon-scanning<br />once built a sharper, upward<br />eye set as default. Now constant<br />close-up screen focus is part of<br />why negative tilt looks more<br />common now — “prey eyes”
    </div>
    <div style={{position: 'absolute', top: 1584, left: 52, right: 52, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.22, fontWeight: 1000}}>But there is lots you can do to<br />influence your canthal tilt</div>
    <Footer top={1854} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 255, fontSize: 142}}><span>THE </span><span style={{color: red}}>FIX</span></div>
    <div style={{position: 'absolute', top: 440, left: 60, width: 620, fontSize: 40, ...copy}}>
      <span style={{color: green}}>Long-distance gazing</span><br />daily retrains your<br />resting muscle tone and<br />habitual eye set
    </div>
    <Img src={asset('bench.png')} style={{position: 'absolute', top: 430, right: 20, width: 400, height: 282, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 730, left: 60, width: 620, fontSize: 40, ...copy}}>
      A <span style={{color: green}}>slight habitual<br />squint</span> builds that sharper<br />look into your default<br />expression
    </div>
    <Img src={asset('squint.png')} style={{position: 'absolute', top: 716, right: 4, width: 414, height: 300, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1044, left: 60, width: 680, fontSize: 39, ...copy}}>
      <span style={{color: green}}>Reduce puffiness</span> —<br />sleep, hydration, less<br />alcohol — shifts your<br />visible baseline
    </div>
    <Img src={asset('water.png')} style={{position: 'absolute', top: 1036, right: 274, width: 132, height: 306, objectFit: 'contain'}} />
    <Img src={asset('clock.png')} style={{position: 'absolute', top: 1060, right: 40, width: 220, height: 268, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1370, left: 60, width: 640, fontSize: 40, ...copy}}>Train your default<br />expression, not the<br />socket itself</div>
    <Img src={asset('owl.png')} style={{position: 'absolute', top: 1352, right: 124, width: 236, height: 248, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1640, left: 24, right: 24, textAlign: 'center', color: green, fontFamily: bodyFont, fontSize: 47, lineHeight: 1.18, fontWeight: 1000}}>SAVE THIS SO YOU DON’T<br />FORGET!</div>
    <Footer top={1860} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 590, fontSize: 96, lineHeight: 1.48}}><div>YOU CAN TRAIN YOUR</div><div>EYES JUST LIKE THE</div><div>REST OF YOUR BODY</div></div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1282, left: 451, width: 178, height: 178, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1485, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 68, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 40, fontWeight: 1000}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1846} />
  </Paper>
);

export const PotentialAICanthalTiltCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <TiltExplainer key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
