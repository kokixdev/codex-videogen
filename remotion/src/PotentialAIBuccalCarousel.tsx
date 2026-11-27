import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-buccal-fat/${name}`);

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
    <div style={{position: 'absolute', top: 258, left: 54, right: 54, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.18, letterSpacing: 1.2}}>
      <div>HOW <span style={{color: red}}>BUCCAL</span></div>
      <div><span style={{color: red}}>FAT</span> CHANGES</div>
      <div>YOUR FACE</div>
    </div>
    <div style={{position: 'absolute', top: 760, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, fontWeight: 800, lineHeight: 1.32}}>
      (The fat pad surgeons warn<br />about removing)
    </div>
    <Img src={asset('cover-profile-grayscale-trim.png')} style={{position: 'absolute', left: 42, top: 925, width: 996, height: 970, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', left: 112, bottom: 118, fontFamily: bodyFont, fontSize: 19, fontWeight: 700, color: '#817c73', letterSpacing: 2.3}}>POTENTIAL AI</div>
  </Paper>
);

const ComparisonSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 350, left: 18, width: 522, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 90, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 350, right: 18, width: 522, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 90, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', left: 538, top: 450, width: 4, height: 795, backgroundColor: '#292724'}} />
    <div style={{position: 'absolute', left: 0, top: 465, width: 540, height: 765, overflow: 'hidden'}}>
      <Img src={asset('before-portrait.png')} style={{position: 'absolute', left: -100, top: 8, width: 740, height: 740, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', left: 540, top: 465, width: 540, height: 765, overflow: 'hidden'}}>
      <Img src={asset('after-portrait.png')} style={{position: 'absolute', left: -100, top: 8, width: 740, height: 740, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', top: 1288, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.35, fontWeight: 800, fontStyle: 'italic'}}>
      SAME MAN. DIFFERENT CHEEK FULLNESS.
    </div>
    <div style={{position: 'absolute', top: 1428, left: 120, right: 190, textAlign: 'center', fontFamily: bodyFont, fontSize: 32, fontWeight: 900, fontStyle: 'italic'}}>
      SLIDE TO LEARN
    </div>
    <svg style={{position: 'absolute', top: 1430, right: 104, width: 110, height: 54}} viewBox="0 0 110 54" aria-hidden="true">
      <path d="M5 27 H88 M68 8 L89 27 L68 46" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <BrandFooter top={1694} />
  </Paper>
);

const AnatomySlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 258, left: 54, right: 54, textAlign: 'center', fontFamily: displayFont, fontSize: 96, lineHeight: 1.12, letterSpacing: 1}}>
      <div>WHAT IS</div>
      <div style={{color: red}}>BUCCAL FAT?</div>
    </div>
    <Img src={asset('buccal-anatomy-trim.png')} style={{position: 'absolute', top: 490, left: 260, width: 560, height: 640, objectFit: 'contain'}} />
    <svg style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, pointerEvents: 'none'}} viewBox="0 0 1080 1920" aria-hidden="true">
      <path d="M649 853 C723 849 766 860 818 890" fill="none" stroke={red} strokeWidth="5" />
      <path d="M800 878 L824 892 L795 899" fill="none" stroke={red} strokeWidth="5" strokeLinejoin="round" />
      <path d="M445 1044 C492 991 526 944 568 900" fill="none" stroke={red} strokeWidth="5" />
      <path d="M568 900 L541 906 M568 900 L559 927" fill="none" stroke={red} strokeWidth="5" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 826, top: 870, fontFamily: bodyFont, fontSize: 23, fontWeight: 800, letterSpacing: 1}}>BUCCAL FAT</div>
    <div style={{position: 'absolute', left: 258, top: 1051, fontFamily: bodyFont, fontSize: 23, fontWeight: 800, letterSpacing: 1}}>MASSETER</div>
    <div style={{position: 'absolute', top: 1192, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 29, fontWeight: 700, lineHeight: 1.42}}>
      Buccal fat pads sit deep between cheek muscles and add <span style={{color: red, fontWeight: 900}}>lower-cheek fullness.</span> Bone, muscle, overall fat and temporary puffiness also shape the face. A photo can show a change, but it can’t tell you the cause.
    </div>
    <div style={{position: 'absolute', top: 1530, left: 105, right: 190, textAlign: 'center', fontFamily: bodyFont, fontSize: 31, fontWeight: 900, fontStyle: 'italic'}}>
      SLIDE TO SEE HOW TO HELP
    </div>
    <svg style={{position: 'absolute', top: 1534, right: 95, width: 100, height: 52}} viewBox="0 0 100 52" aria-hidden="true">
      <path d="M5 26 H80 M60 7 L82 26 L60 45" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <BrandFooter top={1710} />
  </Paper>
);

const TipBlock: React.FC<{top: number; n: string; title: string; detail: string}> = ({top, n, title, detail}) => (
  <div style={{position: 'absolute', top, left: 72, width: 520, fontFamily: bodyFont}}>
    <div style={{fontSize: 34, fontWeight: 900, lineHeight: 1.15}}>
      <span>{n} / </span><span style={{color: red}}>{title}</span>
    </div>
    <div style={{marginTop: 12, fontSize: 28, lineHeight: 1.32, fontWeight: 700, color: '#373430'}}>{detail}</div>
  </div>
);

const TipsSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 250, left: 54, right: 54, textAlign: 'center', fontFamily: displayFont, fontSize: 96, lineHeight: 1.05, letterSpacing: 1}}>
      HOW TO <span style={{color: red}}>HELP</span>
    </div>
    <TipBlock top={430} n="01" title="THE 3-HOUR CHECK" detail="Compare a photo after waking with one taken a few hours later in similar light. A visible shift may suggest puffiness, but it can’t identify the cause." />
    <Img src={asset('selfie-cutout-trim.png')} style={{position: 'absolute', top: 400, right: 54, width: 340, height: 330, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 760, left: 70, right: 70, height: 1, backgroundColor: 'rgba(75,68,58,0.2)'}} />
    <TipBlock top={795} n="02" title="KEEP ROUTINES STEADY" detail="Keep hydration and sodium consistent. Prioritize sleep, and compare photos in similar light." />
    <Img src={asset('sleeping-cutout-trim.png')} style={{position: 'absolute', top: 780, right: 45, width: 420, height: 270, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1100, left: 70, right: 70, height: 1, backgroundColor: 'rgba(75,68,58,0.2)'}} />
    <TipBlock top={1136} n="03" title="GO GRADUALLY" detail="If weight loss is appropriate, take gradual steps. Rapid cuts are harder to maintain; facial shape varies from person to person." />
    <Img src={asset('runner-treadmill-cutout-trim.png')} style={{position: 'absolute', top: 1138, right: 28, width: 430, height: 340, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1580, left: 210, width: 660, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: '#302e2b', color: '#fffdfa', fontFamily: bodyFont, fontSize: 30, fontWeight: 900, letterSpacing: 1.2}}>
      <Img src={asset('potential-ai-icon-transparent.png')} style={{width: 30, height: 44, objectFit: 'contain'}} />
      <span>SAVE THIS AND START TODAY</span>
    </div>
    <BrandFooter top={1730} />
  </Paper>
);

const CTASlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 420, left: 70, right: 70, textAlign: 'center', fontFamily: displayFont, fontSize: 88, lineHeight: 1.19, letterSpacing: 0.7}}>
      <div>WATER. SLEEP.</div>
      <div>STEADY HABITS.</div>
      <div>KEEP IT SIMPLE.</div>
    </div>
    <div style={{position: 'absolute', top: 1025, left: 80, right: 80, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 38, fontWeight: 900, lineHeight: 1.25, letterSpacing: 1}}>
      BUILD A PLAN THAT FITS YOU
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1145, left: 440, width: 200, height: 165, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1332, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.32, letterSpacing: 0.8}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 54, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 35, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

const slides = [CoverSlide, ComparisonSlide, AnatomySlide, TipsSlide, CTASlide];

export const PotentialAIBuccalCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
