import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const green = '#2f8b50';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post28/' + name);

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
    <div style={{position: 'absolute', top: 280, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 124, lineHeight: 1.04}}>
      <div>HOW TO ACHIEVE</div><div style={{color: red}}>FACIAL SYMMETRY</div>
    </div>
    <div style={{position: 'absolute', top: 565, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.12, fontWeight: 950}}>(Your causing your own<br />asymmetry)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 790, left: 0, width: 1080, height: 1180, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1640, left: 70, color: '#d8d3cb', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.4}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 325, left: 18, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 325, right: 18, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after-left.png')} style={{position: 'absolute', top: 560, left: 24, width: 510, height: 825, objectFit: 'cover', objectPosition: 'center center'}} />
    <Img src={asset('before-after-right.png')} style={{position: 'absolute', top: 560, right: 24, width: 510, height: 825, objectFit: 'cover', objectPosition: 'center center'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 320, left: 538, height: 1090, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1485, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.08, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 68, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1785} />
  </Paper>
);

const HabitTitle: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: bodyFont, fontSize: 56, lineHeight: 1.02, fontWeight: 950}}>{children}</div>
);
const HabitBody: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{width: 665, marginTop: 5, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.1, fontWeight: 950}}>{children}</div>
);
const HabitRow: React.FC<{top: number; title: React.ReactNode; children: React.ReactNode; image: string; imageTop?: number; imageHeight?: number}> = ({top,title,children,image,imageTop=top-12,imageHeight=190}) => (
  <>
    <div style={{position: 'absolute', top, left: 48, width: 680}}><HabitTitle>{title}</HabitTitle><HabitBody>{children}</HabitBody></div>
    <Img src={asset(image)} style={{position: 'absolute', top: imageTop, right: 40, width: 300, height: imageHeight, objectFit: 'contain', objectPosition: 'center center'}} />
  </>
);

const Habits: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 220, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.02}}>
      <div>THE <span style={{color: red}}>4 HABITS</span></div><div>BUILDING YOUR</div><div style={{color: red}}>ASYMMETRY</div>
    </div>
    <HabitRow top={600} title={<>01 / <span style={{color: red}}>Same side chewing</span></>} image="asymmetry-face.png" imageTop={610} imageHeight={210}>Like lifting weights with one arm for a year</HabitRow>
    <HabitRow top={795} title={<>02 / <span style={{color: red}}>Resting on your<br />hand</span></>} image="desk-pair-left.png" imageTop={820} imageHeight={205}>Adds one sided pressure for hours every single day</HabitRow>
    <HabitRow top={1020} title={<>03 / <span style={{color: red}}>Same side sleeping</span></>} image="sleep-pair-left.png" imageTop={1035} imageHeight={200}>Compresses your jaw and cheek against the pillow every night</HabitRow>
    <HabitRow top={1235} title={<>04 / <span style={{color: red}}>Not mewing</span></>} image="mewing-anatomy.png" imageTop={1230} imageHeight={250}>Removes the internal fundamental support your maxilla relies on to grow evenly</HabitRow>
    <div style={{position: 'absolute', top: 1510, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.08, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO SEE WHERE TO START <span style={{fontSize: 68, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1790} />
  </Paper>
);

const GuideLines: React.FC<{top: number; left: number; width: number; height: number}> = ({top,left,width,height}) => (
  <>
    <div style={{position: 'absolute', zIndex: 5, top: top+height*0.39, left: left+18, width: width-36, borderTop: '3px dashed rgba(35,35,35,.68)'}} />
    <div style={{position: 'absolute', zIndex: 5, top: top+height*0.17, left: left+width/2, height: height*0.72, borderLeft: '3px dashed rgba(35,35,35,.68)'}} />
  </>
);

const StepCopy: React.FC<{top: number; children: React.ReactNode}> = ({top,children}) => (
  <div style={{position: 'absolute', top, left: 52, width: 650, fontFamily: bodyFont, fontSize: 44, lineHeight: 1.16, fontWeight: 950}}>{children}</div>
);

const StartHere: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 132, lineHeight: 1.02}}>START HERE!</div>

    <StepCopy top={430}>01 / Consciously <span style={{color: red}}>chew<br />on your weaker side</span> until it evens out</StepCopy>
    <Img src={asset('asymmetry-face.png')} style={{position: 'absolute', top: 425, right: 36, width: 300, height: 260, objectFit: 'contain'}} />
    <GuideLines top={425} left={782} width={300} height={260} />

    <StepCopy top={730}>02 / <span style={{color: red}}>Sit upright<br />unsupported</span> instead of rested on your hand</StepCopy>
    <Img src={asset('desk-pair-right.png')} style={{position: 'absolute', top: 720, right: 28, width: 325, height: 260, objectFit: 'contain'}} />

    <StepCopy top={1020}>03 / Alternate which side you sleep on or <span style={{color: red}}>sleep on your back</span></StepCopy>
    <Img src={asset('sleep-pair-right.png')} style={{position: 'absolute', top: 1005, right: 28, width: 325, height: 260, objectFit: 'contain'}} />

    <StepCopy top={1315}>04 / <span style={{color: red}}>Mew constantly &amp;</span> hard mew if you know how</StepCopy>
    <Img src={asset('mewing-anatomy.png')} style={{position: 'absolute', top: 1290, right: 28, width: 320, height: 280, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1590, left: 150, right: 150, padding: '22px 18px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 50, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS AND START<br />NOW</div>
    <Footer top={1805} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 300, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.12}}>
      <div>YOUR SYMMETRY IS</div><div>DETERMINED BY</div><div>HABITS YOUR DONT</div><div>REALISE YOU DO</div>
    </div>
    <div style={{position: 'absolute', top: 980, left: 38, right: 38, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 48, lineHeight: 1.16, fontWeight: 950}}><div>(SEND THIS TO SOMEONE WHO</div><div>STILL BLAMING GENETICS)</div></div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1310, left: 469, width: 142, height: 142, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1465, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 44, fontWeight: 950}}>DOWNLOAD</div>
      <div style={{fontSize: 76, fontWeight: 950, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 44, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1805} />
  </Paper>
);

export const PotentialAIFacialSymmetryCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Habits key="3" />, <StartHere key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};

