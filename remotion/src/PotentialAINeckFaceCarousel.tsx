import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c82f2b';
const green = '#27834a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post20/${name}`);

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

const AppCTA: React.FC = () => (
  <>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1025, left: 455, width: 170, height: 170, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1210, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.09}}>
      <div style={{fontSize: 44, fontWeight: 950}}>DOWNLOAD</div>
      <div style={{fontSize: 76, fontWeight: 950, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 44, fontWeight: 900}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 270, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.12, letterSpacing: 0.3}}>
      <div>HOW YOUR</div><div><span style={{color: red}}>NECK</span> CHANGES</div><div>YOUR FACE</div>
    </div>
    <div style={{position: 'absolute', top: 655, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.15, fontWeight: 900}}>(The hidden reason your not attractive)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 805, left: 45, width: 990, height: 1115, objectFit: 'contain', objectPosition: 'center top'}} />
    <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 5, pointerEvents: 'none'}} viewBox="0 0 1080 1920">
      <defs><marker id="neckCoverArrow20" markerUnits="userSpaceOnUse" markerWidth="25" markerHeight="25" refX="22" refY="12" orient="auto"><path d="M0,1 L24,12 L0,23 Z" fill={red} /></marker></defs>
      <path d="M856 1420 Q768 1435 648 1463" stroke={red} strokeWidth="12" fill="none" markerEnd="url(#neckCoverArrow20)" />
    </svg>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 335, left: 24, width: 505, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>BEFORE</div>
    <div style={{position: 'absolute', top: 335, right: 24, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', left: 32, top: 530, width: 1016, height: 860, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 475, left: 539, height: 900, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1450, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.14, fontWeight: 950, fontStyle: 'italic', color: '#494743'}}>
      HERES THE DIFFERENCE, AND<br />HOW YOU CAN DO THE SAME
    </div>
    <Footer top={1765} />
  </Paper>
);

const Anatomy: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 102, lineHeight: 1.13}}>
      <div>WHY YOUR <span style={{color: red}}>NECK</span></div><div>MATTERS MORE</div><div>THAN YOU THINK</div>
    </div>
    <Img src={asset('anatomy.png')} style={{position: 'absolute', top: 625, left: 8, width: 1064, height: 350, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1000, left: 58, right: 58, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.16, fontWeight: 900}}>
      <p style={{margin: '0 0 20px'}}>Your neck is the frame for everything above it — jaw, face, hairline. A thick neck makes a strong jaw look stronger and widens your head-to-shoulder ratio</p>
      <p style={{margin: 0}}>Forward head posture pulls the entire neck-to-jaw frame down and back. So even a genuinely strong jaw reads as recessed once the frame behind it collapses</p>
    </div>
    <div style={{position: 'absolute', top: 1602, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, fontWeight: 950, fontStyle: 'italic'}}>SWIPE TO SEE WHAT TO DO <span style={{fontSize: 60, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1780} />
  </Paper>
);

const Step: React.FC<{top: number; num: string; title: string; lines: React.ReactNode}> = ({top, num, title, lines}) => (
  <div style={{position: 'absolute', top, left: 58, width: 560, fontFamily: bodyFont, lineHeight: 1.12}}>
    <div style={{fontSize: 56, lineHeight: 1.05, fontWeight: 950}}>{num} / <span style={{color: red}}>{title}</span></div>
    <div style={{marginTop: 10, fontSize: 42, lineHeight: 1.17, fontWeight: 900}}>{lines}</div>
  </div>
);

const Train: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 130, lineHeight: 1.05}}>HOW TO TRAIN IT</div>
    <Step top={430} num="01" title="Neck curls" lines={<>The fastest way to<br />build a thicker neck -<br />3 sets of 12 controlled<br />reps, 2-3x a week —<br />neck muscle responds<br />quickly compared to<br />most other muscle groups</>} />
    <Img src={asset('neck-curls.png')} style={{position: 'absolute', top: 435, right: 15, width: 400, height: 315, objectFit: 'contain'}} />
    <Step top={860} num="02" title="Chin tucks" lines={<>Fix posture and hyoid<br />aswell to help increase<br />the appeal</>} />
    <Img src={asset('chin-tuck.png')} style={{position: 'absolute', top: 850, right: 28, width: 365, height: 260, objectFit: 'contain'}} />
    <Step top={1130} num="03" title="Shrugs" lines={<>Every back day to add<br />width and build traps to<br />help proportions</>} />
    <Img src={asset('shrugs.png')} style={{position: 'absolute', top: 1120, right: 25, width: 355, height: 350, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1530, left: 155, right: 155, padding: '23px 18px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.12, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS AND<br />MEASURE YOURS</div>
    <Footer top={1780} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 280, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 102, lineHeight: 1.18}}>
      <div>YOU CANT BUILD YOUR</div><div>FACIAL ATTRACTIVENESS</div><div>WITHOUT BUILDING</div><div>THE BASE</div>
    </div>
    <div style={{position: 'absolute', top: 845, left: 58, right: 58, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 950}}>(SEND THIS TO SOMEONE<br />WITH A SKINNY NECK)</div>
    <AppCTA />
    <Footer top={1795} />
  </Paper>
);

export const PotentialAINeckFaceCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Anatomy key="3" />, <Train key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};




