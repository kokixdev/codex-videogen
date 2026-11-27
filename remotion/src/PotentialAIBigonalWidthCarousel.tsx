import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#2b7a43';
const blue = '#2585ad';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post10/${name}`);

const BrandHeader: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 5, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const BrandFooter: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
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
    <div style={{position: 'absolute', zIndex: 2, top: 270, left: 34, right: 34, textAlign: 'center', fontFamily: displayFont, fontSize: 94, lineHeight: 1.1, letterSpacing: 0.6}}>
      <div>HOW TO</div>
      <div>ACHIEVE IDEAL</div>
      <div style={{color: red}}>BIGONIAL WIDTH</div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 605, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 32, fontWeight: 800, lineHeight: 1.25}}>
      (You probably don’t even<br />know what it is)
    </div>
    <Img src={asset('cover-portrait.png')} style={{position: 'absolute', left: -45, top: 790, width: 1170, height: 1120, objectFit: 'contain', objectPosition: 'center top', maskImage: 'linear-gradient(to bottom, black 0%, black 94%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 94%, transparent 100%)'}} />
    <div style={{position: 'absolute', left: 72, top: 1510, color: '#e2ded5', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.1}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfterSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 290, left: 28, width: 480, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 290, right: 20, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 430, left: 539, height: 1045, width: 3, backgroundColor: ink}} />
    <Img src={asset('portrait.png')} style={{position: 'absolute', left: 22, top: 475, width: 500, height: 680, objectFit: 'contain', objectPosition: 'center center', filter: 'brightness(0.92) saturate(0.92)', maskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 86%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 86%)'}} />
    <Img src={asset('portrait.png')} style={{position: 'absolute', left: 558, top: 475, width: 500, height: 680, objectFit: 'contain', objectPosition: 'center center', filter: 'brightness(1.04) saturate(1.12)', maskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 86%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 86%)'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 46, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

const MeasurementSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 250, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 86, lineHeight: 1.14, letterSpacing: 0.4}}>
      <div>WHAT IS YOUR</div>
      <div><span style={{color: red}}>BIGONIAL WIDTH</span>?</div>
    </div>
    <Img src={asset('skull.png')} style={{position: 'absolute', top: 585, left: 40, width: 275, height: 420, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 590, left: 350, width: 340, height: 420}}>
      <Img src={asset('portrait.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', maskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 90%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 90%)'}} />
      <div style={{position: 'absolute', left: 73, top: 278, width: 194, height: 3, backgroundColor: blue}} />
      <div style={{position: 'absolute', left: 68, top: 271, width: 16, height: 16, borderRadius: '50%', backgroundColor: blue}} />
      <div style={{position: 'absolute', right: 69, top: 271, width: 16, height: 16, borderRadius: '50%', backgroundColor: blue}} />
    </div>
    <div style={{position: 'absolute', top: 715, right: 48, width: 300, height: 245, overflow: 'hidden', border: '2px dashed rgba(45,105,130,0.55)'}}>
      <Img src={asset('jaw-detail.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 41, top: 119, width: 218, height: 3, backgroundColor: blue}} />
      <div style={{position: 'absolute', left: 35, top: 112, width: 16, height: 16, borderRadius: '50%', backgroundColor: blue}} />
      <div style={{position: 'absolute', right: 34, top: 112, width: 16, height: 16, borderRadius: '50%', backgroundColor: blue}} />
    </div>
    <div style={{position: 'absolute', top: 1015, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, lineHeight: 1.17, fontWeight: 900}}>
      <div>Bigonial width is the distance</div>
      <div>between your two gonion</div>
      <div>points — the widest part of</div>
      <div><span style={{color: red}}>your jaw at the back corners</span> —</div>
      <div>measured against your</div>
      <div><span style={{color: green}}>bizygomatic width</span>, cheekbone</div>
      <div>to cheekbone. <span style={{color: red}}>Commonly</span></div>
      <div><span style={{color: red}}>around 0.9</span> for men — jaw</div>
      <div>sitting just slightly narrower</div>
      <div>than cheekbones</div>
    </div>
    <div style={{position: 'absolute', top: 1615, left: 75, right: 75, textAlign: 'center', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 800, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO FIX IT <span style={{fontSize: 42, fontStyle: 'normal'}}>⟶</span></div>
    <BrandFooter top={1780} />
  </Paper>
);

const MasticLabel: React.FC = () => (
  <div style={{position: 'absolute', top: 8, left: 52, width: 228, height: 194, color: 'white', textAlign: 'center', fontFamily: 'Arial, sans-serif', textShadow: '0 1px 1px rgba(0,0,0,0.3)'}}>
    <div style={{fontSize: 11, fontWeight: 700, letterSpacing: 1.3}}>MASTIC GUMS</div>
    <div style={{margin: '5px auto', width: 34, height: 34, border: '1.5px solid white', borderRadius: '50%', fontSize: 15, lineHeight: '32px', fontWeight: 800}}>ML</div>
    <div style={{fontSize: 13, lineHeight: 1.15, fontWeight: 600}}>100% NATURAL</div>
    <div style={{fontSize: 15, lineHeight: 1.15, fontWeight: 900}}>GREEK MASTIC GUM</div>
    <div style={{marginTop: 4, fontSize: 9, letterSpacing: 0.4, fontWeight: 700}}>FROM THE ISLAND OF CHIOS</div>
    <div style={{margin: '6px auto 0', width: 42, height: 19, border: '1px solid white', borderRadius: 12, fontSize: 10, lineHeight: '17px', fontWeight: 800}}>25g</div>
  </div>
);

const FixSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 255, left: 32, right: 32, textAlign: 'center', fontFamily: displayFont, fontSize: 94, lineHeight: 1.1}}>
      HOW TO <span style={{color: red}}>FIX</span> IT
    </div>
    <div style={{position: 'absolute', left: 70, top: 420, width: 600, fontFamily: bodyFont}}>
      <div style={{fontSize: 35, lineHeight: 1.12, fontWeight: 900}}>01 / <span style={{color: red}}>Mastic gum</span></div>
      <div style={{marginTop: 12, fontSize: 27, lineHeight: 1.25, fontWeight: 700}}>20-30 minutes daily. Loads the masseter. Direct pull on the muscle attaching right at the gonion point</div>
    </div>
    <div style={{position: 'absolute', top: 385, right: 22, width: 340, height: 280}}>
      <Img src={asset('mastic-gum-tin.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
      <MasticLabel />
    </div>
    <div style={{position: 'absolute', left: 70, top: 690, width: 600, fontFamily: bodyFont}}>
      <div style={{fontSize: 35, lineHeight: 1.12, fontWeight: 900}}>02 / <span style={{color: red}}>Tough meat</span></div>
      <div style={{marginTop: 12, fontSize: 27, lineHeight: 1.25, fontWeight: 700}}>Real resistance loading through normal eating</div>
    </div>
    <Img src={asset('beef.png')} style={{position: 'absolute', top: 675, right: 32, width: 350, height: 220, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 70, top: 930, width: 630, fontFamily: bodyFont}}>
      <div style={{fontSize: 34, lineHeight: 1.12, fontWeight: 900}}>03 / <span style={{color: red}}>Unilateral chewing correction</span></div>
      <div style={{marginTop: 12, fontSize: 27, lineHeight: 1.25, fontWeight: 700}}>Most men chew dominantly on one side, evening it out builds the weaker gonion point up</div>
    </div>
    <Img src={asset('skull.png')} style={{position: 'absolute', top: 905, right: 42, width: 290, height: 245, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 70, top: 1225, width: 620, fontFamily: bodyFont}}>
      <div style={{fontSize: 35, lineHeight: 1.12, fontWeight: 900}}>03 / <span style={{color: red}}>Hard mewing</span></div>
      <div style={{marginTop: 12, fontSize: 27, lineHeight: 1.25, fontWeight: 700}}>Sustained hard palate pressure, supports lateral jaw development</div>
    </div>
    <Img src={asset('palate-cutaway.png')} style={{position: 'absolute', top: 1175, right: 28, width: 350, height: 330, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1615, left: 205, right: 205, textAlign: 'center', backgroundColor: '#45433f', color: 'white', padding: '14px 12px', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.12, fontWeight: 900, letterSpacing: 0.5}}>SAVE THIS AND START TODAY</div>
    <BrandFooter top={1755} />
  </Paper>
);

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 320, left: 68, right: 68, textAlign: 'center', fontFamily: displayFont, fontSize: 89, lineHeight: 1.22, letterSpacing: 0.5}}>
      <div>MOST MEN NEVER</div>
      <div>UNDERSTAND THE</div>
      <div>IMPORTANCE OF</div>
      <div>THIS RATIO</div>
    </div>
    <div style={{position: 'absolute', top: 930, left: 80, right: 80, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 31, lineHeight: 1.28, fontWeight: 900}}>
      (COMMENT IF YOU HAVE EVER<br />MEASURED YOURS)
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1150, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1345, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 38, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 56, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, BeforeAfterSlide, MeasurementSlide, FixSlide, EndSlide];

export const PotentialAIBigonalWidthCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
