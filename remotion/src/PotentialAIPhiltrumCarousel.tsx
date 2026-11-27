import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post27/' + name);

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

const Footer: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 248, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 118, lineHeight: 1.02}}>
      <div>HOW YOUR</div><div><span style={{color: red}}>PHILTRUM</span></div><div>CHANGES YOUR</div><div>ATTRACTIVENESS</div>
    </div>
    <div style={{position: 'absolute', top: 745, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.12, fontWeight: 950}}>(most men don’t even know<br />this feature has a name)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 900, left: 0, width: 1080, height: 1120, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1640, left: 70, color: '#d8d3cb', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.4}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 320, left: 20, width: 510, textAlign: 'center', fontFamily: displayFont, fontSize: 128, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 320, right: 20, width: 510, textAlign: 'center', fontFamily: displayFont, fontSize: 128, lineHeight: 1}}>AFTER</div>
    <Img src={asset('compare-1.png')} style={{position: 'absolute', top: 535, left: 24, width: 510, height: 855, objectFit: 'cover', objectPosition: 'center center'}} />
    <Img src={asset('compare-2.png')} style={{position: 'absolute', top: 535, right: 24, width: 510, height: 855, objectFit: 'cover', objectPosition: 'center center'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 320, left: 538, height: 1095, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1455, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.13, fontWeight: 950, fontStyle: 'italic'}}>ONE SUBTLE FEATURE MAKES A<br />BIG DIFFERENCE</div>
    <div style={{position: 'absolute', top: 1605, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.08, fontWeight: 950, fontStyle: 'italic'}}>SLIDE FOR THE EXPLANATION <span style={{fontSize: 64, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1790} />
  </Paper>
);

const PhiltrumDefinition: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 255, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 122, lineHeight: 1.03}}>
      <div>WHAT IS THE</div><div style={{color: red}}>PHILTRUM?</div>
    </div>
    <Img src={asset('anatomy-1.png')} style={{position: 'absolute', top: 565, left: 28, width: 500, height: 420, objectFit: 'contain'}} />
    <Img src={asset('anatomy-2.png')} style={{position: 'absolute', top: 565, right: 28, width: 500, height: 420, objectFit: 'contain'}} />
    <svg style={{position: 'absolute', zIndex: 6, top: 684, left: 769, width: 72, height: 104}} viewBox="0 0 72 104" aria-hidden="true">
      <path d="M36 2C17 2 3 17 3 36c0 24 33 65 33 65s33-41 33-65C69 17 55 2 36 2Z" fill={red}/>
      <circle cx="36" cy="36" r="12" fill="#fff4eb"/>
    </svg>
    <div style={{position: 'absolute', top: 1015, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.13, fontWeight: 950}}>
      <div>The vertical groove between the base of your</div><div>nose and your upper lip. It’s one of eleven ratios</div><div>used in classic facial-proportion analysis.</div>
      <div style={{marginTop: 14, color: red}}>Ideal range for men sits around 13-15mm</div><div>— but that number means nothing on its own.</div>
    </div>
    <Footer top={1780} />
  </Paper>
);

const Importance: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 248, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 126, lineHeight: 1.03}}><div>WHY ITS SO</div><div>IMPORTANT</div></div>
    <div style={{position: 'absolute', top: 550, left: 54, width: 675, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.12, fontWeight: 950}}>
      A <span style={{color: red}}>short philtrum</span> reads more youthful and lets your upper lip sit fuller
    </div>
    <Img src={asset('ratio-1.png')} style={{position: 'absolute', top: 545, right: 44, width: 285, height: 220, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 790, left: 54, width: 675, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.12, fontWeight: 950}}>
      A <span style={{color: red}}>long philtrum</span> reads more mature, not automatically worse
    </div>
    <Img src={asset('ratio-2.png')} style={{position: 'absolute', top: 785, right: 44, width: 285, height: 220, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1035, left: 54, width: 675, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.1, fontWeight: 950}}>
      It only works as a <span style={{color: red}}>ratio</span> against your nose, lip fullness, and chin height — so the <span style={{color: red}}>same length looks completely different on two different faces</span>
    </div>
    <Img src={asset('ratio-3.png')} style={{position: 'absolute', top: 1080, right: 44, width: 285, height: 225, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1435, left: 54, width: 675, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.1, fontWeight: 950}}>
      It also <span style={{color: red}}>changes with age</span>, lengthening again at around age 30 due to soft tissue changes.
    </div>
    <Img src={asset('ratio-4.png')} style={{position: 'absolute', top: 1420, right: 44, width: 285, height: 245, objectFit: 'contain'}} />
    <Footer top={1785} />
  </Paper>
);

const StepTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: bodyFont, fontSize: 56, lineHeight: 1.04, fontWeight: 950}}>{children}</div>
);
const StepBody: React.FC<{children: React.ReactNode; fontSize?: number}> = ({children, fontSize = 40}) => (
  <div style={{width: 680, marginTop: 6, fontFamily: bodyFont, fontSize, lineHeight: 1.1, fontWeight: 950}}>{children}</div>
);

const Steps: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 126, lineHeight: 1.03}}><div>HOW TO NATURALLY</div><div>CHANGE IT</div></div>

    <div style={{position: 'absolute', top: 535, left: 48, width: 690}}>
      <StepTitle>03 / <span style={{color: red}}>Grow a beard or<br />moustache</span></StepTitle>
      <StepBody>Makes the philtrum appear shorter whilst maintaining masculinity</StepBody>
    </div>
    <Img src={asset('step-1.png')} style={{position: 'absolute', top: 565, right: 40, width: 310, height: 200, objectFit: 'cover'}} />

    <div style={{position: 'absolute', top: 835, left: 48, width: 690}}>
      <StepTitle>02 / <span style={{color: red}}>Training a slight<br />resting smile</span></StepTitle>
      <StepBody>Training a slight lip lift or resting smile encourages the soft tissue to change over time and visibly softens the long philtrum</StepBody>
    </div>
    <Img src={asset('step-2.png')} style={{position: 'absolute', top: 890, right: 40, width: 310, height: 200, objectFit: 'cover'}} />

    <div style={{position: 'absolute', top: 1265, left: 48, width: 690}}>
      <StepTitle>01 / <span style={{color: red}}>Keeping lips hydrated</span></StepTitle>
      <StepBody>Maintains fuller vermillion show, optically balancing the philtrum</StepBody>
    </div>
    <Img src={asset('step-3.png')} style={{position: 'absolute', top: 1275, right: 40, width: 310, height: 190, objectFit: 'cover'}} />
    <div style={{position: 'absolute', top: 1535, left: 150, right: 150, padding: '20px 18px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>COMMENT IF YOU’VE<br />NOTICED YOURS<br />LOOKING DIFFERENT</div>
    <Footer top={1805} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 335, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.12}}>
      <div>SUCH A SMALL</div><div>FEATURE CAN MAKE</div><div>SUCH A BIG</div><div>DIFFERENCE</div>
    </div>
    <div style={{position: 'absolute', top: 1015, left: 45, right: 45, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 48, lineHeight: 1.14, fontWeight: 950}}><div>(SEND THIS TO SOMEONE WHO</div><div>DOESNT EVEN KNOW WHAT IT</div><div>IS)</div></div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1370, left: 469, width: 142, height: 142, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1510, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 44, fontWeight: 950}}>DOWNLOAD</div>
      <div style={{fontSize: 76, fontWeight: 950, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 44, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1805} />
  </Paper>
);

export const PotentialAIPhiltrumCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <PhiltrumDefinition key="3" />, <Importance key="4" />, <Steps key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};

