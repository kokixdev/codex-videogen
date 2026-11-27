import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 6, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 220}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number}> = ({top = 1840}) => (
  <div style={{position: 'absolute', zIndex: 6, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const title: React.CSSProperties = {position: 'absolute', left: 26, right: 26, textAlign: 'center', fontFamily: displayFont, fontWeight: 900, lineHeight: 1.16};
const body: React.CSSProperties = {fontFamily: bodyFont, fontWeight: 950, lineHeight: 1.18};

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 292, fontSize: 138}}><div>HOW CORTISOL</div><div>RUINS YOUR FACE</div></div>
    <div style={{position: 'absolute', top: 634, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.18, fontWeight: 950}}>(Stress is your attractions silent destroyer)</div>
    <div style={{position: 'absolute', zIndex: 3, top: 835, left: 68, color: '#aaa69f', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.1}}>POTENTIAL AI</div>
    <Img src={asset('cover.png')} style={{position: 'absolute', top: 806, left: 10, width: 1060, height: 1304, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1866} />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 426, left: 22, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 142, fontWeight: 900}}>BEFORE</div>
    <div style={{position: 'absolute', top: 426, right: 22, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 142, fontWeight: 900}}>AFTER</div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 706, left: 0, width: 540, height: 820}}><Img src={asset('before.png')} style={{position: 'absolute', top: 0, left: -30, width: 600, height: 762, objectFit: 'contain', objectPosition: 'center top'}} /></div>
    <div style={{position: 'absolute', overflow: 'hidden', top: 706, right: 0, width: 540, height: 820}}><Img src={asset('after.png')} style={{position: 'absolute', top: 0, left: -30, width: 600, height: 762, objectFit: 'contain', objectPosition: 'center top'}} /></div>
    <div style={{position: 'absolute', top: 590, bottom: 338, left: 538, width: 4, backgroundColor: 'rgba(50,45,39,.20)'}} />
    <div style={{position: 'absolute', top: 1510, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 55, fontWeight: 900, letterSpacing: 2}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer top={1848} />
  </Paper>
);

const Does: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 265, fontSize: 132, lineHeight: 1.17}}><div>WHAT CORTISOL</div><div>DOES?</div></div>
    <div style={{position: 'absolute', top: 580, left: 46, right: 46, height: 440, display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
      <Img src={asset('adrenal.png')} style={{width: 300, height: 400, objectFit: 'contain'}} />
      <Img src={asset('collagen.png')} style={{width: 360, height: 394, objectFit: 'contain'}} />
      <Img src={asset('face-muscles.png')} style={{width: 280, height: 430, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', top: 1042, left: 60, right: 60, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 900, textAlign: 'left'}}>
      Cortisol <span style={{color: red}}>breaks down collagen</span> and<br />
      weakens your skin barrier — most men<br />
      know this part. But chronic cortisol also<br />
      accelerates <span style={{color: red}}>bone resorption</span>, meaning<br />
      stress can soften the bone underneath<br />
      your cheekbones and jaw, not just the<br />
      skin covering them.
    </div>
    <Footer top={1848} />
  </Paper>
);

const Problem: React.FC = () => {
  const entries = [
    {image: 'under-eye.png', text: <><span style={{color: red}}>Fluid retention</span> puffs out your jaw and under-eyes</>},
    {image: 'acne.png', text: <><span style={{color: red}}>Stress acne</span> shows up random</>},
    {image: 'bone.png', text: <><span style={{color: red}}>Bone density loss</span> in cheekbones and jaw, slowly</>},
    {image: 'jaw-clench.png', text: <><span style={{color: red}}>Jaw clenching</span> from stress shifts your bite over time</>},
    {image: 'hormone.png', text: <><span style={{color: red}}>Cortisol</span> imbalances testosterone and estrogen</>},
  ];
  return <Paper>
    <Header />
    <div style={{...title, top: 250, fontSize: 140}}><div>THE</div><div>PROBLEM</div></div>
    {entries.map((item, i) => {
      const y = 570 + i * 242;
      return <React.Fragment key={item.image}>
        {i > 0 && <div style={{position: 'absolute', top: y - 14, left: 74, right: 74, height: 2, backgroundColor: 'rgba(35,31,28,.13)'}} />}
        <div style={{position: 'absolute', top: y, left: 80, width: 690, height: 210, display: 'flex', alignItems: 'center', fontSize: 41, ...body}}><div style={{width: '100%'}}>{item.text}</div></div>
        <Img src={asset(item.image)} style={{position: 'absolute', top: y + 1, right: 58, width: 226, height: 205, objectFit: 'contain'}} />
      </React.Fragment>;
    })}
    <Footer top={1860} />
  </Paper>;
};

const Fix: React.FC = () => {
  const entries = [
    {image: 'breathing.png', text: <><span style={{color: green}}>Box breathing</span> — 4 in, 4 hold, 4 out</>},
    {image: 'exercise.png', text: <><span style={{color: green}}>Regular exercise</span>, not excessive cardio</>},
    {image: 'clock.png', text: <><span style={{color: green}}>Consistent sleep</span> — the biggest lever</>},
    {image: 'magnesium-foods.png', text: <><span style={{color: green}}>Magnesium-rich foods</span> — leafy greens, nuts</>},
    {image: 'coffee.png', text: <><span style={{color: green}}>Cut caffeine</span> on an empty stomach</>},
  ];
  return <Paper>
    <Header />
    <div style={{...title, top: 252, fontSize: 144}}>THE FIX</div>
    {entries.map((item, i) => {
      const y = 494 + i * 190;
      return <React.Fragment key={item.image}>
        {i > 0 && <div style={{position: 'absolute', top: y - 8, left: 75, right: 75, height: 2, backgroundColor: 'rgba(35,31,28,.12)'}} />}
        <div style={{position: 'absolute', top: y, left: 72, width: 730, height: 170, display: 'flex', alignItems: 'center', fontSize: 41, ...body}}><div style={{width: '100%'}}>{item.text}</div></div>
        <Img src={asset(item.image)} style={{position: 'absolute', top: y + 3, right: 58, width: 218, height: 164, objectFit: 'contain'}} />
      </React.Fragment>;
    })}
    <div style={{position: 'absolute', top: 1510, left: 58, right: 58, minHeight: 116, padding: '14px 20px', borderRadius: 10, backgroundColor: red, color: '#fffaf1', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.12, fontWeight: 1000, letterSpacing: 0.5}}>SAVE THIS FOR WHEN YOUR NEXT STRESSED</div>
    <Footer top={1848} />
  </Paper>;
};

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{...title, top: 390, fontSize: 96, lineHeight: 1.34}}><div>STRESS DOESN’T</div><div>DISAPPEAR. IT JUST</div><div>MOVES INTO YOUR FACE.</div></div>
    <div style={{position: 'absolute', top: 1050, left: 62, right: 62, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 43, fontWeight: 950, lineHeight: 1.22}}>(Send this to your friend who’s always stressed)</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1248, left: 451, width: 178, height: 178, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1458, left: 30, right: 30, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 68, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 40, fontWeight: 1000}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1845} />
  </Paper>
);

export const PotentialAICortisolCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Does key="3" />, <Problem key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
