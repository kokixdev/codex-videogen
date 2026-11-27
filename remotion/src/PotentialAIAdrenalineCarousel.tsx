import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post50/${name}`);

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

const Footer: React.FC<{top?: number; color?: string}> = ({top = 1837, color = '#817c73'}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, textAlign: 'center', color, fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => (
  <div style={{position: 'absolute', zIndex: 4, top, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 4, top: 1060, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1305, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={245} size={106} lineHeight={1.02}>
      <div>HOW</div><div style={{color: red}}>ADRENALINE</div><div>CHANGES YOUR</div><div>FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 700, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.12, fontWeight: 950}}>(The reason you go pale under pressure)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: -10, top: 790, width: 1100, height: 1080, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer top={1835} color="#f3f0e9" />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 370, left: 46, width: 476, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 52, fontWeight: 900, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 370, right: 46, width: 476, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 52, fontWeight: 900, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 450, bottom: 600, left: 538, width: 3, backgroundColor: '#77736c', opacity: 0.7}} />
    <Img src={asset('before.png')} style={{position: 'absolute', top: 465, left: 26, width: 515, height: 875, objectFit: 'contain'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', top: 465, right: 26, width: 515, height: 875, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1485, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 48, fontWeight: 900, letterSpacing: 1}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer top={1835} />
  </Paper>
);

const WhatIsAdrenaline: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={255} size={118} lineHeight={1.08}><div>WHAT IS</div><div style={{color: red}}>ADRENALINE?</div></Headline>
    <Img src={asset('adrenaline-diagram.png')} style={{position: 'absolute', top: 510, left: 36, width: 1008, height: 500, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1050, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.22, fontWeight: 950}}>
      A hormone your adrenal glands release the second you sense a threat. It <span style={{color: red}}>pulls blood away from your skin</span> and redirects it to your muscles and heart — the actual mechanism behind going pale under pressure
    </div>
    <Footer />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={225} size={118} lineHeight={1.04}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <div style={{position: 'absolute', top: 485, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.19, fontWeight: 950}}>
      You produce the same adrenaline for a interview as your ancestors did for hunting — that mismatch is what’s damaging your adrenaline function
    </div>
    <Img src={asset('prehistoric-hunt.png')} style={{position: 'absolute', top: 705, left: 30, width: 450, height: 330, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 810, left: 470, width: 140, textAlign: 'center', color: red, fontSize: 88, fontWeight: 1000}}>→</div>
    <Img src={asset('interview.png')} style={{position: 'absolute', top: 720, right: 22, width: 470, height: 300, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1040, left: 58, width: 600, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.18, fontWeight: 950}}>
      <span style={{color: red}}>Constant caffeine</span> keeps stacking artificial spikes on top of real ones
    </div>
    <Img src={asset('redbull-coffee-labelled.png')} style={{position: 'absolute', top: 1020, right: 30, width: 360, height: 250, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1355, left: 58, width: 600, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.18, fontWeight: 950}}>
      <span style={{color: red}}>Doom-scrolling</span> and notifications trigger the same false alarm all day
    </div>
    <Img src={asset('doom-scroll.png')} style={{position: 'absolute', top: 1310, right: 16, width: 390, height: 335, objectFit: 'contain'}} />
    <Footer />
  </Paper>
);

const Fix: React.FC = () => {
  const rows = [
    {y: 445, text: <><span style={{color: green}}>Cold exposure</span> — trains your vessels to recover faster after a spike</>, image: 'cold-plunge.png', w: 330},
    {y: 700, text: <><span style={{color: green}}>Slow nasal breathing</span> — brings blood back to your skin quicker</>, image: 'nasal-breathing.png', w: 340},
    {y: 955, text: <><span style={{color: green}}>Cut excess caffeine</span> — stop stacking spikes on top of real ones</>, image: 'monster-coffee-labelled.png', w: 350},
    {y: 1210, text: <><span style={{color: green}}>Citrus and peppers</span> — vitamin C supports the vessels adrenaline constricts</>, image: 'citrus-peppers.png', w: 350},
    {y: 1465, text: <><span style={{color: green}}>Sleep well</span> — keeps your baseline from staying elevated all day</>, image: 'alarm-clock.png', w: 290},
  ];
  return (
    <Paper>
      <Header />
      <Headline top={238} size={124} lineHeight={1.05}>THE <span style={{color: red}}>FIX</span></Headline>
      {rows.map((row, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', top: row.y, left: 58, width: 650, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.2, fontWeight: 950}}>{row.text}</div>
          <Img src={asset(row.image)} style={{position: 'absolute', top: row.y - 25, right: 20, width: row.w, height: 220, objectFit: 'contain'}} />
        </React.Fragment>
      ))}
      <Footer />
    </Paper>
  );
};

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={330} size={88} lineHeight={1.31}>
      <div>YOUR FACE ISN’T</div><div>BETRAYING YOU.</div><div>YOUR ADRENAL GLANDS</div><div>ARE JUST FASTER</div><div>THAN YOU ARE.</div>
    </Headline>
    <AppCTA />
    <div style={{position: 'absolute', top: 1640, left: 72, right: 72, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 35, lineHeight: 1.18, fontWeight: 950}}>(SEND THIS TO A FRIEND WHO GOES WHITE BEFORE A PRESENTATION)</div>
    <Footer top={1835} />
  </Paper>
);

export const PotentialAIAdrenalineCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatIsAdrenaline key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
