import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c92f2b';
const green = '#258440';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post19/${name}`);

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
    <div style={{position: 'absolute', top: 250, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.24, letterSpacing: 1}}>
      <div>HOW TO FIX</div><div>YOUR <span style={{color: red}}>ANTERIOR</span></div><div style={{color: red}}>PELVIC TILT</div>
    </div>
    <div style={{position: 'absolute', top: 755, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.18, fontWeight: 900}}>(Your making it worse every<br />day)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 880, left: 0, width: 1080, height: 1120, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 1410, left: 0, width: '100%', height: '100%', pointerEvents: 'none'}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920"><defs><marker id="arrow19cover" markerUnits="userSpaceOnUse" markerWidth="24" markerHeight="24" refX="5" refY="12" orient="auto"><path d="M24,1 L3,12 L24,23 Z" fill={red} /></marker></defs><path d="M805 18 L645 18" stroke={red} strokeWidth="12" fill="none" markerEnd="url(#arrow19cover)" /></svg>
    </div>
    <div style={{position: 'absolute', zIndex: 6, top: 1250, left: 95, color: '#aaa69e', fontFamily: bodyFont, fontSize: 24, fontWeight: 800, letterSpacing: 1.8}}>POTENTIAL AI</div>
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

const Cause: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.16}}>
      <div>WHAT ACTUALLY</div><div><span style={{color: red}}>CAUSES</span> IT?</div>
    </div>
    <div style={{position: 'absolute', top: 570, left: 425, width: 200, textAlign: 'center', zIndex: 2, fontFamily: bodyFont, fontSize: 24, fontWeight: 800}}>Neutral</div>
    <div style={{position: 'absolute', top: 570, left: 715, width: 310, textAlign: 'center', zIndex: 2, fontFamily: bodyFont, fontSize: 24, fontWeight: 800}}>Anterior Pelvic Tilt</div>
    <Img src={asset('diagrams.png')} style={{position: 'absolute', top: 615, left: 0, width: 1080, height: 380, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 3, top: 695, left: 402, width: 62, height: 62, border: `6px solid ${green}`, borderRadius: '50%', color: green, fontFamily: bodyFont, fontSize: 45, lineHeight: '52px', fontWeight: 900, textAlign: 'center'}}>✓</div>
    <div style={{position: 'absolute', zIndex: 3, top: 695, left: 758, width: 62, height: 62, color: red, fontFamily: bodyFont, fontSize: 72, lineHeight: '62px', fontWeight: 600, textAlign: 'center'}}>×</div>
    <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 3, pointerEvents: 'none'}} viewBox="0 0 1080 1920">
      <defs><marker id="blueArrow19" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" refX="16" refY="9" orient="auto"><path d="M0,1 L17,9 L0,17 Z" fill="#1c92d3" /></marker></defs>
      <path d="M145 900 Q120 845 155 805" stroke="#1c92d3" strokeWidth="7" fill="none" markerEnd="url(#blueArrow19)" />
      <path d="M300 795 Q335 770 350 820" stroke={red} strokeWidth="7" fill="none" />
    </svg>
    <div style={{position: 'absolute', top: 1005, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.12, fontWeight: 900}}>
      <span style={{color: red}}>Tight hip flexors</span> pull the front<br />of your pelvis down, while your<br />glutes and deep core are too<br />weak to pull it back — physical<br />therapists call this <span style={{color: red}}>&quot;gluteal</span><br /><span style={{color: red}}>amnesia.&quot;</span> Your lower back<br />arches excessively to<br /><span style={{color: green}}>compensate</span> for both sides of<br />the imbalance at once. <span style={{color: red}}>Sitting</span><br /><span style={{color: red}}>all day</span> is the biggest cause
    </div>
    <div style={{position: 'absolute', top: 1550, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, fontWeight: 900, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO FIX IT <span style={{fontSize: 58, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1780} />
  </Paper>
);

const Step: React.FC<{top: number; num: string; title: React.ReactNode; children: React.ReactNode}> = ({top, num, title, children}) => (
  <div style={{position: 'absolute', top, left: 70, width: 650, fontFamily: bodyFont, lineHeight: 1.12}}>
    <div style={{fontSize: 46, lineHeight: 1.08, fontWeight: 900}}>{num} / <span style={{color: red}}>{title}</span></div>
    <div style={{marginTop: 12, fontSize: 35, lineHeight: 1.18, fontWeight: 800}}>{children}</div>
  </div>
);

const FixIt: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.12}}>HOW TO <span style={{color: red}}>FIX</span> IT</div>
    <Step top={435} num="01" title="hip flexor stretch">30 seconds each side, 2 rounds</Step>
    <Img src={asset('hip-stretch.png')} style={{position: 'absolute', top: 415, right: 22, width: 410, height: 260, objectFit: 'contain'}} />
    <Step top={685} num="02" title="Glute bridges">3 sets of 12-15, keep your pelvis<br />tucked the entire rep, squeeze<br />hard at the top</Step>
    <Img src={asset('glute-bridge.png')} style={{position: 'absolute', top: 685, right: 4, width: 420, height: 290, objectFit: 'contain'}} />
    <Step top={995} num="03" title={<>Posterior pelvic tilt<br />holds</>}>Flatten your lower back to<br />the floor, 10 reps</Step>
    <Img src={asset('pelvic-tilt.png')} style={{position: 'absolute', top: 990, right: 6, width: 420, height: 265, objectFit: 'contain'}} />
    <Step top={1295} num="03" title="Move every hour">Even 2-3 minutes breaks the<br />shortened position before it<br />sets in</Step>
    <Img src={asset('move-hour.png')} style={{position: 'absolute', top: 1265, right: 0, width: 420, height: 300, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1600, left: 240, right: 240, padding: '22px 20px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.12, fontWeight: 900, textDecoration: 'underline'}}>SAVE THIS AND START<br />TODAY</div>
    <Footer top={1765} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 280, left: 34, right: 34, textAlign: 'center', fontFamily: displayFont, fontSize: 110, lineHeight: 1.3}}>
      <div>YOUR ATP IS</div><div>RUINING YOU</div><div>POSTURE WHICH IS</div><div>RUINING YOUR</div><div>LOOKS</div>
    </div>
    <div style={{position: 'absolute', top: 1120, left: 55, right: 55, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.36, fontWeight: 900}}>(COMMENT IF YOU THINK YOU<br />HAVE ATP&nbsp;)</div>
    <AppCTA />
    <Footer top={1810} />
  </Paper>
);

export const PotentialAIAntPelvicTiltCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Cause key="3" />, <FixIt key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
