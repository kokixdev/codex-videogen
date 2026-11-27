import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post56/${name}`);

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
    <div style={{position: 'absolute', zIndex: 4, top: 1195, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1445, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={285} size={106} lineHeight={1.09}><div>HOW <span style={{color: red}}>CREATINE</span></div><div>CHANGES YOUR</div><div>FACE</div></Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 650, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.12, fontWeight: 950}}>(most men use it wrong)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: 28, top: 770, width: 1024, height: 1080, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 410, left: 50, width: 470, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 56, fontWeight: 900, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 410, right: 50, width: 470, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 56, fontWeight: 900, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 510, bottom: 560, left: 538, width: 3, backgroundColor: '#77736c', opacity: 0.72}} />
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 520, left: 32, width: 1016, height: 850, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1485, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 48, fontWeight: 900, letterSpacing: 1}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer />
  </Paper>
);

const CreatineDoes: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={245} size={104} lineHeight={1.08}><div>WHAT DOES</div><div><span style={{color: red}}>CREATINE</span> DO?</div></Headline>
    <Img src={asset('creatine-triptych.png')} style={{position: 'absolute', top: 515, left: 22, width: 1036, height: 435, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 945, left: 30, width: 330, textAlign: 'center', fontFamily: bodyFont, fontSize: 26, lineHeight: 1.12, fontWeight: 950}}>WATER RETENTION &amp;<br />CELL VOLUMIZATION</div>
    <div style={{position: 'absolute', top: 945, left: 375, width: 330, textAlign: 'center', fontFamily: bodyFont, fontSize: 26, lineHeight: 1.12, fontWeight: 950}}>ATP → ADP + ENERGY<br />FASTER ATP RECYCLING<br />(ENERGY &amp; RECOVERY)</div>
    <div style={{position: 'absolute', top: 945, left: 720, width: 330, textAlign: 'center', fontFamily: bodyFont, fontSize: 26, lineHeight: 1.12, fontWeight: 950}}>BEFORE / AFTER LOADING<br />(+56% DHT)<br />DHT INCREASE (ONE STUDY)</div>
    <div style={{position: 'absolute', top: 1125, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.18, fontWeight: 950}}>
      Creatine pulls water into your muscle cells. It also <span style={{color: red}}>recycles ATP faster</span>, giving you more energy for harder reps and quicker recovery. One small study also found <span style={{color: red}}>DHT jumped 56%</span> after loading
    </div>
    <Footer />
  </Paper>
);

const Correctly: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={255} size={111} lineHeight={1.08}><div>IF USED</div><div style={{color: red}}>CORRECTLY</div></Headline>
    <Img src={asset('deadlift.png')} style={{position: 'absolute', top: 555, left: 35, width: 510, height: 420, objectFit: 'contain'}} />
    <Img src={asset('flex.png')} style={{position: 'absolute', top: 555, right: 35, width: 510, height: 420, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1020, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.12, fontWeight: 950}}><span style={{color: green}}>Faster ATP recycling</span></div>
    <div style={{position: 'absolute', top: 1160, left: 85, right: 85, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}><span style={{color: green}}>Faster recovery</span> between sessions, which shows in a less tired looking face</div>
    <div style={{position: 'absolute', top: 1430, left: 85, right: 85, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>Consistent training over time, which <span style={{color: green}}>sharpens your face</span> and jawline</div>
    <Footer />
  </Paper>
);

const Incorrectly: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={270} size={105} lineHeight={1.08}><div>IF USED</div><div style={{color: red}}>INCORRECTLY</div></Headline>
    <div style={{position: 'absolute', top: 595, left: 74, right: 74, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.16, fontWeight: 950}}><span style={{color: red}}>Excess bloating</span> from unnecessary “loading phases”</div>
    <div style={{position: 'absolute', top: 835, left: 78, right: 78, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}><span style={{color: red}}>Digestive discomfort</span>, which shows up as puffiness in the face</div>
    <Img src={asset('puffy-face.png')} style={{position: 'absolute', top: 1100, left: 105, width: 365, height: 335, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1490, left: 72, width: 580, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 950}}><span style={{color: red}}>Dehydration</span> if you’re not drinking enough water alongside it</div>
    <Img src={asset('dehydration.png')} style={{position: 'absolute', top: 1425, right: 42, width: 365, height: 340, objectFit: 'contain'}} />
    <Footer />
  </Paper>
);

const Fix: React.FC = () => {
  const rows = [
    {y: 510, text: <><span style={{color: red}}>3-5g daily</span>, no loading phase needed</>, image: 'powder.png'},
    {y: 705, text: <>Same time every day, taken <span style={{color: red}}>consistently</span></>, image: 'clock.png'},
    {y: 900, text: <>Full glass of <span style={{color: red}}>water</span> with every dose</>, image: 'water.png'},
    {y: 1095, text: <>Stick with it for months — this is what actually changes your face and body</>, image: 'repeat.png'},
  ];
  return (
    <Paper>
      <Header />
      <Headline top={260} size={132}><span>THE <span style={{color: red}}>FIX</span></span></Headline>
      {rows.map((row, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', top: row.y + 16, left: 64, width: 690, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>{row.text}</div>
          <Img src={asset(row.image)} style={{position: 'absolute', top: row.y - 5, right: 25, width: 275, height: 180, objectFit: 'contain'}} />
        </React.Fragment>
      ))}
      <Footer />
    </Paper>
  );
};

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={450} size={90} lineHeight={1.16}><div>IT DOESNT CHANGE</div><div>YOUR HORMONES.</div></Headline>
    <Headline top={865} size={91} lineHeight={1.18}><div>IT CHANGES HOW</div><div>MUCH WORK YOU</div><div>CAN PUT IN</div></Headline>
    <AppCTA />
    <Footer />
  </Paper>
);

export const PotentialAICreatineFaceCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <CreatineDoes key="3" />, <Correctly key="4" />, <Incorrectly key="5" />, <Fix key="6" />, <Closing key="7" />];
  return slides[Math.min(frame, slides.length - 1)];
};
