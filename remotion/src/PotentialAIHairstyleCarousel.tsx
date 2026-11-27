import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post16/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.16)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top=1780}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);
const AppCTA: React.FC = () => (
  <>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1290, left: 465, width: 150, height: 150, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1450, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.12}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 66, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 248, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 118, lineHeight: 1.18, letterSpacing: 1}}>
      <div>HOW TO PICK</div><div>YOUR</div><div style={{color: red}}>HAIRSTYLE</div>
    </div>
    <div style={{position: 'absolute', top: 745, left: 68, right: 68, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.2, fontWeight: 900}}>
      (Most men have a hairstyle<br />that doesn’t suit they’re face)
    </div>
    <Img src={asset('cover-man.png')} style={{position: 'absolute', left: 30, top: 905, width: 1020, height: 1100, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 6, right: 74, bottom: 245, color: '#aaa69e', fontFamily: bodyFont, fontSize: 21, fontWeight: 800, letterSpacing: 2}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 325, left: 18, width: 505, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>BEFORE</div>
    <div style={{position: 'absolute', top: 325, right: 18, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', left: 12, top: 560, width: 1056, height: 830, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 485, left: 539, height: 950, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1510, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, fontWeight: 900, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 58, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <Footer top={1735} />
  </Paper>
);

const RatioTitle: React.FC = () => (
  <div style={{position: 'absolute', top: 255, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 103, lineHeight: 1.12}}>
    <div>MEASURE THESE <span style={{color: red}}>2</span></div><div><span style={{color: red}}>RATIOS</span> FIRST</div>
  </div>
);

const MeasureRatios: React.FC = () => (
  <Paper>
    <Header /><RatioTitle />
    <div style={{position: 'absolute', top: 530, left: 55, right: 55, textAlign: 'center', color: green, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.14, fontWeight: 900}}>Face length ÷ cheekbone width</div>
    <div style={{position: 'absolute', top: 655, left: 78, width: 510, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.32, fontWeight: 900}}>
      <div>1.4-1.6 = <span style={{color: red}}>Oval</span></div>
      <div style={{marginTop: 38}}>Below 1.15 = <span style={{color: red}}>Round or<br />square</span></div>
      <div style={{marginTop: 38}}>Above 1.6 = <span style={{color: red}}>Oblong</span></div>
    </div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 625, right: 20, width: 470, height: 330}}>
      <Img src={asset('face-sketches.png')} style={{position: 'absolute', top: 0, left: 0, width: 470, height: 627, objectFit: 'contain', objectPosition: 'top'}} />
    </div>
    <div style={{position: 'absolute', top: 1190, left: 55, right: 55, textAlign: 'center', color: green, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.14, fontWeight: 900}}>Jaw width ÷ cheekbone width</div>
    <div style={{position: 'absolute', top: 1335, left: 78, width: 520, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.35, fontWeight: 900}}>
      <div>Under 85% - <span style={{color: red}}>Heart</span></div>
      <div style={{marginTop: 55}}>Over 95% - <span style={{color: red}}>Square</span></div>
    </div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 1325, right: 72, width: 410, height: 340}}>
      <Img src={asset('face-sketches.png')} style={{position: 'absolute', top: -246, left: 0, width: 410, height: 547, objectFit: 'contain', objectPosition: 'bottom'}} />
    </div>
    <div style={{position: 'absolute', top: 1705, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, fontWeight: 900, fontStyle: 'italic'}}>HERES WHAT HAIR SUITS YOU <span style={{fontSize: 50, fontStyle: 'normal'}}>⟶</span></div>
  </Paper>
);

const HairRule: React.FC<{top: number; index: string; shape: string; children: React.ReactNode}> = ({top,index,shape,children}) => (
  <div style={{position: 'absolute', top, left: 72, width: 660, fontFamily: bodyFont, lineHeight: 1.16}}>
    <div style={{fontSize: 41, fontWeight: 900}}>{index} / <span style={{color: red}}>{shape}</span></div>
    <div style={{marginTop: 12, fontSize: 32, fontWeight: 800}}>{children}</div>
  </div>
);

const ChooseHaircut: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 106, lineHeight: 1.1}}><div>WHAT HAIRCUT TO</div><div>CHOOSE?</div></div>
    <HairRule top={465} index="01" shape="Oval">Almost anything works, textured<br />crop or slick back</HairRule>
    <HairRule top={675} index="02" shape="Round">Height and volume on top, high<br />fade, avoid full sides</HairRule>
    <HairRule top={885} index="03" shape="Square">Soft hairstyle avoid angularity.<br />Short quiff or textured crop ext</HairRule>
    <HairRule top={1095} index="04" shape="Heart">Side-swept fringe, volume at jaw level</HairRule>
    <HairRule top={1305} index="05" shape="Diamond">Fringe, high taper/fade or textured<br />top to fill out both ends</HairRule>
    <HairRule top={1515} index="06" shape="Oblong">Side volume, shorter top, avoid<br />tall quiffs</HairRule>
    <Img src={asset('hair-shape-portraits.png')} style={{position: 'absolute', top: 470, right: 30, width: 350, height: 1050, objectFit: 'fill'}} />
    <Footer top={1778} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 320, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 102, lineHeight: 1.31}}>
      <div>COPYING SOMEONE</div><div>ELSES HAIRCUT</div><div>WILL NEVER BE THE</div><div>BEST OPTION FOR</div><div>YOU</div>
    </div>
    <div style={{position: 'absolute', top: 1120, left: 60, right: 60, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.38, fontWeight: 900}}>(COMMENT IF YOU’RE STRUGGLING<br />FINDING A GOOD HAIRCUT)</div>
    <AppCTA /><Footer top={1810} />
  </Paper>
);

export const PotentialAIHairstyleCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <MeasureRatios key="3" />, <ChooseHaircut key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
