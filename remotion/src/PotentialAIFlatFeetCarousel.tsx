import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c92f2b';
const green = '#258440';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post18/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.16)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 800, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', zIndex: 9, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 22, fontWeight: 800, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const AppCTA: React.FC = () => (
  <>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1280, left: 465, width: 150, height: 150, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1440, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.12}}>
      <div style={{fontSize: 38, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 68, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 38, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.16, letterSpacing: 1}}>
      <div>HOW TO</div><div>ACTUALLY FIX</div><div style={{color: red}}>FLAT FEET</div>
    </div>
    <div style={{position: 'absolute', top: 755, left: 85, right: 85, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 900}}>(The problem most people<br />have and no one fixes)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 885, left: -8, width: 1100, height: 1040, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 1690, left: 350, width: 300, height: 4, backgroundColor: red, transform: 'rotate(-13deg)', transformOrigin: 'left center'}} />
    <div style={{position: 'absolute', zIndex: 6, top: 1515, left: 592, width: 405, height: 405, border: `5px solid ${red}`, borderRadius: '50%', overflow: 'hidden', backgroundColor: 'rgba(243,240,233,0.28)'}}>
      <Img src={asset('foot-inset.png')} style={{position: 'absolute', top: 78, left: -25, width: 450, height: 245, objectFit: 'contain'}} />
    </div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 330, left: 22, width: 505, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>BEFORE</div>
    <div style={{position: 'absolute', top: 330, right: 22, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', left: 0, top: 535, width: 1080, height: 940, objectFit: 'cover', objectPosition: 'center center'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 480, left: 539, height: 1000, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1535, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, fontWeight: 900, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 60, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <Footer top={1765} />
  </Paper>
);

const BoneAnatomy: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.16}}>
      <div>WHAT ACTUALLY</div><div><span style={{color: red}}>CAUSES</span> IT?</div>
    </div>
    <Img src={asset('anatomy-pair.png')} style={{position: 'absolute', top: 570, left: 0, width: 1080, height: 430, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 760, left: 226, width: 210, textAlign: 'center', fontFamily: bodyFont, fontSize: 24, lineHeight: 1.05, fontWeight: 800}}>SPRING<br />LIGAMENT</div>
    <div style={{position: 'absolute', zIndex: 2, top: 760, left: 640, width: 200, textAlign: 'center', fontFamily: bodyFont, fontSize: 24, lineHeight: 1.05, fontWeight: 800}}>PLANTAR<br />FASCIA</div>
    <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 2, pointerEvents: 'none'}} viewBox="0 0 1080 1920">
      <defs><marker id="arrow18" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" refX="17" refY="10" orient="auto"><path d="M0,1 L18,10 L0,19 Z" fill={red} /></marker></defs>
      <path d="M355 822 L405 877" stroke={red} strokeWidth="7" fill="none" markerEnd="url(#arrow18)" />
      <path d="M770 826 L850 917" stroke={red} strokeWidth="7" fill="none" markerEnd="url(#arrow18)" />
    </svg>
    <div style={{position: 'absolute', top: 1030, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, lineHeight: 1.12, fontWeight: 900}}>
      Most people blame the<br /><span style={{color: red}}>posterior tibialis tendon</span> for a<br />collapsed arch. But your<br /><span style={{color: green}}>plantar fascia and spring</span><br /><span style={{color: green}}>ligament</span> are actually the<br />primary tissues preventing<br />your arch from flattening.<br /><span style={{color: red}}>When these structures weaken</span><br /><span style={{color: red}}>the arch collapses</span> and stays<br />there.
    </div>
    <div style={{position: 'absolute', top: 1620, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, fontWeight: 900, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO FIX IT <span style={{fontSize: 58, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1780} />
  </Paper>
);

const Step: React.FC<{top: number; num: string; title: React.ReactNode; children: React.ReactNode}> = ({top, num, title, children}) => (
  <div style={{position: 'absolute', top, left: 70, width: 650, fontFamily: bodyFont, lineHeight: 1.12}}>
    <div style={{fontSize: 46, lineHeight: 1.08, fontWeight: 900}}>{num} / <span style={{color: red}}>{title}</span></div>
    <div style={{marginTop: 12, fontSize: 36, lineHeight: 1.18, fontWeight: 800}}>{children}</div>
  </div>
);

const FixIt: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 255, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.12}}>HOW TO <span style={{color: red}}>FIX</span> IT</div>
    <Step top={440} num="01" title="Short foot excersize">Draw your arch upward without<br />curling your toes, hold 5<br />seconds, 10 reps</Step>
    <Img src={asset('shortfoot.png')} style={{position: 'absolute', top: 420, right: 36, width: 350, height: 240, objectFit: 'contain'}} />
    <Step top={700} num="02" title="Towel scrunches">Scrunch a towel using only<br />your toes, 3 sets</Step>
    <Img src={asset('towel.png')} style={{position: 'absolute', top: 660, right: 20, width: 390, height: 330, objectFit: 'contain'}} />
    <Step top={970} num="03" title={<>Banded ankle<br />inversion</>}>Direct posterior tibialis<br />strengthening</Step>
    <Img src={asset('band.png')} style={{position: 'absolute', top: 940, right: 14, width: 410, height: 340, objectFit: 'contain'}} />
    <Step top={1270} num="04" title="Marble pickups">Doesn't have to be marbles,<br />anything small works like<br />rocks ext.</Step>
    <Img src={asset('marbles.png')} style={{position: 'absolute', top: 1225, right: 18, width: 400, height: 300, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1600, left: 240, right: 240, padding: '22px 20px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.12, fontWeight: 900, textDecoration: 'underline'}}>SAVE THIS AND START<br />TODAY</div>
    <Footer top={1765} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 310, left: 34, right: 34, textAlign: 'center', fontFamily: displayFont, fontSize: 104, lineHeight: 1.28}}>
      <div>FIX YOUR FLAT FEET</div><div>AND NOTICE</div><div>BENEFITS YOU</div><div>NEVER REALISED</div><div>YOU MISSED</div>
    </div>
    <div style={{position: 'absolute', top: 1120, left: 65, right: 65, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.36, fontWeight: 900}}>(COMMENT IF YOU THINK YOUR<br />FEET ARE FLATTER THAN THEY<br />USED TO BE)</div>
    <AppCTA />
    <Footer top={1810} />
  </Paper>
);

export const PotentialAIFlatFeetCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <BoneAnatomy key="3" />, <FixIt key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
