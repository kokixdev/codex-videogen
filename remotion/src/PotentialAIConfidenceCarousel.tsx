import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post26/' + name);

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
    <div style={{position: 'absolute', top: 290, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 126, lineHeight: 1.04}}>
      <div>THE REASON</div><div><span style={{color: red}}>CONFIDENCE</span> IS</div><div>KING</div>
    </div>
    <div style={{position: 'absolute', top: 715, left: 44, right: 44, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.12, fontWeight: 950}}>(Nothing else matters if your<br />scared)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 825, left: 0, width: 1080, height: 1200, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1640, left: 70, color: '#d8d3cb', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.4}}>POTENTIAL AI</div>
  </Paper>
);

const PairQuestion: React.FC<{line1: React.ReactNode; line2: React.ReactNode; left: string; right: string; top?: number; imageTop?: number; imageHeight?: number}> = ({line1, line2, left, right, top = 270, imageTop = 675, imageHeight = 700}) => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.02}}>
      <div>{line1}</div><div>{line2}</div>
    </div>
    <Img src={asset(left)} style={{position: 'absolute', top: imageTop, left: 28, width: 500, height: imageHeight, objectFit: 'cover', objectPosition: 'center center'}} />
    <Img src={asset(right)} style={{position: 'absolute', top: imageTop, right: 28, width: 500, height: imageHeight, objectFit: 'cover', objectPosition: 'center center'}} />
    <div style={{position: 'absolute', zIndex: 5, top: imageTop - 18, left: 539, width: 3, height: imageHeight + 36, backgroundColor: ink}} />
    <Footer top={1740} />
  </Paper>
);

const Following: React.FC = () => <PairQuestion line1="WHO ARE YOU" line2={<><span style={{color: red}}>FOLLOWING</span>?</>} left="warrior-left.png" right="warrior-right.png" imageTop={650} imageHeight={760} />;
const Betting: React.FC = () => <PairQuestion line1="WHO ARE YOU" line2={<><span style={{color: red}}>BETTING</span> ON?</>} left="fighter-left.png" right="fighter-right.png" imageTop={650} imageHeight={760} />;
const Hiring: React.FC = () => <PairQuestion line1="WHO ARE YOU" line2={<><span style={{color: red}}>HIRING</span>?</>} left="hiring-left.png" right="hiring-right.png" imageTop={675} imageHeight={720} />;
const Course: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 15, right: 15, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.01}}>
      <div>WHO’S COURSE</div><div>ARE YOU</div><div><span style={{color: red}}>BUYING</span>?</div>
    </div>
    <Img src={asset('course-left.png')} style={{position: 'absolute', top: 790, left: 26, width: 503, height: 660, objectFit: 'cover', objectPosition: 'center center'}} />
    <Img src={asset('course-right.png')} style={{position: 'absolute', top: 790, right: 26, width: 503, height: 660, objectFit: 'cover', objectPosition: 'center center'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 770, left: 539, width: 3, height: 700, backgroundColor: ink}} />
    <Footer top={1740} />
  </Paper>
);

const Attractive: React.FC = () => <PairQuestion line1="WHO’S MORE" line2={<><span style={{color: red}}>ATTRACTIVE</span>?</>} left="bar-left.png" right="bar-right.png" imageTop={675} imageHeight={720} />;

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 320, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 98, lineHeight: 1.12}}>
      <div>PEOPLE</div><div>SUBCONSCIOUSLY</div><div>CHOOSE CONFIDENCE</div><div>EVERY SINGLE TIME!</div>
    </div>
    <div style={{position: 'absolute', top: 900, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 104, lineHeight: 1.08}}>
      <div>MAKE SURE THEY</div><div>CHOOSE YOU</div>
    </div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1240, left: 455, width: 170, height: 170, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1435, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 44, fontWeight: 950}}>DOWNLOAD</div>
      <div style={{fontSize: 76, fontWeight: 950, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 44, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1800} />
  </Paper>
);

export const PotentialAIConfidenceCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <Attractive key="2" />, <Following key="3" />, <Betting key="4" />, <Hiring key="5" />, <Course key="6" />, <Closing key="7" />];
  return slides[Math.min(frame, slides.length - 1)];
};

