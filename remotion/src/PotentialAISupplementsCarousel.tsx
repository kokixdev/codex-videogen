import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-supplements/${name}`);

const BrandHeader: React.FC = () => (
  <div style={{position: 'absolute', top: 160, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 26, lineHeight: 1.18, fontWeight: 700, letterSpacing: 2.1}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const BrandFooter: React.FC<{top?: number}> = ({top = 1740}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, textAlign: 'center'}}>
    POTENTIAL AI
  </div>
);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255, 253, 248, 0.16)'}} />
    {children}
  </AbsoluteFill>
);

const CoverSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 240, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.25, letterSpacing: 1.1}}>
      <div>RANKING</div>
      <div>EVERY</div>
      <div style={{color: red}}>SUPPLEMENT</div>
    </div>
    <div style={{position: 'absolute', top: 770, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, fontWeight: 800, lineHeight: 1.3}}>
      (Based on evidence, not marketing)
    </div>
    <Img src={asset('cover-man.png')} style={{position: 'absolute', left: 30, top: 900, width: 1020, height: 1050, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', left: 78, top: 1490, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.3}}>POTENTIAL AI</div>
  </Paper>
);

type Supplement = {name: string; description: string; image: string};

const TierSlide: React.FC<{grade: string; items: [Supplement, Supplement]}> = ({grade, items}) => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 275, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1, letterSpacing: 1.2}}>
      <span style={{color: red}}>{grade}</span><span> TIER</span>
    </div>
    {items.map((item, index) => {
      const left = index === 0 ? 42 : 558;
      return (
        <React.Fragment key={item.name}>
          <Img src={asset(item.image)} style={{position: 'absolute', left, top: 430, width: 480, height: 610, objectFit: 'contain', objectPosition: 'center bottom'}} />
          <div style={{position: 'absolute', left: left + 16, top: 1063, width: 448, minHeight: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: item.name.length > 16 ? 40 : 46, lineHeight: 1.13, fontWeight: 900}}>
            {item.name}
          </div>
          <div style={{position: 'absolute', left: left + 24, top: 1164, width: 432, textAlign: 'center', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.38, fontWeight: 700, color: ink}}>
            {item.description}
          </div>
        </React.Fragment>
      );
    })}
    <BrandFooter top={1736} />
  </Paper>
);

const DSlide: React.FC = () => <TierSlide grade="D" items={[
  {name: 'Biotin', image: 'tier-d-left-branded.png', description: 'Most useful with a diagnosed deficiency. High-dose biotin can interfere with thyroid and heart-test results.'},
  {name: 'Test boosters', image: 'tier-d-right-branded.png', description: 'Over-the-counter boosters have weak evidence for raising testosterone, strength, or lean mass. Check ingredients carefully.'},
]} />;

const CSlide: React.FC = () => <TierSlide grade="C" items={[
  {name: 'Collagen', image: 'tier-c-left-branded.png', description: 'Some trials report modest skin-hydration changes, but results vary and study quality is mixed.'},
  {name: 'Ashwagandha', image: 'tier-c-right-branded.png', description: 'Small studies suggest stress benefits, but evidence is limited. It can interact with medicines; rare liver injury has been reported.'},
]} />;

const BSlide: React.FC = () => <TierSlide grade="B" items={[
  {name: 'Omega 3s', image: 'tier-b-left-branded.png', description: 'Can lower triglycerides for some people; benefits depend on dose and health context. Choose oily fish unless a clinician advises otherwise.'},
  {name: 'Glycine', image: 'tier-b-right-branded.png', description: 'A few small studies suggest possible sleep benefits. Evidence is still preliminary, and larger trials are needed.'},
]} />;

const ASlide: React.FC = () => <TierSlide grade="A" items={[
  {name: 'Caffeine', image: 'tier-a-left-branded.png', description: 'May improve exercise performance for some people. Dose, timing, sleep, and sensitivity matter.'},
  {name: 'Magnesium glycinate', image: 'tier-a-right-branded.png', description: 'Magnesium helps when intake is low. Evidence does not show glycinate is best for everyone; check medication interactions.'},
]} />;

const SSlide: React.FC = () => <TierSlide grade="S" items={[
  {name: 'Creatine', image: 'tier-s-left-branded.png', description: 'Creatine monohydrate has strong support for repeated high-intensity performance and strength gains with training.'},
  {name: 'Vitamin D3 + K2', image: 'tier-s-right-branded.png', description: 'Vitamin D helps correct deficiency; routine high doses are not for everyone. Vitamin K can interact with warfarin.'},
]} />;

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 330, left: 65, right: 65, textAlign: 'center', fontFamily: displayFont, fontSize: 88, lineHeight: 1.26, letterSpacing: 0.6}}>
      <div>MOST</div>
      <div>SUPPLEMENTS ARE</div>
      <div>MARKETING, BUT</div>
      <div>SOME DO WORK</div>
    </div>
    <div style={{position: 'absolute', top: 1015, left: 100, right: 100, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 35, lineHeight: 1.35, fontWeight: 900}}>
      COMMENT IF WE MISSED ONE
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1160, left: 455, width: 170, height: 150, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1328, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.3, letterSpacing: 0.8}}>
      <div style={{fontSize: 35, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 52, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 34, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <div style={{position: 'absolute', top: 1646, left: 96, right: 96, textAlign: 'center', fontFamily: bodyFont, fontSize: 20, lineHeight: 1.3, fontWeight: 600, color: '#656057'}}>
      Evidence and safety depend on the ingredient, dose, and person. Check with a clinician if you take medication.
    </div>
    <BrandFooter top={1766} />
  </Paper>
);

const slides = [CoverSlide, DSlide, CSlide, BSlide, ASlide, SSlide, EndSlide];

export const PotentialAISupplementsCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
