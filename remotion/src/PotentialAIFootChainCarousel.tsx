import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post41/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 8, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 220}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number}> = ({top = 1836}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.12}) => (
  <div style={{position: 'absolute', zIndex: 2, top, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.6}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', top: 1136, left: 432, width: 216, height: 216, borderRadius: 46, backgroundColor: '#fffdf9', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 22px rgba(40,34,27,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-mark.png')} style={{width: 138, height: 200, objectFit: 'contain'}} /></div>
    <div style={{position: 'absolute', top: 1400, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.1}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 70, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={300} size={117} lineHeight={1.16}>
      <div>HOW YOUR <span style={{color: red}}>FEET</span></div><div>CHANGE YOUR</div><div>FACE</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 3, top: 694, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.16, fontWeight: 950}}>
      (Most men are walking wrong<br />and ruining their looks)
    </div>
    <Img src={asset('cover-man-bw.png')} style={{position: 'absolute', top: 840, left: -100, width: 1280, height: 1192, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1850} />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 390, left: 12, width: 522, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.04}}>BEFORE</div>
    <div style={{position: 'absolute', top: 390, right: 12, width: 522, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 128, lineHeight: 1.04}}>AFTER</div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 590, left: 10, width: 520, height: 880}}>
      <Img src={asset('before.png')} style={{position: 'absolute', top: 0, left: 0, width: 520, height: 880, objectFit: 'contain', objectPosition: 'center top'}} />
    </div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 590, right: 10, width: 520, height: 880}}>
      <Img src={asset('after.png')} style={{position: 'absolute', top: 0, left: 0, width: 520, height: 880, objectFit: 'contain', objectPosition: 'center top'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 2, top: 548, bottom: 365, left: 538, width: 3, backgroundColor: 'rgba(35,31,28,.45)'}} />
    <div style={{position: 'absolute', top: 1530, left: 38, right: 38, textAlign: 'center', fontFamily: bodyFont, fontSize: 48, fontWeight: 950, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 18, fontSize: 62, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <Footer top={1780} />
  </Paper>
);

const Connection: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={255} size={116} lineHeight={1.12}><div>WHATS THE</div><div><span style={{color: red}}>CONNECTION</span>?</div></Headline>
    <div style={{position: 'absolute', top: 520, left: 48, right: 48, height: 356, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <Img src={asset('chain-feet.png')} style={{width: 305, height: 345, objectFit: 'contain'}} />
      <Img src={asset('chain-spine.png')} style={{width: 180, height: 350, objectFit: 'contain'}} />
      <Img src={asset('chain-jaw.png')} style={{width: 330, height: 345, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', top: 864, left: 36, right: 36, height: 134, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', textAlign: 'center', fontFamily: bodyFont, fontSize: 30, lineHeight: 1.12, fontWeight: 950}}>
      <div style={{width: 300}}>Pronated/Flat Feet</div>
      <div style={{width: 330}}>Spina Misalignment<br />Pelvic Tilt · Knee Strain<br />Ankle Pronation</div>
      <div style={{width: 320}}>Forward Head Posture<br />Blunted/Receded Jawline</div>
    </div>
    <div style={{position: 'absolute', top: 1040, left: 68, right: 68, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.24, fontWeight: 950}}>
      Your feet are the base of your<br /><span style={{color: red}}>kinetic chain</span> — feet, knees, hips,<br />spine, neck, all connected through<br /><span style={{color: red}}>fascia</span>. Misalignment at the bottom<br />doesn’t stay at the bottom. It travels<br />straight up into your posture, neck,<br />and jaw.
    </div>
    <Footer top={1840} />
  </Paper>
);

const Problem: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={248} size={132} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
    <div style={{position: 'absolute', top: 520, left: 34, right: 34, height: 390, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <Img src={asset('problem-duck-feet.png')} style={{width: 245, height: 345, objectFit: 'contain'}} />
      <Img src={asset('problem-footprint.png')} style={{width: 190, height: 345, objectFit: 'contain'}} />
      <Img src={asset('problem-flat-arch.png')} style={{width: 290, height: 295, objectFit: 'contain'}} />
      <Img src={asset('problem-ankle.png')} style={{width: 210, height: 345, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', top: 910, left: 66, right: 66, fontFamily: bodyFont, fontSize: 44, lineHeight: 1.18, fontWeight: 950}}>
      <div style={{marginBottom: 56}}><span style={{color: red}}>Duck feet</span> - collapse your arch,<br />forcing your hips to tilt</div>
      <div style={{marginBottom: 56}}><span style={{color: red}}>Flat arches</span> - pull your spine off-balance</div>
      <div><span style={{color: red}}>Heel striking</span> - feet to far in front<br />cause misalignment</div>
    </div>
    <div style={{position: 'absolute', top: 1600, left: 46, right: 46, textAlign: 'center', fontFamily: bodyFont, color: red, fontSize: 43, lineHeight: 1.12, fontWeight: 1000, letterSpacing: 0.2}}>
      COMMENT IF YOUR FEET<br />POINT OUTWARD
    </div>
    <Footer top={1838} />
  </Paper>
);

const Fix: React.FC = () => {
  const entries = [
    {image: 'fix-mobilize.png', title: 'Foot mobilizations', detail: '— circles, heel raises, toe scrunches'},
    {image: 'fix-walk.png', title: 'Consciously walk with feet forward,', detail: 'not turned out'},
    {image: 'fix-midfoot.png', title: 'Land mid-foot,', detail: 'not heel-first'},
    {image: 'fix-towel.png', title: 'Strengthen your arch', detail: '— towel scrunches, barefoot walking'},
  ];
  return <Paper>
    <Header />
    <Headline top={255} size={138}><span>THE </span><span style={{color: red}}>FIX</span></Headline>
    {entries.map((item, i) => {
      const y = 485 + i * 265;
      return <React.Fragment key={item.image}>
        {i > 0 && <div style={{position: 'absolute', top: y - 18, left: 62, right: 62, height: 2, backgroundColor: 'rgba(35,31,28,.12)'}} />}
        <div style={{position: 'absolute', top: y, left: 70, width: 610, minHeight: 215, display: 'flex', alignItems: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.2, fontWeight: 950}}>
          <div style={{width: '100%'}}><span style={{color: green}}>{item.title}</span> {item.detail}</div>
        </div>
        <Img src={asset(item.image)} style={{position: 'absolute', top: y + 5, right: 48, width: 310, height: 205, objectFit: 'contain'}} />
      </React.Fragment>;
    })}
    <div style={{position: 'absolute', top: 1575, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, color: green, fontSize: 44, lineHeight: 1.1, fontWeight: 1000}}>
      SAVE THIS FOR YOUR NEXT WALK
    </div>
    <Footer top={1838} />
  </Paper>;
};

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={410} size={94} lineHeight={1.31}>
      <div>YOUR HEAD SITS AT</div><div>THE TOP OF THE CHAIN</div><div>WHICH STARTS AT</div><div>YOUR FEET</div>
    </Headline>
    <AppCTA />
    <Footer top={1840} />
  </Paper>
);

export const PotentialAIFootChainCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Connection key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};



