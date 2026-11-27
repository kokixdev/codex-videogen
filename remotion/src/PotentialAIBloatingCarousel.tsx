import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post14/${name}`);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);
const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255, 253, 248, 0.16)'}} />
    {children}
  </AbsoluteFill>
);
const AppCTA: React.FC = () => (
  <>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1275, left: 465, width: 150, height: 150, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1440, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.14}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 66, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 238, left: 32, right: 32, textAlign: 'center', fontFamily: displayFont, fontSize: 118, lineHeight: 1.27, letterSpacing: 0.6}}>
      <div>HOW TO ACTUALLY</div>
      <div><span style={{color: red}}>DEBLOAT</span> IN 7</div>
      <div>DAYS</div>
    </div>
    <div style={{position: 'absolute', top: 735, left: 75, right: 75, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.22, fontWeight: 900}}>
      (The actual day-by-day protocol<br />to follow)
    </div>
    <Img src={asset('cover.png')} style={{position: 'absolute', left: 0, top: 900, width: 1080, height: 1020, objectFit: 'contain', objectPosition: 'center top', maskImage: 'linear-gradient(to bottom, black 0%, black 95%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 95%, transparent 100%)'}} />
    <div style={{position: 'absolute', right: 86, top: 1640, color: '#aaa69e', fontFamily: bodyFont, fontSize: 20, fontWeight: 800, letterSpacing: 2}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 310, left: 18, width: 505, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05, transform: 'scaleX(1.25)'}}>BEFORE</div>
    <div style={{position: 'absolute', top: 310, right: 18, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05, transform: 'scaleX(1.25)'}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 2, top: 475, left: 539, height: 950, width: 3, backgroundColor: ink}} />
    <Img src={asset('before.png')} style={{position: 'absolute', left: 8, top: 560, width: 532, height: 820, objectFit: 'cover', objectPosition: 'center top'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', left: 540, top: 560, width: 532, height: 820, objectFit: 'cover', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, fontWeight: 900, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 52, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <Footer top={1715} />
  </Paper>
);

const ProductLabel: React.FC<{type: 'tea'|'mcd'}> = ({type}) => type === 'tea' ? (
  <div style={{position: 'absolute', zIndex: 4, top: 68, left: 92, width: 110, height: 85, padding: 4, boxSizing: 'border-box', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#244d3a', backgroundColor: 'rgba(252,250,232,0.82)', fontFamily: 'Arial, sans-serif', fontSize: 9, lineHeight: 1.15, fontWeight: 900}}>
    <span style={{fontSize: 8}}>TRADITIONAL</span><span style={{fontSize: 8}}>MEDICINALS</span><span style={{marginTop: 3, color: '#314a37'}}>ORGANIC ROASTED</span><span>DANDELION ROOT</span>
  </div>
) : (
  <svg width="58" height="42" viewBox="0 0 58 42" style={{position: 'absolute', zIndex: 4, top: 111, left: 89}} aria-label="McDonald's arches">
    <path d="M7 37 C7 14 15 5 22 5 C28 5 29 21 29 37 M29 37 C29 21 31 5 37 5 C44 5 51 14 51 37" fill="none" stroke="#ffc72c" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const DayHeading: React.FC<{days: string}> = ({days}) => (
  <div style={{position: 'absolute', top: 245, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 104, lineHeight: 1.1}}>
    DAYS <span style={{color: red}}>{days}</span>
  </div>
);
const ListHeading: React.FC<{number: string; children: React.ReactNode}> = ({number, children}) => (
  <div style={{fontFamily: bodyFont, fontSize: 34, lineHeight: 1.12, fontWeight: 900}}><span>{number} / </span><span style={{color: red}}>{children}</span></div>
);
const ListBody: React.FC<{children: React.ReactNode; top: number; width?: number}> = ({children, top, width = 700}) => (
  <div style={{position: 'absolute', top, left: 72, width, fontFamily: bodyFont, fontSize: 28, lineHeight: 1.25, fontWeight: 700}}>{children}</div>
);

const DaysOneToThree: React.FC = () => (
  <Paper>
    <Header /><DayHeading days="1-3" />
    <div style={{position: 'absolute', top: 450, left: 72, width: 745}}><ListHeading number="01">Cut carbonated drinks</ListHeading></div>
    <ListBody top={510} width={690}>Less swallowed air trapped in<br />your gut</ListBody>
    <Img src={asset('soda.png')} style={{position: 'absolute', top: 430, right: 40, width: 230, height: 250, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 700, left: 72, width: 735}}><ListHeading number="02">Cut processed food</ListHeading></div>
    <ListBody top={760}>No more unnecessary salt</ListBody>
    <div style={{position: 'absolute', top: 685, right: 40, width: 260, height: 180}}>
      <Img src={asset('burger.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
      <ProductLabel type="mcd" />
    </div>

    <div style={{position: 'absolute', top: 920, left: 72, width: 735}}><ListHeading number="03">Dandelion root tea</ListHeading></div>
    <ListBody top={980}>Genuine diuretic, not a gimmick</ListBody>
    <div style={{position: 'absolute', top: 880, right: 40, width: 260, height: 245}}>
      <Img src={asset('tea.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
      <ProductLabel type="tea" />
    </div>

    <div style={{position: 'absolute', top: 1150, left: 72, width: 735}}><ListHeading number="04">Slow down eating</ListHeading></div>
    <ListBody top={1210}>Less swallowed air again</ListBody>
    <Img src={asset('eating.png')} style={{position: 'absolute', top: 1125, right: 28, width: 320, height: 230, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1400, left: 72, width: 735}}><ListHeading number="05">Temporarily low carbs</ListHeading></div>
    <ListBody top={1460}>Releases water bound to<br />glycogen</ListBody>
    <Img src={asset('bread.png')} style={{position: 'absolute', top: 1370, right: 30, width: 370, height: 230, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1630, left: 240, width: 600, height: 90, display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#444', color: '#fff', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.12, fontWeight: 900, textAlign: 'center', textDecoration: 'underline'}}>SAVE THIS AND START<br />TODAY</div>
    <Footer top={1770} />
  </Paper>
);

const DaysFourToSeven: React.FC = () => (
  <Paper>
    <Header /><DayHeading days="4-7" />
    <div style={{position: 'absolute', top: 465, left: 62, width: 700}}><ListHeading number="01">Potassium rich meals</ListHeading></div>
    <ListBody top={525} width={670}>Spinach, avocado, banana —<br />rebalances sodium fast</ListBody>
    <Img src={asset('potassium-foods.png')} style={{position: 'absolute', top: 430, right: 25, width: 360, height: 280, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 805, left: 62, width: 700}}><ListHeading number="02">Walk after meals</ListHeading></div>
    <ListBody top={865}>Moves digestion along</ListBody>
    <Img src={asset('walking.png')} style={{position: 'absolute', top: 760, right: 40, width: 290, height: 405, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1075, left: 62, width: 700}}><ListHeading number="03">Facial lymphatic<br />drainage each morning</ListHeading></div>
    <ListBody top={1210} width={690}>Massage from the center of your<br />face outward toward your ears,<br />then down your neck, the actual<br />drainage pathway, not a random<br />rub</ListBody>
    <Img src={asset('massage.png')} style={{position: 'absolute', top: 1170, right: 25, width: 330, height: 235, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1540, left: 240, width: 600, height: 95, display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#444', color: '#fff', fontFamily: bodyFont, fontSize: 31, lineHeight: 1.12, fontWeight: 900, textAlign: 'center', textDecoration: 'underline'}}>COMMENT IF YOUVE<br />TRIED ANY OF THESE</div>
    <Footer top={1760} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 335, left: 35, right: 35, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1.31, letterSpacing: 0.6}}>
      <div>BLOATING ISN’T</div><div>JUST ONE PROBLEM</div><div>- ITS A SEQUENCE</div><div>YOU NEED TO</div><div>CORRECT</div>
    </div>
    <div style={{position: 'absolute', top: 1070, left: 65, right: 65, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 36, lineHeight: 1.34, fontWeight: 900}}>
      (COMMENT IF YOUVE DEBLOATED<br />RECENTLY )
    </div>
    <AppCTA />
    <Footer top={1790} />
  </Paper>
);

export const PotentialAIBloatingCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <DaysOneToThree key="3" />, <DaysFourToSeven key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
