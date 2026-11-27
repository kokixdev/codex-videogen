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
const Footer: React.FC<{top?: number}> = ({top = 1836}) => (
  <div style={{position: 'absolute', zIndex: 6, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 300, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 122, lineHeight: 1.2}}>
      <div>HOW <span style={{color: red}}>NICOTINE</span></div><div>CHANGES YOUR</div><div>FACE</div>
    </div>
    <div style={{position: 'absolute', top: 736, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.18, fontWeight: 950}}>(most men use it wrong)</div>
    <div style={{position: 'absolute', zIndex: 3, top: 822, left: 680, color: '#aaa69f', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.1}}>POTENTIAL AI</div>
    <Img src={asset('cover.png')} style={{position: 'absolute', top: 838, left: 24, width: 1032, height: 1548, objectFit: 'contain', objectPosition: 'center top'}} />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 340, left: 18, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 340, right: 18, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 610, left: 34, width: 1012, height: 506, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 372, left: 538, height: 790, width: 4, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1350, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, fontSize: 49, lineHeight: 1.16, fontWeight: 950, fontStyle: 'italic'}}>THIS ISN’T GENETICS, SLIDE<br />TO SEE THE DIFFERENCE <span style={{fontSize: 72, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1820} />
  </Paper>
);

const Correct: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 260, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.14}}>
      <div>IF USED</div><div style={{color: red}}>CORRECTLY</div>
    </div>
    <Img src={asset('correct-pair.png')} style={{position: 'absolute', top: 620, left: 40, width: 1000, height: 500, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1140, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}><span style={{color: green}}>Reduces puffiness</span> temporarily<br />through vasoconstriction</div>
    <div style={{position: 'absolute', top: 1360, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}><span style={{color: green}}>Suppresses appetite</span>, helps<br />you stay lean</div>
    <div style={{position: 'absolute', top: 1566, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.16, fontWeight: 950}}><span style={{color: green}}>Sharpens alertness,</span> makes you<br />look more awake in the<br />moment</div>
    <Footer top={1842} />
  </Paper>
);

const Incorrect: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 114, lineHeight: 1.18}}>
      <div>IF USED</div><div style={{color: red}}>INCORRECTLY</div>
    </div>
    <Img src={asset('incorrect-trio.png')} style={{position: 'absolute', top: 626, left: 12, width: 1056, height: 352, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1030, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.17, fontWeight: 950}}>Constant use keeps your<br />system <span style={{color: red}}>chronically stimulated</span></div>
    <div style={{position: 'absolute', top: 1256, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}>Reduced blood flow shows up<br />as <span style={{color: red}}>duller skin</span>, less elasticity,<br />a permanently tired look</div>
    <div style={{position: 'absolute', top: 1552, left: 46, right: 46, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}>The real issue was never the<br />substance — it’s the<br /><span style={{color: red}}>frequency</span></div>
    <Footer top={1842} />
  </Paper>
);

const NoSmoking: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 1, left: 800, top: 500, width: 190, height: 190, border: `18px solid ${red}`, borderRadius: '50%'}} />
    <div style={{position: 'absolute', zIndex: 2, left: 882, top: 486, width: 18, height: 224, backgroundColor: red, transform: 'rotate(-45deg)', transformOrigin: 'center'}} />
    <Img src={asset('cigarette.png')} style={{position: 'absolute', zIndex: 3, left: 715, top: 566, width: 346, height: 68, objectFit: 'contain'}} />
  </>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 220, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>THE <span style={{color: red}}>FIX</span></div>

    <div style={{position: 'absolute', top: 390, left: 54, right: 40, fontFamily: bodyFont, fontSize: 56, lineHeight: 1.12, fontWeight: 950}}><span style={{color: green}}>Cut it out</span> if you can</div>

    <div style={{position: 'absolute', top: 510, left: 54, width: 635, fontFamily: bodyFont, fontSize: 44, lineHeight: 1.18, fontWeight: 950}}><span style={{color: green}}>Reduce frequency</span> —<br />that’s what removes<br />your recovery window</div>
    <NoSmoking />

    <div style={{position: 'absolute', top: 778, left: 54, width: 635, fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}><span style={{color: green}}>Never first thing<br />after waking</span> — protects your<br />baseline stress response</div>
    <Img src={asset('wake.png')} style={{position: 'absolute', top: 762, right: 18, width: 354, height: 238, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1050, left: 54, width: 630, fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}><span style={{color: green}}>Prioritise sleep and<br />nutrition</span> hard if you are<br />using it</div>
    <Img src={asset('nutrition.png')} style={{position: 'absolute', top: 1040, right: 18, width: 344, height: 250, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1370, left: 54, width: 650, fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}><span style={{color: green}}>Judge it</span> on your face<br />over months, not the<br />mirror check today</div>
    <Img src={asset('mirror.png')} style={{position: 'absolute', top: 1328, right: 22, width: 318, height: 300, objectFit: 'contain'}} />
    <Footer top={1838} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 470, left: 36, right: 36, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1.34}}><div>NICOTINE ISN’T THE</div><div>ENEMY. FREQUENCY IS.</div></div>
    <div style={{position: 'absolute', top: 1032, left: 72, right: 72, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 46, lineHeight: 1.38, fontWeight: 950}}>(Send this to someone who<br />thinks it’s harmless because<br />they ‘only do it sometimes’)</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1430, left: 457, width: 166, height: 166, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1616, left: 30, right: 30, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 950}}>DOWNLOAD</div><div style={{fontSize: 68, fontWeight: 950, color: red}}>POTENTIAL AI</div><div style={{fontSize: 40, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1886} />
  </Paper>
);

export const PotentialAINicotineCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Correct key="3" />, <Incorrect key="4" />, <Fix key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
