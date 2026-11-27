import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post42/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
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
    <div style={{position: 'absolute', top: 1200, left: 432, width: 216, height: 216, borderRadius: 46, backgroundColor: '#fffdf9', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 22px rgba(40,34,27,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 138, height: 200, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', top: 1440, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.1}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 70, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={280} size={122} lineHeight={1.12}>
      <div>THE BEST</div><div style={{color: red}}>INVESTMENTS</div><div>FOR YOUR LOOKS</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 2, top: 700, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.15, fontWeight: 950}}>(Not what your currently<br />spending your money on)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', top: 862, left: -25, width: 1130, height: 1110, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1850} />
  </Paper>
);

const Gym: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={260} size={128} lineHeight={1.1}><div><span style={{color: ink}}>1.</span> <span style={{color: red}}>A GYM</span></div><div style={{color: red}}>MEMBERSHIP</div></Headline>
    <Img src={asset('gym-core-source.png')} style={{position: 'absolute', top: 548, left: 0, width: 855, height: 464, objectFit: 'contain'}} />
    <Img src={asset('gym-athlete-clean.png')} style={{position: 'absolute', zIndex: 3, top: 542, right: -4, width: 270, height: 455, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1040, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.18, fontWeight: 950}}>The single biggest<br />looksmax lever there is</div>
    <div style={{position: 'absolute', top: 1195, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, fontSize: 50, lineHeight: 1.34, fontWeight: 1000, color: green}}>
      <div>Drops body fat</div><div>Raises testosterone</div><div>Builds muscle &amp; bone</div>
    </div>
    <div style={{position: 'absolute', top: 1600, left: 66, right: 66, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 1000}}>
      NOTHING ELSE ON THIS LIST<br />WORKS AS FAST OR AS COMPLETELY
    </div>
    <Footer top={1842} />
  </Paper>
);

const Diet: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={275} size={129} lineHeight={1.08}><span style={{color: ink}}>2.</span> <span style={{color: red}}>GOOD DIET</span></Headline>
    <Img src={asset('primal-food.png')} style={{position: 'absolute', top: 475, left: 8, width: 520, height: 430, objectFit: 'contain'}} />
    <Img src={asset('raw-farm-products.png')} style={{position: 'absolute', top: 492, right: 7, width: 550, height: 415, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 960, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 950}}>
      <span style={{color: green}}>Primal</span>, not processed — meat,<br />eggs, quality dairy (raw) not<br />salads or snacks
    </div>
    <div style={{position: 'absolute', top: 1200, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 950}}>
      Protein and fat build muscle.<br />Real carbs from real sugar<br />give energy.
    </div>
    <div style={{position: 'absolute', top: 1470, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.18, fontWeight: 950}}>
      <span style={{color: green}}>Real food beats processed<br />every time</span><br />
      Sourcing quality matters more<br />than chasing any single fad
    </div>
    <Footer top={1842} />
  </Paper>
);

const Style: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={248} size={126} lineHeight={1.1}><div><span style={{color: ink}}>3.</span> <span style={{color: red}}>BETTER</span></div><div style={{color: red}}>STYLE</div></Headline>
    <Img src={asset('style-models.png')} style={{position: 'absolute', top: 555, left: 0, width: 1080, height: 500, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1070, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.18, fontWeight: 950}}>
      Decides your first impression<br />before anyone even reads your face
    </div>
    <div style={{position: 'absolute', top: 1250, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.18, fontWeight: 950}}>
      <span style={{color: green}}>Fit over trend</span> — the single<br />biggest lever in clothing
    </div>
    <div style={{position: 'absolute', top: 1435, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 950}}>
      Expensive clothes that fit badly<br />still look bad and <span style={{color: red}}>trends age fast</span>
    </div>
    <div style={{position: 'absolute', top: 1650, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.14, fontWeight: 950}}>Fit and proportion age well</div>
    <Footer top={1842} />
  </Paper>
);

const Smell: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={257} size={122} lineHeight={1.12}><div><span style={{color: ink}}>4.</span> <span style={{color: red}}>SMELLING</span></div><div style={{color: red}}>GOOD</div></Headline>
    <Img src={asset('fragrance-group-a.png')} style={{position: 'absolute', top: 590, left: 8, width: 530, height: 450, objectFit: 'contain'}} />
    <Img src={asset('fragrance-group-b.png')} style={{position: 'absolute', top: 600, right: 8, width: 530, height: 440, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1070, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.2, fontWeight: 950}}>
      A signature scent makes<br />you <span style={{color: green}}>memorable</span>
    </div>
    <div style={{position: 'absolute', top: 1280, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.2, fontWeight: 950}}>
      Match the scent to the<br />occasion
    </div>
    <div style={{position: 'absolute', top: 1490, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 950}}>
      Cheapest investment on<br />this list with one of the<br /><span style={{color: green}}>biggest returns</span>
    </div>
    <Footer top={1842} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={450} size={104} lineHeight={1.28}><div>ATTRACTIVENESS IS</div><div>EVERYTHING STACKED</div><div>TOGETHER</div></Headline>
    <AppCTA />
    <Footer top={1842} />
  </Paper>
);

export const PotentialAIBestInvestmentsCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <Gym key="2" />, <Diet key="3" />, <Style key="4" />, <Smell key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};

