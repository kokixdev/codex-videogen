import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post44/' + name);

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

const Footer: React.FC<{top?: number}> = ({top = 1836}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.12}) => (
  <div style={{position: 'absolute', zIndex: 3, top, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.6}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 3, top: 1185, left: 432, width: 216, height: 216, borderRadius: 46, backgroundColor: '#fffdf9', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 22px rgba(40,34,27,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 140, height: 188, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 4, top: 1430, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 70, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={278} size={119} lineHeight={1.15}>
      <div>IMPROVE YOUR</div><div><span style={{color: red}}>CONTRAST</span> TO</div><div>LOOK ATTRACTIVE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 3, top: 692, left: 46, right: 46, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.12, fontWeight: 950}}>(The quickest way to look<br />better)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, top: 850, left: 15, width: 1050, height: 1030, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1850} />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', zIndex: 4, top: 420, left: 48, width: 460, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', zIndex: 4, top: 420, right: 48, width: 460, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 2, top: 570, left: 540, width: 3, height: 800, backgroundColor: '#26231f'}} />
    <Img src={asset('before.png')} style={{position: 'absolute', zIndex: 2, top: 575, left: 30, width: 510, height: 730, objectFit: 'contain', objectPosition: 'center top'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', zIndex: 2, top: 575, right: 30, width: 510, height: 730, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1430, left: 50, right: 50, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: bodyFont, fontWeight: 950, fontStyle: 'italic', fontSize: 39}}>
      <span>SLIDE TO LEARN</span><span style={{fontSize: 62, lineHeight: 0.8}}>→</span>
    </div>
    <Footer top={1832} />
  </Paper>
);

const Understanding: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={248} size={112} lineHeight={1.12}><div>UNDERSTANDING</div><div>FACIAL</div><div style={{color: red}}>CONTRAST</div></Headline>
    <Img src={asset('face-contrast-high.png')} style={{position: 'absolute', zIndex: 2, top: 675, left: 5, width: 365, height: 410, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('face-contrast-center.png')} style={{position: 'absolute', zIndex: 2, top: 675, left: 355, width: 370, height: 410, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('face-contrast-soft.png')} style={{position: 'absolute', zIndex: 2, top: 675, right: 5, width: 365, height: 410, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1107, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.2, fontWeight: 950}}>
      Every light feature needs a dark<br />anchor. Light iris, dark limbal ring.<br />White sclera, dark lashes. That<br />boundary is what makes a striking<br />look — not the features alone.
    </div>
    <Footer top={1846} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={260} size={132} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 625, left: 48, width: 680, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.14, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: red}}>No sunlight</span> or time<br />outdoors - dulls skin</div>
      <div style={{position: 'absolute', top: 204}}><span style={{color: red}}>Poor diet</span> - also dulls skin</div>
      <div style={{position: 'absolute', top: 400}}><span style={{color: red}}>Weak health</span> - weaker health<br />indicators</div>
      <div style={{position: 'absolute', top: 596}}><span style={{color: red}}>Unkempt hair and brows</span> - hard<br />to contrast against</div>
      <div style={{position: 'absolute', top: 792}}><span style={{color: red}}>Wrong clothing tones</span> - pulls<br />attention elsewhere</div>
    </div>
    <Img src={asset('problem-office.png')} style={{position: 'absolute', zIndex: 2, top: 598, right: 16, width: 332, height: 188, objectFit: 'contain'}} />
    <Img src={asset('problem-burger.png')} style={{position: 'absolute', zIndex: 2, top: 790, right: 22, width: 315, height: 185, objectFit: 'contain'}} />
    <Img src={asset('problem-sick.png')} style={{position: 'absolute', zIndex: 2, top: 980, right: 18, width: 320, height: 190, objectFit: 'contain'}} />
    <Img src={asset('problem-hair.png')} style={{position: 'absolute', zIndex: 2, top: 1170, right: 14, width: 330, height: 195, objectFit: 'contain'}} />
    <Img src={asset('problem-clothing-fullbody.png')} style={{position: 'absolute', zIndex: 2, top: 1365, right: 17, width: 325, height: 200, objectFit: 'contain'}} />
    <Footer top={1840} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={252} size={137} lineHeight={1.08}>THE <span style={{color: red}}>FIX</span></Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 480, left: 48, width: 680, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: green}}>White teeth</span> — get them whitened</div>
      <div style={{position: 'absolute', top: 205}}><span style={{color: green}}>White sclera</span> — hydration, sleep,<br />less alcohol and screens</div>
      <div style={{position: 'absolute', top: 410}}><span style={{color: green}}>Dark lashes</span> — (optional dye)</div>
      <div style={{position: 'absolute', top: 615}}><span style={{color: green}}>Little vaseline</span> on eyebrows<br />before night out</div>
      <div style={{position: 'absolute', top: 820}}><span style={{color: green}}>Neat hair</span>, darkened if it’s<br />washing you out</div>
      <div style={{position: 'absolute', top: 1025}}><span style={{color: green}}>Controlled sun exposure</span> —<br />shift tone on purpose</div>
    </div>
    <Img src={asset('fix-teeth.png')} style={{position: 'absolute', zIndex: 2, top: 455, right: 24, width: 280, height: 190, objectFit: 'contain'}} />
    <Img src={asset('fix-sclera-clean.png')} style={{position: 'absolute', zIndex: 2, top: 660, right: 24, width: 280, height: 190, objectFit: 'contain'}} />
    <Img src={asset('fix-lashes.png')} style={{position: 'absolute', zIndex: 2, top: 865, right: 24, width: 280, height: 190, objectFit: 'contain'}} />
    <Img src={asset('fix-vaseline.png')} style={{position: 'absolute', zIndex: 2, top: 1070, right: 24, width: 280, height: 190, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 1164, right: 82, width: 160, color: '#174f9a', fontFamily: bodyFont, fontSize: 23, fontWeight: 1000, textAlign: 'center'}}>Vaseline</div>
    <Img src={asset('fix-neat-hair.png')} style={{position: 'absolute', zIndex: 2, top: 1275, right: 24, width: 280, height: 190, objectFit: 'contain'}} />
    <Img src={asset('fix-sun.png')} style={{position: 'absolute', zIndex: 2, top: 1480, right: 24, width: 280, height: 190, objectFit: 'contain'}} />
    <Footer top={1846} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={426} size={101} lineHeight={1.28}>
      <div>YOUR FEATURES</div><div>AREN’T THE WHOLE</div><div>PICTURE.</div><div style={{marginTop: 70}}>WHAT SURROUNDS</div><div>THEM IS.</div>
    </Headline>
    <AppCTA />
    <Footer top={1842} />
  </Paper>
);

export const PotentialAIFacialContrastCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Understanding key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};

