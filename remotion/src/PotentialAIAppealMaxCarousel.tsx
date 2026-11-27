import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c21f2b';
const green = '#228644';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post33/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 5, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 220}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top = 1810}) => (
  <div style={{position: 'absolute', zIndex: 5, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 335, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 133, lineHeight: 1.12}}>
      <div>HOW TO ACTUALLY</div><div style={{color: red}}>APPEALMAX</div>
    </div>
    <div style={{position: 'absolute', top: 665, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.15, fontWeight: 950}}>(most men are getting it wrong)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 770, left: 0, width: 1080, height: 1440, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 3, top: 1712, right: 66, color: '#b5b0a7', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.5}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 338, left: 18, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 338, right: 18, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 600, left: 44, width: 992, height: 496, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 374, left: 538, height: 790, width: 4, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1350, left: 78, right: 78, textAlign: 'center', fontFamily: bodyFont, fontSize: 56, lineHeight: 1.18, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 78, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1805} />
  </Paper>
);

const AppealExplainer: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 255, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.04}}>
      <div>SO WHAT ACTUALLY</div><div>IS <span style={{color: red}}>APPEAL</span></div>
    </div>
    <Img src={asset('appeal-trio.png')} style={{position: 'absolute', top: 565, left: 30, width: 1020, height: 482, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1062, left: 58, right: 58, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.15, fontWeight: 950}}>
      <div>Appeal is <span style={{color: red}}>not your bone</span></div>
      <div><span style={{color: red}}>structure</span> - it’s everything else</div>
      <div>— and it’s <span style={{color: green}}>fully trainable.</span> Hair,</div>
      <div>contrast, features, style ext.</div>
      <div>Two people with the same</div>
      <div>bone structure, can have wildly</div>
      <div>different appeal</div>
    </div>
    <div style={{position: 'absolute', top: 1512, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.15, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO<br />INCREASE YOUR APPEAL <span style={{fontSize: 66, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1812} />
  </Paper>
);

const Lever: React.FC<{top: number; number: string; title: string; children: React.ReactNode}> = ({top, number, title, children}) => (
  <div style={{position: 'absolute', top, left: 34, width: 572}}>
    <div style={{fontFamily: bodyFont, fontSize: 50, lineHeight: 1.08, fontWeight: 950}}><span>{number} / </span><span style={{color: red}}>{title}</span></div>
    <div style={{marginLeft: 78, marginTop: 12, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.13, fontWeight: 850}}>{children}</div>
  </div>
);

const Levers: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 240, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.12}}>
      <div>THE <span style={{color: red}}>4 MOST</span></div><div><span style={{color: red}}>IMPORTANT</span> LEVERS</div>
    </div>
    <Lever top={586} number="01" title="Hair">Objectively the single<br />most important</Lever>
    <Lever top={824} number="02" title="Grooming">Matched to your face<br />shape. Thick eyebrows<br />and lashes always<br />look good!</Lever>
    <Lever top={1192} number="03" title="Style">Fit over trend - always</Lever>
    <Lever top={1416} number="04" title="Presence">Posture and eye contact<br />change everything</Lever>
    <Img src={asset('six-portraits.png')} style={{position: 'absolute', top: 590, right: 20, width: 438, height: 682, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1668, left: 125, right: 125, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO SEE WHERE<br />TO START <span style={{fontSize: 62, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1830} />
  </Paper>
);

const StepCrop: React.FC<{left: number; top: number; width: number; height: number; col: 0 | 1; row: 0 | 1}> = ({left, top, width, height, col, row}) => (
  <div style={{position: 'absolute', left, top, width, height, overflow: 'hidden'}}>
    <Img src={asset('steps-grid.png')} style={{position: 'absolute', width: width * 2, height: height * 2, maxWidth: 'none', left: col ? -width : 0, top: row ? -height : 0, objectFit: 'fill'}} />
  </div>
);

const Steps: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 128, lineHeight: 1.06}}>START HERE!</div>
    <div style={{position: 'absolute', top: 456, left: 38, width: 650, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.08, fontWeight: 950}}>01 / <span style={{color: red}}>Get a haircut<br />matched to your face</span></div>
    <div style={{position: 'absolute', top: 586, left: 70, width: 590, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.15, fontWeight: 850}}>Not just copied off someone else</div>
    <StepCrop left={688} top={448} width={370} height={248} col={0} row={0} />

    <div style={{position: 'absolute', top: 720, left: 38, width: 642, fontFamily: bodyFont, fontSize: 52, lineHeight: 1.08, fontWeight: 950}}>02 / Pick one <span style={{color: red}}>grooming<br />upgrade</span> and stick to it</div>
    <div style={{position: 'absolute', top: 850, left: 70, width: 610, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.15, fontWeight: 850}}>Whether that be daily<br />shaving, trimming your<br />eyebrows, applying lash<br />serum ext</div>
    <StepCrop left={710} top={720} width={346} height={232} col={1} row={0} />

    <div style={{position: 'absolute', top: 1040, left: 38, width: 650, fontFamily: bodyFont, fontSize: 51, lineHeight: 1.08, fontWeight: 950}}>03 / <span style={{color: red}}>Practise posture and<br />eye</span> contact daily</div>
    <div style={{position: 'absolute', top: 1158, left: 70, width: 610, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.15, fontWeight: 850}}>Presence can be trained,<br />it’s not just your personality</div>
    <StepCrop left={702} top={1040} width={356} height={238} col={0} row={1} />
    <div style={{position: 'absolute', zIndex: 2, top: 1154, left: 837, width: 58, height: 10, backgroundColor: ink}} />
    <div style={{position: 'absolute', zIndex: 2, top: 1137, left: 884, width: 0, height: 0, borderTop: '25px solid transparent', borderBottom: '25px solid transparent', borderLeft: `32px solid ${ink}`}} />

    <div style={{position: 'absolute', top: 1320, left: 38, width: 600, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.08, fontWeight: 950}}>04 / Fix your <span style={{color: red}}>style</span></div>
    <div style={{position: 'absolute', top: 1388, left: 70, width: 590, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.15, fontWeight: 850}}>Clothes that fit well always<br />look good</div>
    <StepCrop left={700} top={1305} width={356} height={238} col={1} row={1} />
    <div style={{position: 'absolute', top: 1606, left: 150, right: 150, padding: '18px 14px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 50, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS AND START<br />NOW</div>
    <Footer top={1848} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 420, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.16}}>
      <div>INCREASING YOUR</div><div>APPEAL IS EASY IF YOU</div><div>KNOW HOW</div>
    </div>
    <div style={{position: 'absolute', top: 1018, left: 90, right: 90, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 48, lineHeight: 1.25, fontWeight: 950}}>(SEND THIS TO SOMEONE WHO<br />STILL BLAMING GENETICS)</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1320, left: 451, width: 178, height: 178, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1524, left: 30, right: 30, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 49, fontWeight: 950}}>DOWNLOAD</div><div style={{fontSize: 80, fontWeight: 950, color: red}}>POTENTIAL AI</div><div style={{fontSize: 46, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1855} />
  </Paper>
);

export const PotentialAIAppealMaxCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <AppealExplainer key="3" />, <Levers key="4" />, <Steps key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
