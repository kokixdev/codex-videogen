import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post46/' + name);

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

const Footer: React.FC<{top?: number; color?: string}> = ({top = 1836, color = '#817c73'}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, color, fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.12}) => (
  <div style={{position: 'absolute', zIndex: 3, top, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.6}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 3, top: 1100, left: 432, width: 216, height: 216, borderRadius: 46, backgroundColor: '#fffdf9', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 22px rgba(40,34,27,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 140, height: 188, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 4, top: 1345, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 70, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={290} size={122} lineHeight={1.16}>
      <div>HOW TO ACTUALLY</div><div style={{color: red}}>DEBLOAT</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 3, top: 595, left: 46, right: 46, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.12, fontWeight: 950}}>(Fast! And why your currently<br />doing it wrong)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, top: 790, left: 0, width: 1080, height: 1090, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1850} color="#f4f1eb" />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', zIndex: 4, top: 420, left: 48, width: 460, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', zIndex: 4, top: 420, right: 48, width: 460, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 2, top: 570, left: 540, width: 3, height: 800, backgroundColor: '#26231f'}} />
    <Img src={asset('before.png')} style={{position: 'absolute', zIndex: 2, top: 575, left: 30, width: 510, height: 730, objectFit: 'contain', objectPosition: 'center top', filter: 'saturate(.72) contrast(.88) brightness(1.06)'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', zIndex: 2, top: 575, right: 30, width: 510, height: 730, objectFit: 'contain', objectPosition: 'center top', filter: 'saturate(1.08) contrast(1.14)'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1430, left: 50, right: 50, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: bodyFont, fontWeight: 950, fontStyle: 'italic', fontSize: 39}}>
      <span>SLIDE TO LEARN</span><span style={{fontSize: 62, lineHeight: 0.8}}>→</span>
    </div>
    <Footer top={1832} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={258} size={132} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <Img src={asset('problem-processed-food.png')} style={{position: 'absolute', zIndex: 2, top: 630, right: 18, width: 320, height: 210, objectFit: 'contain'}} />
    <Img src={asset('problem-carbonated.png')} style={{position: 'absolute', zIndex: 2, top: 865, right: 22, width: 310, height: 195, objectFit: 'contain'}} />
    <Img src={asset('problem-fast-eating.png')} style={{position: 'absolute', zIndex: 2, top: 1080, right: 16, width: 330, height: 210, objectFit: 'contain'}} />
    <Img src={asset('problem-dehydration.png')} style={{position: 'absolute', zIndex: 2, top: 1300, right: 16, width: 330, height: 215, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 650, left: 42, width: 660, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: red}}>Excess sodium</span> from processed<br />food and takeaway pulls in water</div>
      <div style={{position: 'absolute', top: 226}}><span style={{color: red}}>Carbonated drinks</span> trap gas,<br />adding pressure</div>
      <div style={{position: 'absolute', top: 438}}><span style={{color: red}}>Eating fast</span> swallows air along<br />with food</div>
      <div style={{position: 'absolute', top: 650}}><span style={{color: red}}>Dehydration</span> makes it worse —<br />your body hoards water</div>
    </div>
    <Footer top={1840} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={252} size={137} lineHeight={1.08}>THE <span style={{color: red}}>FIX</span></Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 490, left: 45, width: 660, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}><span style={{color: green}}>Potassium-rich foods</span> — banana,<br />sweet potato, avocado</div>
      <div style={{position: 'absolute', top: 180}}><span style={{color: green}}>Drink more water</span>, not less</div>
      <div style={{position: 'absolute', top: 360}}><span style={{color: green}}>Cut processed and takeaway food</span> —<br />the biggest hidden sodium source</div>
      <div style={{position: 'absolute', top: 540}}><span style={{color: green}}>Slow down eating</span> — less<br />swallowed air</div>
      <div style={{position: 'absolute', top: 720}}><span style={{color: green}}>Walk after meals</span> — moves<br />digestion along</div>
    </div>
    <Img src={asset('fix-potassium-foods.png')} style={{position: 'absolute', zIndex: 2, top: 465, right: 28, width: 280, height: 175, objectFit: 'contain'}} />
    <Img src={asset('fix-water.png')} style={{position: 'absolute', zIndex: 2, top: 645, right: 26, width: 280, height: 175, objectFit: 'contain'}} />
    <Img src={asset('fix-takeaway.png')} style={{position: 'absolute', zIndex: 2, top: 825, right: 26, width: 280, height: 175, objectFit: 'contain'}} />
    <Img src={asset('fix-slow-eating.png')} style={{position: 'absolute', zIndex: 2, top: 1005, right: 26, width: 280, height: 175, objectFit: 'contain'}} />
    <Img src={asset('fix-walk.png')} style={{position: 'absolute', zIndex: 2, top: 1185, right: 26, width: 280, height: 175, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 1460, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.13, fontWeight: 1000, color: green}}>SAVE THIS FOR YOUR<br />NEXT MEAL OUT!</div>
    <Footer top={1846} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={432} size={105} lineHeight={1.28}>
      <div>YOU’RE NOT BLOATED</div><div>BECAUSE OF FAT.</div><div style={{marginTop: 66}}>YOU’RE BLOATED</div><div>BECAUSE OF SODIUM.</div>
    </Headline>
    <AppCTA />
    <div style={{position: 'absolute', zIndex: 5, top: 1665, left: 60, right: 60, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 34, lineHeight: 1.12, fontWeight: 950}}>(Send this to your friend<br />who’s constantly bloated)</div>
    <Footer top={1850} />
  </Paper>
);

export const PotentialAIDebloatCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Problem key="3" />, <Fix key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
