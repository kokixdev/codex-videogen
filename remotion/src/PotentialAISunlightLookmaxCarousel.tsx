import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#258347';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post69/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{light?: boolean}> = ({light}) => (
  <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: light ? '#e7e4df' : '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.04}) => (
  <div style={{position: 'absolute', zIndex: 5, top, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>
);
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1090, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
  </div>
  <div style={{position: 'absolute', zIndex: 5, top: 1350, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
    <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
  </div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Headline top={260} size={100} lineHeight={1.07}><div style={{color: red}}>SUNLIGHT</div><div>IS THE ULTIMATE</div><div>LOOKSMAX</div></Headline>
  <div style={{position: 'absolute', zIndex: 4, top: 650, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, fontWeight: 850, lineHeight: 1.18}}>(And you’ve been told to <span style={{color: red}}>avoid</span><br/>it your whole life)</div>
  <Img src={asset('cover-color.png')} style={{position: 'absolute', zIndex: 2, left: -28, top: 835, width: 1136, height: 1115, objectFit: 'contain', objectPosition: 'center top'}} />
  <Footer/>
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 355, left: 62, right: 62, display: 'flex', justifyContent: 'space-around', fontFamily: displayFont, fontSize: 106, fontWeight: 900}}><span style={{color: red}}>BEFORE</span><span style={{color: green}}>AFTER</span></div>
  <div style={{position: 'absolute', zIndex: 3, top: 520, height: 775, left: '50%', width: 3, backgroundColor: '#36332f'}} />
  <Img src={asset('before-after.png')} style={{position: 'absolute', zIndex: 2, top: 550, left: 18, width: 1044, height: 745, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1360, left: 0, right: 0, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, fontWeight: 900, fontStyle: 'italic', color: '#4d4943'}}>SLIDE TO LEARN <span style={{fontSize: 60, color: ink}}>⟶</span></div><Footer/>
</Paper>;

const CopyBlock: React.FC<{top: number; children: React.ReactNode}> = ({top, children}) => <div style={{position: 'absolute', zIndex: 5, top, left: 56, right: 56, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.13, fontWeight: 900, letterSpacing: 0.2}}>{children}</div>;
const SunEffects: React.FC = () => <Paper><Header/>
  <Headline top={245} size={104} lineHeight={1.08}><div>WHAT DOES</div><div>THE <span style={{color: red}}>SUN</span> DO?</div></Headline>
  <CopyBlock top={500}><span style={{color: red}}>UVB</span> converts skin cholesterol<br/>directly into testosterone</CopyBlock>
  <CopyBlock top={675}><span style={{color: red}}>UVA</span> releases nitric oxide into<br/>your bloodstream within minutes</CopyBlock>
  <CopyBlock top={850}>Morning light regulates your<br/><span style={{color: red}}>cortisol</span> rhythm for the entire day</CopyBlock>
  <CopyBlock top={1025}>Sunlight on the eyes triggers<br/><span style={{color: red}}>dopamine</span> through the retina</CopyBlock>
  <Img src={asset('skin-diagram.png')} style={{position: 'absolute', zIndex: 2, left: 72, top: 1192, width: 936, height: 624, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 4, top: 1200, left: 290, fontFamily: bodyFont, fontWeight: 950, fontSize: 27, color: '#fff'}}>UVB</div>
  <div style={{position: 'absolute', zIndex: 4, top: 1200, left: 490, fontFamily: bodyFont, fontWeight: 950, fontSize: 27, color: '#fff'}}>UVA</div>
  <div style={{position: 'absolute', zIndex: 4, top: 1540, left: 94, fontFamily: bodyFont, fontWeight: 900, fontSize: 25, color: '#36332f', textShadow: '0 1px 4px rgba(255,255,255,.75)'}}>Skin surface<br/><br/>Epidermis<br/><br/>Dermis<br/><br/>Hypodermis</div>
  <Footer/>
</Paper>;

const Problem: React.FC = () => <Paper><Header/>
  <Headline top={230} size={120} lineHeight={1.02}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 505, left: 62, width: 680, fontFamily: bodyFont, fontSize: 42, fontWeight: 900, lineHeight: 1.17}}><span style={{color: red}}>Sunglasses</span> block the retinal signal that controls your hormonal rhythm</div>
  <Img src={asset('sunglasses.png')} style={{position: 'absolute', zIndex: 3, top: 555, left: 752, width: 280, height: 205, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 820, left: 62, width: 680, fontFamily: bodyFont, fontSize: 42, fontWeight: 900, lineHeight: 1.17}}><span style={{color: red}}>Sunscreen!</span> Chemicals absorbed into skin aswell as preventing vitamin d production</div>
  <Img src={asset('nivea-sun.png')} style={{position: 'absolute', zIndex: 3, top: 835, left: 770, width: 248, height: 315, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1160, left: 62, width: 900, fontFamily: bodyFont, fontSize: 46, fontWeight: 900, lineHeight: 1.17}}>We avoided the sun and<br/>got sick doing it</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1460, left: 62, width: 730, fontFamily: bodyFont, fontSize: 39, fontWeight: 950, lineHeight: 1.16, letterSpacing: 0.7}}>A GENERATION OF <span style={{color: red}}>LOW<br/>TESTOSTERONE</span> HIGH<br/>CORTISOL MEN</div>
  <Img src={asset('leaf-branch.png')} style={{position: 'absolute', zIndex: 2, top: 1325, left: 720, width: 420, height: 495, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const FixTip: React.FC<{top: number; children: React.ReactNode; image: string; imageStyle?: React.CSSProperties}> = ({top, children, image, imageStyle}) => <>
  <div style={{position: 'absolute', zIndex: 5, top, left: 62, width: 625, height: 245, display: 'flex', alignItems: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.16, fontWeight: 900, letterSpacing: 0.1}}><div style={{width: '100%'}}>{children}</div></div>
  <Img src={asset(image)} style={{position: 'absolute', zIndex: 3, top: top + 12, left: 718, width: 310, height: 222, objectFit: 'contain', ...imageStyle}} />
</>;
const Fix: React.FC = () => <Paper><Header/>
  <Headline top={235} size={132} lineHeight={1.05}><div>THE <span style={{color: red}}>FIX</span></div></Headline>
  <FixTip top={445} image="sun-window.png"><><span style={{color: red}}>Morning sunlight</span><br/>within 30 minutes<br/>of waking</></FixTip>
  <FixTip top={750} image="sunset-man.png"><><span style={{color: red}}>Watch sunrise</span> or<br/>sunset without<br/>sunglasses</></FixTip>
  <FixTip top={1055} image="sunbathing-man.png"><><span style={{color: red}}>Build exposure</span><br/>gradually —<br/>burning is where<br/>damage happens</></FixTip>
  <FixTip top={1400} image="suntribe-mineral-sunscreen.png" imageStyle={{left: 770, width: 235, height: 285}}><>Use <span style={{color: red}}>mineral based</span><br/>sunscreen - only<br/>when absolutely<br/>necessary</></FixTip>
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Headline top={285} size={111} lineHeight={1.25}><div>THE SUN BUILT</div><div>YOU</div><div>STOP HIDING</div><div>FROM IT</div></Headline>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAISunlightLookmaxCarousel69: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <BeforeAfter key="2"/>, <SunEffects key="3"/>, <Problem key="4"/>, <Fix key="5"/>, <Closing key="6"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
