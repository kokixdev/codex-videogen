import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post53/${name}`);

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
    <div style={{position: 'absolute', zIndex: 4, top: 1200, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1450, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={275} size={104} lineHeight={1.06}>
      <div>HOW YOUR</div><div><span style={{color: red}}>WALK</span> CHANGES</div><div>YOUR FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 650, left: 300, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.12, fontWeight: 950}}>(most men have never connected the two)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: 60, top: 740, width: 930, height: 1140, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 370, left: 46, width: 476, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 52, fontWeight: 900, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 370, right: 46, width: 476, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 52, fontWeight: 900, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 450, bottom: 600, left: 538, width: 3, backgroundColor: '#77736c', opacity: 0.72}} />
    <Img src={asset('before.png')} style={{position: 'absolute', top: 510, left: 20, width: 520, height: 840, objectFit: 'contain'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', top: 510, right: 20, width: 520, height: 840, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1485, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 48, fontWeight: 900, letterSpacing: 1}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer />
  </Paper>
);

const WhatsHappening: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={260} size={102} lineHeight={1.14}><div>WHAT’S ACTUALLY</div><div>HAPPENING?</div></Headline>
    <Img src={asset('fascia-1.png')} style={{position: 'absolute', top: 635, left: 0, width: 370, height: 505, objectFit: 'contain'}} />
    <Img src={asset('fascia-2.png')} style={{position: 'absolute', top: 635, left: 355, width: 370, height: 505, objectFit: 'contain'}} />
    <Img src={asset('fascia-3.png')} style={{position: 'absolute', top: 635, right: 0, width: 430, height: 505, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1175, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.2, fontWeight: 950}}>
      Your body is one connected <span style={{color: red}}>fascia chain</span> — feet, hips, spine, jaw. Instability or imbalance in your hips and gait travels <span style={{color: green}}>all the way</span> up to your neck and jaw, which is part of why forward head posture and jaw tension often show up together.
    </div>
    <Footer />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={235} size={122} lineHeight={1.04}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <Img src={asset('problem-1.png')} style={{position: 'absolute', top: 590, left: 20, width: 400, height: 410, objectFit: 'contain'}} />
    <Img src={asset('problem-2.png')} style={{position: 'absolute', top: 630, left: 355, width: 390, height: 340, objectFit: 'contain'}} />
    <Img src={asset('problem-3.png')} style={{position: 'absolute', top: 600, right: 12, width: 360, height: 400, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1020, left: 74, right: 74, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 950}}><span style={{color: red}}>Overstriding</span> — landing heel-first disrupts the whole chain</div>
    <div style={{position: 'absolute', top: 1210, left: 74, right: 74, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 950}}><span style={{color: red}}>Modern cushioned trainers</span> let bad mechanics go unnoticed for years</div>
    <div style={{position: 'absolute', top: 1430, left: 74, right: 74, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 950}}><span style={{color: red}}>Zero grounding</span> — most men never walk barefoot</div>
    <Footer />
  </Paper>
);

const Fix: React.FC = () => {
  const rows = [
    {y: 470, text: <><span style={{color: green}}>Walk with a neutral pelvis</span> — don’t overarch or tuck</>, image: 'neutral-posture.png', w: 290, h: 225},
    {y: 710, text: <><span style={{color: green}}>Land mid-foot</span>, not heavy heel strikes</>, image: 'midfoot.png', w: 330, h: 205},
    {y: 920, text: <><span style={{color: green}}>Keep shoulders back</span> and head stacked over your spine</>, image: 'stacked-head.png', w: 280, h: 240},
    {y: 1165, text: <><span style={{color: green}}>Release jaw tension daily</span> — it directly relieves tension lower down the chain</>, image: 'jaw-release.png', w: 300, h: 225},
    {y: 1460, text: <span style={{color: green}}>Relax!</span>, image: 'relax.png', w: 340, h: 300},
  ];
  return (
    <Paper>
      <Header />
      <Headline top={225} size={124}>THE <span style={{color: red}}>FIX</span></Headline>
      {rows.map((row, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', top: row.y, left: 70, width: 650, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.18, fontWeight: 950}}>{row.text}</div>
          <Img src={asset(row.image)} style={{position: 'absolute', top: row.y - 22, right: 16, width: row.w, height: row.h, objectFit: 'contain'}} />
        </React.Fragment>
      ))}
      <Footer />
    </Paper>
  );
};

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={420} size={91} lineHeight={1.27}><div>YOUR FACE ISN’T</div><div>SEPARATE FROM HOW</div><div>YOU MOVE.</div></Headline>
    <Headline top={890} size={96} lineHeight={1.24}><div>IT’S THE TOP OF THE</div><div>SAME CHAIN.</div></Headline>
    <AppCTA />
    <Footer />
  </Paper>
);

export const PotentialAIWalkFasciaCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatsHappening key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
