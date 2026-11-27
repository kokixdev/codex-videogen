import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post13/${name}`);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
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
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1285, left: 465, width: 150, height: 150, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1450, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.14}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 66, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 235, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.23, letterSpacing: 0.6, transform: 'scaleX(1.08)'}}>
      <div>HOW YOUR</div>
      <div><span style={{color: red}}>EYE AREA</span> CHANGES</div>
      <div>EVERYTHING</div>
    </div>
    <div style={{position: 'absolute', top: 700, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.22, fontWeight: 900}}>
      (Including your mistakes and<br />how to improve it)
    </div>
    <Img src={asset('cover.png')} style={{position: 'absolute', left: 0, top: 870, width: 1080, height: 1050, objectFit: 'contain', objectPosition: 'center top', maskImage: 'linear-gradient(to bottom, black 0%, black 95%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 95%, transparent 100%)'}} />
    <div style={{position: 'absolute', left: 80, top: 1475, color: '#e2ded5', fontFamily: bodyFont, fontSize: 20, fontWeight: 800, letterSpacing: 2}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 310, left: 18, width: 505, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05, transform: 'scaleX(1.25)'}}>BEFORE</div>
    <div style={{position: 'absolute', top: 310, right: 18, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05, transform: 'scaleX(1.25)'}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 2, top: 475, left: 539, height: 990, width: 3, backgroundColor: ink}} />
    <Img src={asset('before.png')} style={{position: 'absolute', left: 8, top: 545, width: 532, height: 850, objectFit: 'cover', objectPosition: 'center top'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', left: 540, top: 545, width: 532, height: 850, objectFit: 'cover', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, fontWeight: 900, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 52, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <Footer top={1715} />
  </Paper>
);

const SmallProductLabel: React.FC<{kind: 'madara'|'foligain'; style?: React.CSSProperties}> = ({kind, style}) => (
  <div style={{position: 'absolute', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: kind === 'foligain' ? '#b72729' : '#686868', fontFamily: 'Arial, sans-serif', fontSize: kind === 'foligain' ? 10 : 9, lineHeight: 1.08, fontWeight: 900, textAlign: 'center', letterSpacing: 0.1, ...style}}>
    {kind === 'madara' ? <><span>MÁDARA</span><span style={{fontSize: 8, color: '#222'}}>EYE CREAM</span></> : <><span>FOLIGAIN</span><span style={{fontSize: 9, color: '#222'}}>MINOXIDIL</span></>}
  </div>
);

const IssueTitle: React.FC = () => (
  <div style={{position: 'absolute', top: 245, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.18, letterSpacing: 0.5, transform: 'scaleX(1.14)'}}>
    <div>WHAT YOUR DOING</div><div style={{color: red}}>WRONG</div>
  </div>
);
const ItemHeading: React.FC<{number: string; children: React.ReactNode; width?: number}> = ({number, children, width = 700}) => (
  <div style={{fontFamily: bodyFont, fontSize: 34, lineHeight: 1.13, fontWeight: 900, width}}><span>{number} / </span><span style={{color: red}}>{children}</span></div>
);
const Body: React.FC<{children: React.ReactNode; top: number; width?: number}> = ({children, top, width = 690}) => (
  <div style={{position: 'absolute', top, left: 105, width, fontFamily: bodyFont, fontSize: 28, lineHeight: 1.28, fontWeight: 700}}>{children}</div>
);

const DoingWrong: React.FC = () => (
  <Paper>
    <Header /><IssueTitle />
    <div style={{position: 'absolute', top: 560, left: 105}}><ItemHeading number="01">Rubbing your eyes</ItemHeading></div>
    <Body top={620} width={650}>Breaks the blood vessels<br />underneath, causing dark circles,<br />puffiness, and premature crow's<br />feet</Body>
    <Img src={asset('rub-eyes.png')} style={{position: 'absolute', top: 555, right: 34, width: 285, height: 235, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 810, left: 105}}><ItemHeading number="02">Staring at screens</ItemHeading></div>
    <Body top={870} width={640}>Cuts your blink rate, drying your<br />eyes out</Body>
    <Img src={asset('screens.png')} style={{position: 'absolute', top: 790, right: 0, width: 360, height: 225, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1060, left: 105}}><ItemHeading number="03">Poor sleep quality</ItemHeading></div>
    <Body top={1120} width={640}>Restless or shallow sleep<br />leaves puffiness and dullness<br />even after 8 hours in bed</Body>
    <Img src={asset('sleep.png')} style={{position: 'absolute', top: 1085, right: 28, width: 330, height: 215, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1350, left: 105}}><ItemHeading number="04">Trusting eye creams</ItemHeading></div>
    <Body top={1410} width={650}>Fix the actual habits causing<br />problems instead</Body>
    <div style={{position: 'absolute', top: 1328, right: 54, width: 230, height: 285}}>
      <Img src={asset('eye-cream-hand.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
      <SmallProductLabel kind="madara" style={{top: 70, left: 73, width: 88, height: 56, transform: 'rotate(-2deg)'}} />
    </div>
    <div style={{position: 'absolute', top: 1645, left: 60, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, fontStyle: 'italic', fontWeight: 900}}>
      SLIDE TO IMPROVE IT <span style={{display: 'inline-block', marginLeft: 10, fontSize: 50, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1765} />
  </Paper>
);

const ImproveYours: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 106, lineHeight: 1.18, transform: 'scaleX(1.17)'}}>
      <div>HOW TO <span style={{color: red}}>IMPROVE</span></div><div>YOURS</div>
    </div>

    <div style={{position: 'absolute', top: 585, left: 92, width: 670}}><ItemHeading number="01">Stop rubbing</ItemHeading></div>
    <Body top={645} width={660}>If it's allergies, treat the actual<br />allergy</Body>
    <Img src={asset('rub-eyes.png')} style={{position: 'absolute', top: 560, right: 20, width: 330, height: 240, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 850, left: 92, width: 670}}><ItemHeading number="02">20-20-20 rule</ItemHeading></div>
    <Body top={910} width={650}>Every 20 minutes, look at<br />something 20 feet away for 20<br />seconds</Body>
    <Img src={asset('stopwatch.png')} style={{position: 'absolute', top: 830, right: -5, width: 385, height: 250, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1150, left: 92, width: 670}}><ItemHeading number="03">Consciously blink more</ItemHeading></div>
    <Body top={1210} width={610}>During screen work — cuts a big<br />chunk of the dryness driving the<br />strain</Body>
    <Img src={asset('blink-face.png')} style={{position: 'absolute', top: 1135, right: 30, width: 300, height: 260, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1460, left: 92, width: 590}}><ItemHeading number="04" width={570}>Minoxidil &amp; derma roller</ItemHeading></div>
    <Body top={1540} width={560}>Combo shown to meaningfully<br />outperform either one alone</Body>
    <div style={{position: 'absolute', top: 1415, right: 16, width: 390, height: 260}}>
      <Img src={asset('product-hands.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
      <SmallProductLabel kind="foligain" style={{top: 116, left: 237, width: 56, height: 46, backgroundColor: 'rgba(255,255,255,0.92)', transform: 'rotate(1deg)'}} />
    </div>
    <Footer top={1770} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 420, left: 35, right: 35, textAlign: 'center', fontFamily: displayFont, fontSize: 103, lineHeight: 1.32, letterSpacing: 0.6}}>
      <div>YOUR EYES ARE THE</div><div>WINDOW TO YOUR</div><div>SOUL. MAKE THEM</div><div>LOOK GOOD</div>
    </div>
    <div style={{position: 'absolute', top: 1075, left: 70, right: 70, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 35, lineHeight: 1.34, fontWeight: 900}}>
      (COMMENT IF YOU STILL WASTE<br />MONEY ON EYE CREAM )
    </div>
    <AppCTA />
    <Footer top={1795} />
  </Paper>
);

export const PotentialAIEyeAreaCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <DoingWrong key="3" />, <ImproveYours key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
