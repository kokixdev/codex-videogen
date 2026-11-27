import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c9292c';
const green = '#278a50';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post31/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top=1800}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 244, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 122, lineHeight: 1.08}}>
      <div>HOW TO ACTUALLY</div><div>IMPROVE YOUR</div><div style={{color: red}}>MISC</div>
    </div>
    <div style={{position: 'absolute', top: 755, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.15, fontWeight: 950}}>(most men don’t understand<br />what is is)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 905, left: 0, width: 1080, height: 1100, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1715, left: 70, color: '#b5b0a7', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.4}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 332, left: 30, width: 500, textAlign: 'center', fontFamily: displayFont, fontSize: 138, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 332, right: 30, width: 500, textAlign: 'center', fontFamily: displayFont, fontSize: 138, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 585, left: 45, width: 990, height: 495, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 380, left: 538, height: 790, width: 4, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1360, left: 78, right: 78, textAlign: 'center', fontFamily: bodyFont, fontSize: 54, lineHeight: 1.18, fontWeight: 950, fontStyle: 'italic'}}>
      SAME BONE STRUCTURE -<br />HERES THE DIFFERENCE <span style={{fontSize: 74, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1805} />
  </Paper>
);

const WhatIsMisc: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 260, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 124, lineHeight: 1.06}}><div>WHAT ACTUALLY</div><div>IS <span style={{color: red}}>MISC</span>?</div></div>
    <Img src={asset('misc-pair.png')} style={{position: 'absolute', top: 680, left: 40, width: 1000, height: 486, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1194, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.12, fontWeight: 950}}>
      Misc stands for <span style={{color: red}}>miscellaneous</span> and it’s basically all the <span style={{color: red}}>soft traits/features</span> that ratios can’t measure — skin, coloring, brows, lashes, teeth, under-eyes, ears
    </div>
    <div style={{position: 'absolute', top: 1634, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 52, lineHeight: 1.12, fontWeight: 950}}>Same bone structure,<br /><span style={{color: green}}>different results</span></div>
    <Footer top={1840} />
  </Paper>
);

const FeatureRow: React.FC<{top: number; label: string; image: string}> = ({top, label, image}) => (
  <>
    <div style={{position: 'absolute', top: top + 38, left: 74, width: 365, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.04, fontWeight: 950}}>{label}</div>
    <Img src={asset(image)} style={{position: 'absolute', top, left: 428, width: 620, height: 198, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 3, top: top + 6, left: 735, height: 180, width: 7, backgroundColor: red}} />
  </>
);

const FourAspects: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.05}}><div>THE <span style={{color: red}}>4 MOST</span></div><div><span style={{color: red}}>IMPORTANT</span> ASPECTS</div></div>
    <FeatureRow top={540} label="1. Skin" image="skin-row.png" />
    <FeatureRow top={775} label="2. Coloring" image="coloring-row.png" />
    <FeatureRow top={1010} label="3. Brows & lashes" image="brows-row.png" />
    <FeatureRow top={1245} label="4. Teeth" image="teeth-row.png" />
    <div style={{position: 'absolute', top: 1510, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO<br />IMPROVE YOUR MISC <span style={{fontSize: 72, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1810} />
  </Paper>
);

const SourceCrop: React.FC<{left: number; top: number; width: number; height: number; x: number; y: number}> = ({left, top, width, height, x, y}) => (
  <div style={{position: 'absolute', zIndex: 2, left, top, width, height, overflow: 'hidden'}}>
    <Img src={asset('products-reference.jpg')} style={{position: 'absolute', left: -x, top: -y, width: 1080, height: 1920, objectFit: 'fill'}} />
  </div>
);

const Action: React.FC<{top: number; number: string; title: string; children: React.ReactNode}> = ({top, number, title, children}) => (
  <>
    <div style={{position: 'absolute', top, left: 46, width: 630, whiteSpace: 'nowrap', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.04, fontWeight: 950}}><span>{number} / </span><span style={{color: red}}>{title}</span></div>
    <div style={{position: 'absolute', top: top + 58, left: 110, width: 560, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.1, fontWeight: 950, textAlign: 'center'}}>{children}</div>
  </>
);

const HowToImprove: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 230, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 122, lineHeight: 1.04}}><div>HOW TO ACTUALLY</div><div><span style={{color: red}}>IMPROVE</span> IT</div></div>
    <Action top={490} number="01" title="Tretinoin at night">Good for acne. If you don’t have acne, cut all products and use cold water</Action>
    <SourceCrop left={700} top={492} width={350} height={218} x={755} y={600} />
    <Action top={730} number="02" title="Minoxidil & beard dye">Real results fast, increasing contrast, appeal and misc</Action>
    <SourceCrop left={696} top={718} width={370} height={320} x={720} y={830} />
    <Action top={1088} number="03" title="Teeth whitening">Professionally for real long term results - whitening strips decent for short term</Action>
    <SourceCrop left={700} top={1080} width={370} height={210} x={700} y={1150} />
    <Action top={1384} number="04" title="Haircut">A good haircut that matches your face shape, and ears!</Action>
    <Img src={asset('barber.png')} style={{position: 'absolute', top: 1360, right: 8, width: 408, height: 260, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1634, left: 110, right: 110, padding: '15px 14px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS BEFORE YOUR<br />NEXT STRESSFUL DAY</div>
    <Footer top={1830} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 318, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 114, lineHeight: 1.12}}><div>ONE OF THE EASIEST</div><div>WAYS TO GLOW UP IS</div><div>FOCUSING ON YOUR</div><div>MISC</div></div>
    <div style={{position: 'absolute', top: 1044, left: 76, right: 76, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.2, fontWeight: 950}}>(SEND THIS TO SOMEONE WHO NEEDS IT)</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1315, left: 454, width: 172, height: 172, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1500, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 48, fontWeight: 950}}>DOWNLOAD</div><div style={{fontSize: 78, fontWeight: 950, color: red}}>POTENTIAL AI</div><div style={{fontSize: 46, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1830} />
  </Paper>
);

export const PotentialAIMiscCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatIsMisc key="3" />, <FourAspects key="4" />, <HowToImprove key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
