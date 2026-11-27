import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post52/${name}`);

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
    <div style={{position: 'absolute', zIndex: 4, top: 1110, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1360, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={280} size={106} lineHeight={1.05}>
      <div>HOW <span style={{color: red}}>HARD</span></div><div><span style={{color: red}}>CHEWING</span> SHAPES</div><div>YOUR FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 640, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.12, fontWeight: 950}}>(Your masseters do more than you think)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: -8, top: 785, width: 1100, height: 1080, objectFit: 'contain', objectPosition: 'center bottom'}} />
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

const ChewingShapesBone: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={245} size={111} lineHeight={1.12}><div>HOW <span style={{color: red}}>CHEWING</span></div><div>SHAPES BONE</div></Headline>
    <Img src={asset('jawbone-sequence.png')} style={{position: 'absolute', top: 565, left: 20, width: 1040, height: 390, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 990, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.2, fontWeight: 950}}>
      Muscle doesn’t just sit on bone — it moves it. This is called the <span style={{color: red}}>functional matrix theory</span>: the force from your masseters chewing signals your jawbone to remodel and grow in that direction.
    </div>
    <div style={{position: 'absolute', top: 1490, left: 64, right: 64, textAlign: 'center', fontFamily: displayFont, fontSize: 39, lineHeight: 1.18, fontWeight: 900, letterSpacing: 0.6}}>
      THE REASON YOUR JAWLINE IS WEAK IS ON THE <span style={{color: red}}>NEXT SLIDE!</span>
    </div>
    <Footer />
  </Paper>
);

const WhyJawsShrunk: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={230} size={105} lineHeight={1.08}><div>THE REASON</div><div>JAWS HAVE</div><div style={{color: red}}>SHRUNK</div></Headline>
    <Img src={asset('ancestral-diet.png')} style={{position: 'absolute', top: 650, left: 18, width: 520, height: 420, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 800, left: 480, width: 120, textAlign: 'center', fontSize: 82, fontWeight: 1000, color: red}}>→</div>
    <Img src={asset('modern-diet.png')} style={{position: 'absolute', top: 660, right: 14, width: 520, height: 405, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1110, left: 74, right: 74, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.2, fontWeight: 950}}>
      Modern <span style={{color: red}}>soft diets</span> are why jaws have shrunk. Ancestral humans chewed tough meat and fibrous food daily — that constant loading built wider, more forward-grown jaws. We stopped chewing hard. Our faces changed with it.
    </div>
    <div style={{position: 'absolute', top: 1660, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 46, fontWeight: 900, letterSpacing: 1}}>SLIDE TO FIX THIS <span style={{color: red}}>→</span></div>
    <Footer />
  </Paper>
);

const Fix: React.FC = () => {
  const rows = [
    {y: 465, text: <><span style={{color: green}}>Chew forward</span> with your premolars, not just your back molars — this is what drives forward growth</>, image: 'jaw-model.png', w: 315},
    {y: 750, text: <><span style={{color: green}}>Bite and rip tough food</span> with your front teeth — steak, raw veg ext — instead of pre-cut bites</>, image: 'bite-steak.png', w: 335},
    {y: 1035, text: <><span style={{color: green}}>Alternate sides evenly</span> — one-sided chewing grows your jaw unevenly</>, image: 'balance-scale.png', w: 315},
    {y: 1315, text: <><span style={{color: green}}>Mastic gum</span> or tough chewing gum daily builds consistent load</>, image: 'mastic-gum.png', w: 320},
  ];
  return (
    <Paper>
      <Header />
      <Headline top={245} size={126} lineHeight={1.05}>THE <span style={{color: red}}>FIX</span></Headline>
      {rows.map((row, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', top: row.y, left: 66, width: 660, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.2, fontWeight: 950}}>{row.text}</div>
          <Img src={asset(row.image)} style={{position: 'absolute', top: row.y - 28, right: 18, width: row.w, height: 235, objectFit: 'contain'}} />
        </React.Fragment>
      ))}
      <Footer />
    </Paper>
  );
};

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={465} size={102} lineHeight={1.16}>YOUR JAW ISN’T FIXED.</Headline>
    <Headline top={805} size={94} lineHeight={1.22}><div>IT’S BUILT BY EVERY</div><div>BITE YOU TAKE</div></Headline>
    <AppCTA />
    <Footer />
  </Paper>
);

export const PotentialAIHardChewingCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <ChewingShapesBone key="3" />, <WhyJawsShrunk key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
