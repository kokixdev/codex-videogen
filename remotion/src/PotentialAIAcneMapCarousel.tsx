import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#181716';
const red = '#c62928';
const green = '#278341';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post15/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.16)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const PageTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', zIndex: 3, top: 240, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.08, letterSpacing: 0.8}}>{children}</div>
);

const ZoneIllustration: React.FC<{map: string}> = ({map}) => (
  <Img src={asset(map)} style={{position: 'absolute', top: 365, left: 30, width: 480, height: 490, objectFit: 'contain'}} />
);

const ClinicalPhoto: React.FC<{photo: string; foreheadCircle?: boolean}> = ({photo, foreheadCircle}) => (
  <div style={{position: 'absolute', top: 380, right: 34, width: 500, height: 455, overflow: 'hidden'}}>
    <Img src={asset(photo)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
    {foreheadCircle && <svg viewBox="0 0 500 455" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} aria-hidden="true"><ellipse cx="226" cy="122" rx="133" ry="76" fill="none" stroke={red} strokeWidth="8" /></svg>}
  </div>
);

const SectionCopy: React.FC<{top: number; children: React.ReactNode; color?: string; size?: number; italic?: boolean}> = ({top, children, color = ink, size = 39, italic = false}) => (
  <div style={{position: 'absolute', top, left: 63, right: 63, textAlign: 'center', color, fontFamily: bodyFont, fontSize: size, lineHeight: 1.17, fontWeight: 900, fontStyle: italic ? 'italic' : 'normal', letterSpacing: 0.2}}>{children}</div>
);

const NextPrompt: React.FC<{top: number; children: React.ReactNode}> = ({top, children}) => (
  <div style={{position: 'absolute', top, left: 74, right: 74, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, lineHeight: 1.16, fontWeight: 900, fontStyle: 'italic'}}>
    {children}<span style={{display: 'inline-block', marginLeft: 18, fontSize: 49, fontStyle: 'normal', color: ink}}>⟶</span>
  </div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', zIndex: 2, top: 260, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 105, lineHeight: 1.22, letterSpacing: 0.9}}>
      <div>WHATS ACTUALLY</div>
      <div>CAUSING YOUR <span style={{color: red}}>ACNE</span></div>
      <div>BY LOCATION</div>
    </div>
    <div style={{position: 'absolute', zIndex: 4, top: 685, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, lineHeight: 1.22, fontWeight: 900}}>(Face maps you see online are<br />mostly wrong)</div>
    <Img src={asset('map-all.png')} style={{position: 'absolute', left: -10, top: 870, width: 1100, height: 1465, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 6, bottom: 245, left: 68, color: '#9a968e', fontFamily: bodyFont, fontSize: 22, fontWeight: 700, letterSpacing: 2}}>POTENTIAL AI</div>
  </Paper>
);

const Forehead: React.FC = () => (
  <Paper>
    <Header /><PageTitle>FOREHEAD</PageTitle>
    <ZoneIllustration map="map-forehead.png" /><ClinicalPhoto photo="acne-forehead.png" foreheadCircle />
    <SectionCopy top={875} size={39}>Not digestion or liver, despite<br />claims. It’s usually just oil, sweat,<br />hair products, or frequently wearing<br />hats. Stress and poor sleep also show<br />up here first</SectionCopy>
    <SectionCopy top={1200} size={38}><span style={{color: green}}>Fix:</span> switch to a lighter, non-comedogenic<br />hair product and wash it off your<br />properly</SectionCopy>
    <NextPrompt top={1605}>SLIDE TO SEE WHAT CAUSES<br />CHEEK ACNE</NextPrompt>
  </Paper>
);

const Cheeks: React.FC = () => (
  <Paper>
    <Header /><PageTitle>CHEEKS</PageTitle>
    <ZoneIllustration map="map-cheeks.png" /><ClinicalPhoto photo="acne-cheeks.png" />
    <SectionCopy top={870} size={38}>Not lungs — this zone is almost<br />entirely about contact</SectionCopy>
    <SectionCopy top={1050} size={38}><span style={{color: red}}>Phones, pillowcases, and dirty<br />hands</span> transfer oil and bacteria<br />directly onto the skin</SectionCopy>
    <SectionCopy top={1325} size={38}><span style={{color: green}}>Fix:</span> Use speaker phone, switch<br />your <span style={{color: green}}>pillowcase</span> weekly, Stop<br />resting your face on your hand</SectionCopy>
    <NextPrompt top={1665}>SLIDE TO SEE WHAT CAUSES<br />JAW ACNE</NextPrompt>
  </Paper>
);

const Jaw: React.FC = () => (
  <Paper>
    <Header /><PageTitle>CHIN &amp; JAW</PageTitle>
    <ZoneIllustration map="map-jaw.png" /><ClinicalPhoto photo="acne-jaw.png" />
    <SectionCopy top={870} size={38}>The one zone with real clinical<br />backing</SectionCopy>
    <SectionCopy top={1055} size={38}><span style={{color: red}}>Androgen receptor density</span> is<br />higher here than anywhere else<br />on your face, so <span style={{color: red}}>hormonal</span> acne<br />is likely</SectionCopy>
    <SectionCopy top={1380} size={37}><span style={{color: green}}>Fix: niacinamide,</span> a consistent<br /><span style={{color: green}}>benzoyl peroxide</span> or <span style={{color: green}}>salicylic<br />acid,</span> and check your sleep and<br />stress levels</SectionCopy>
    <NextPrompt top={1712}>SLIDE TO SEE WHAT CAUSES T-ZONE ACNE</NextPrompt>
  </Paper>
);

const TZone: React.FC = () => (
  <Paper>
    <Header /><PageTitle>NOSE &amp; T-ZONE</PageTitle>
    <ZoneIllustration map="map-nose.png" /><ClinicalPhoto photo="acne-nose.png" />
    <SectionCopy top={870} size={38}>Not your heart — just anatomy</SectionCopy>
    <SectionCopy top={1040} size={38}>This area simply has the <span style={{color: red}}>highest<br />concentration of oil glands</span> and<br />the largest pores on your entire<br />face</SectionCopy>
    <SectionCopy top={1350} size={37}><span style={{color: green}}>Fix: salicylic acid</span> specifically<br />here, it's oil-soluble and penetrates<br />exactly the type of clogged pore<br />this zone produces</SectionCopy>
    <SectionCopy top={1710} size={34} italic>SAVE THIS AND START TODAY!</SectionCopy>
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 385, left: 50, right: 50, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.32, letterSpacing: 0.6}}>
      <div>YOUR FACE IS</div><div>MAPPED TO YOUR</div><div>HABITS - FIX THEM</div>
    </div>
    <div style={{position: 'absolute', top: 1120, left: 70, right: 70, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.36, fontWeight: 900}}>(COMMENT IF YOU STRUGGLE<br />WITH ACNE )</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1340, left: 465, width: 150, height: 150, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1508, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.12}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 66, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1810} />
  </Paper>
);

export const PotentialAIAcneMapCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <Forehead key="2" />, <Cheeks key="3" />, <Jaw key="4" />, <TZone key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
