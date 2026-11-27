import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post6/${name}`);

const BrandHeader: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 5, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const BrandFooter: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>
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
    <div style={{position: 'absolute', zIndex: 2, top: 260, left: 42, right: 42, textAlign: 'center', fontFamily: displayFont, fontSize: 99, lineHeight: 1.1, letterSpacing: 0.8}}>
      <div>HOW <span style={{color: red}}>DIMORPHISM</span></div>
      <div>CHANGES YOUR</div>
      <div>FACE</div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 620, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, lineHeight: 1.25}}>
      (A guide to facial-feature variation,<br />not an attractiveness score)
    </div>
    <Img src={asset('cover-man.png')} style={{position: 'absolute', left: 22, top: 765, width: 1035, height: 1155, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', left: 72, top: 1508, color: '#e2ded5', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.1}}>POTENTIAL AI</div>
  </Paper>
);

type FeatureSlideProps = {level: string; face: string; copy: React.ReactNode; cta: string};
const FeatureSlide: React.FC<FeatureSlideProps> = ({level, face, copy, cta}) => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 262, left: 60, right: 60, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1.08, letterSpacing: 0.7}}>
      <div style={{color: red}}>{level}</div>
      <div>DIMORPHISM</div>
    </div>
    <Img src={asset(face)} style={{position: 'absolute', left: 20, top: 540, width: 525, height: 790, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 610, right: 72, width: 435, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, lineHeight: 1.34, fontWeight: 800}}>
      {copy}
    </div>
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 31, lineHeight: 1.25, fontWeight: 800, fontStyle: 'italic'}}>
      {cta}{cta.includes('NEXT') && <span style={{display: 'inline-block', marginLeft: 18, fontSize: 42, fontStyle: 'normal'}}>⟶</span>}
    </div>
    <BrandFooter top={1748} />
  </Paper>
);

const LowSlide: React.FC = () => <FeatureSlide level="LOW" face="face-1.png" cta="SLIDE TO SEE THE NEXT LEVEL" copy={
  <>
    Softer, rounder features may include a narrower jaw and less prominent brow. These traits <span style={{color: green}}>vary naturally</span> and do not reveal one person’s hormone levels.
  </>
} />;

const TypicalSlide: React.FC = () => <FeatureSlide level="TYPICAL" face="face-2.png" cta="SLIDE TO SEE THE NEXT LEVEL" copy={
  <>
    Many faces sit within a broad range of population averages. <span style={{color: red}}>Typical is not better or worse.</span> Age, ancestry, and genetics all shape facial features.
  </>
} />;

const HighSlide: React.FC = () => <FeatureSlide level="HIGHER" face="face-3.png" cta="SLIDE TO SEE THE NEXT LEVEL" copy={
  <>
    A wider jaw or more prominent brow can read as more masculine in some comparisons. <span style={{color: green}}>Preferences vary</span>, and these features are not a hormone test.
  </>
} />;

const VeryHighSlide: React.FC = () => <FeatureSlide level="VERY HIGH" face="face-4.png" cta="COMMENT FOR A VIDEO ON WHAT YOU CAN CHANGE" copy={
  <>
    Pronounced traits are less common, <span style={{color: red}}>not automatically more attractive.</span> Adult facial masculinity does not reliably predict current testosterone.
  </>
} />;

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 340, left: 80, right: 80, textAlign: 'center', fontFamily: displayFont, fontSize: 85, lineHeight: 1.25, letterSpacing: 0.5}}>
      <div>FACIAL FEATURES</div>
      <div>ARE ONE PART</div>
      <div>OF YOUR LOOK.</div>
      <div style={{color: red}}>FOCUS ON WHAT</div>
      <div style={{color: red}}>YOU CAN CHANGE.</div>
    </div>
    <div style={{position: 'absolute', top: 1055, left: 88, right: 88, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 31, lineHeight: 1.3, fontWeight: 900}}>
      COMMENT IF YOU WANT A PRACTICAL GUIDE
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1200, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1370, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 54, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 35, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <div style={{position: 'absolute', top: 1664, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 20, lineHeight: 1.28, fontWeight: 600, color: '#656057'}}>
      Masculinity varies between faces and does not define your worth or health.
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, LowSlide, TypicalSlide, HighSlide, VeryHighSlide, EndSlide];

export const PotentialAIFacialDimorphismCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
