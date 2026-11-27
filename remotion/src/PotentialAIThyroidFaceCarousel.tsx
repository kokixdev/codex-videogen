import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post51/${name}`);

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
  <div style={{position: 'absolute', zIndex: 4, top, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 4, top: 1100, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1350, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={280} size={104} lineHeight={1.05}>
      <div>HOW YOUR</div><div><span style={{color: red}}>THYROID</span> SHAPES</div><div>YOUR FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 635, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.12, fontWeight: 950}}>(most men have never heard of it)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: -8, top: 770, width: 1100, height: 1095, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 370, left: 46, width: 476, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 52, fontWeight: 900, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 370, right: 46, width: 476, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 52, fontWeight: 900, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 450, bottom: 600, left: 538, width: 3, backgroundColor: '#77736c', opacity: 0.72}} />
    <Img src={asset('before.png')} style={{position: 'absolute', top: 465, left: 26, width: 515, height: 875, objectFit: 'contain'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', top: 465, right: 26, width: 515, height: 875, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1485, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 48, fontWeight: 900, letterSpacing: 1}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer />
  </Paper>
);

const WhatIsThyroid: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={245} size={112} lineHeight={1.1}><div>WHAT IS YOUR</div><div style={{color: red}}>THYROID?</div></Headline>
    <Img src={asset('thyroid-diagram.png')} style={{position: 'absolute', top: 560, left: 24, width: 1032, height: 500, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1080, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.22, fontWeight: 950}}>
      A gland in your neck that controls your <span style={{color: red}}>metabolism</span>, skin cell turnover, and fluid balance. When it’s underactive, your face is often the <span style={{color: red}}>first place</span> it shows
    </div>
    <Footer />
  </Paper>
);

const Signs: React.FC = () => {
  const rows = [
    {y: 500, text: <><span style={{color: red}}>Outer-third eyebrow thinning</span> — doctors call it the Hertoghe sign</>, image: 'eyebrow.png', w: 300, h: 190},
    {y: 755, text: <><span style={{color: red}}>Puffiness</span> around the eyes and jaw</>, image: 'puffiness.png', w: 290, h: 200},
    {y: 1005, text: <>A softer, <span style={{color: red}}>less defined jawline</span> mistaken for weight gain</>, image: 'jawline.png', w: 300, h: 210},
    {y: 1260, text: <>Dry, dull, <span style={{color: red}}>pale skin</span></>},
  ];
  return (
    <Paper>
      <Header />
      <Headline top={230} size={101} lineHeight={1.08}><div>THE <span style={{color: red}}>SIGNS</span> OF</div><div>POOR FUNCTION</div></Headline>
      {rows.map((row, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', top: row.y + 12, left: 72, width: 635, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.17, fontWeight: 950}}>{row.text}</div>
          {row.image && <Img src={asset(row.image)} style={{position: 'absolute', top: row.y - 6, right: 46, width: row.w, height: row.h, objectFit: 'contain', borderRadius: 18}} />}
          {i === 0 && <div style={{position: 'absolute', zIndex: 5, top: row.y + 92, right: 188, width: 110, height: 66, border: `5px solid ${red}`, transform: 'rotate(-5deg)', borderRadius: 8}} />}
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', top: 1555, left: 60, right: 60, textAlign: 'center', fontFamily: displayFont, fontSize: 40, lineHeight: 1.12, fontWeight: 900, letterSpacing: 0.6}}>COMMENT IF YOUR OUTER EYEBROWS HAVE THINNED WITHOUT YOU NOTICING.</div>
      <Footer />
    </Paper>
  );
};

const Fix: React.FC = () => {
  const rows = [
    {y: 475, text: <><span style={{color: green}}>Brazil nuts</span> — the richest source of selenium your body needs to convert T4 into usable T3</>, image: 'brazil-nuts.png', w: 330},
    {y: 755, text: <><span style={{color: green}}>Oysters</span> — zinc drives that same conversion</>, image: 'oysters.png', w: 320},
    {y: 1000, text: <><span style={{color: green}}>Seaweed, eggs, and fish</span> — natural iodine, the raw material your thyroid needs to make hormone in the first place</>, image: 'seaweed-eggs-fish.png', w: 335},
    {y: 1380, text: <><span style={{color: green}}>Manage chronic stress</span> — cortisol directly blunts healthy thyroid output</>, image: 'stress-man.png', w: 330},
  ];
  return (
    <Paper>
      <Header />
      <Headline top={245} size={124} lineHeight={1.05}>THE <span style={{color: green}}>FIX</span></Headline>
      {rows.map((row, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', top: row.y, left: 72, width: 645, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.19, fontWeight: 950}}>{row.text}</div>
          <Img src={asset(row.image)} style={{position: 'absolute', top: row.y - 25, right: 26, width: row.w, height: 225, objectFit: 'contain'}} />
        </React.Fragment>
      ))}
      <Footer />
    </Paper>
  );
};

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={390} size={96} lineHeight={1.32}><div>YOUR FACE ISN’T</div><div>LYING TO YOU</div></Headline>
    <Headline top={820} size={112}>YOUR NECK IS</Headline>
    <AppCTA />
    <div style={{position: 'absolute', top: 1645, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, lineHeight: 1.17, fontWeight: 950}}>(SEND THIS TO A FRIEND WHO DOESNT FOLLOW )</div>
    <Footer />
  </Paper>
);

export const PotentialAIThyroidFaceCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatIsThyroid key="3" />, <Signs key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
