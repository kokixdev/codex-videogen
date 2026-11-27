import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post43/' + name);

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

const Footer: React.FC<{top?: number}> = ({top = 1836}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.12}) => (
  <div style={{position: 'absolute', zIndex: 3, top, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.6}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 3, top: 1190, left: 432, width: 216, height: 216, borderRadius: 46, backgroundColor: '#fffdf9', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 22px rgba(40,34,27,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 140, height: 188, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 4, top: 1434, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 70, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={278} size={119} lineHeight={1.13}>
      <div>HOW TO USE YOUR</div><div><span style={{color: red}}>ARCHETYPE</span> TO</div><div>LOOK BETTER</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 3, top: 705, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.12, fontWeight: 950}}>(Most men dont have a<br />defined look)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, top: 905, left: 70, width: 940, height: 965, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1850} />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', zIndex: 4, top: 420, left: 55, width: 440, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', zIndex: 4, top: 420, right: 55, width: 440, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 111, fontWeight: 900, lineHeight: 1}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 2, top: 570, left: 540, width: 3, height: 845, backgroundColor: '#26231f'}} />
    <Img src={asset('before.png')} style={{position: 'absolute', zIndex: 2, top: 572, left: 42, width: 486, height: 835, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', zIndex: 2, top: 572, right: 42, width: 486, height: 835, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1470, left: 50, right: 50, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: bodyFont, fontWeight: 950, fontStyle: 'italic', fontSize: 39}}>
      <span>SLIDE TO LEARN</span><span style={{fontSize: 62, lineHeight: 0.8}}>→</span>
    </div>
    <Footer top={1832} />
  </Paper>
);

const Archetypes: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={276} size={121} lineHeight={1.08}><div>WHAT IS AN</div><div style={{color: red}}>ARCHETYPE?</div></Headline>
    <Img src={asset('archetype-gentleman.png')} style={{position: 'absolute', zIndex: 2, top: 535, left: 12, width: 365, height: 510, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('archetype-casual-clean.png')} style={{position: 'absolute', zIndex: 2, top: 555, left: 345, width: 390, height: 490, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('archetype-athletic.png')} style={{position: 'absolute', zIndex: 2, top: 560, right: 8, width: 360, height: 485, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1085, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.23, fontWeight: 950}}>
      Your overall <span style={{color: red}}>aesthetic<br />identity</span> — grooming, energy,<br />features and presence combined.<br />It’s the difference between looking<br />generic and having a defined,<br /><span style={{color: red}}>recognizable</span> look.
    </div>
    <Footer top={1846} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={270} size={131} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <Img src={asset('problem-relaxed-clean.png')} style={{position: 'absolute', zIndex: 2, top: 538, left: 2, width: 275, height: 445, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('problem-edgy-clean.png')} style={{position: 'absolute', zIndex: 2, top: 538, left: 245, width: 292, height: 445, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('problem-refined-clean.png')} style={{position: 'absolute', zIndex: 2, top: 540, left: 515, width: 285, height: 440, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('problem-artistic-clean.png')} style={{position: 'absolute', zIndex: 2, top: 540, right: 0, width: 305, height: 440, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <div style={{position: 'absolute', zIndex: 4, top: 1000, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.2, fontWeight: 950}}>
      Your face, build, and energy<br />already point toward one.<br />Ignoring that means <span style={{color: red}}>blending in</span>,<br />not standing out. But copying a<br />different archetype that doesn’t<br />match you reads as <span style={{color: red}}>forced</span>
    </div>
    <div style={{position: 'absolute', zIndex: 4, top: 1458, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.14, fontWeight: 1000, color: green, letterSpacing: 0.2}}>
      COMMENT FOR HELP<br />CHOOSING YOUR ARCHETYPE
    </div>
    <Footer top={1828} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={254} size={137} lineHeight={1.08}>THE <span style={{color: red}}>FIX</span></Headline>
    <div style={{position: 'absolute', zIndex: 3, top: 462, left: 50, width: 618, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.15, fontWeight: 950}}>
      <div style={{color: green, fontSize: 45, lineHeight: 1.08, marginBottom: 11}}>IDENTIFY YOUR LOOK!</div>
      <div style={{marginBottom: 26}}>Look at your actual<br />features — not what<br />you wish you had</div>
      <div style={{marginBottom: 24}}><span style={{color: green, fontSize: 43}}>Sharper features,</span><br />unbothered — darker<br />and edgier</div>
      <div style={{marginBottom: 24}}><span style={{color: green, fontSize: 43}}>Soft features,</span><br />expressive — cleaner<br />and more polished</div>
      <div style={{marginBottom: 22}}><span style={{color: green, fontSize: 43}}>Broad, rugged build</span> —<br />earthier, functional<br />look</div>
      <div style={{fontSize: 39, lineHeight: 1.14}}>Just some examples —<br />read your own features<br />honestly, then build<br />from there</div>
    </div>
    <Img src={asset('fix-mirror.png')} style={{position: 'absolute', zIndex: 2, top: 445, right: 30, width: 380, height: 250, objectFit: 'cover', objectPosition: 'center top', borderRadius: 5}} />
    <Img src={asset('fix-sharp-clean.png')} style={{position: 'absolute', zIndex: 2, top: 705, right: 25, width: 400, height: 275, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('fix-soft-clean.png')} style={{position: 'absolute', zIndex: 2, top: 985, right: 25, width: 400, height: 275, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('fix-rugged-clean.png')} style={{position: 'absolute', zIndex: 2, top: 1275, right: 20, width: 410, height: 280, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer top={1846} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={488} size={105} lineHeight={1.34}>
      <div>GENERIC DOESN’T GET</div><div>REMEMBERED.</div><div>AN ARCHETYPE DOES.</div>
    </Headline>
    <AppCTA />
    <Footer top={1842} />
  </Paper>
);

export const PotentialAIArchetypeCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Archetypes key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};

