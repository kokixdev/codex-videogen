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
const Footer: React.FC<{top?: number}> = ({top = 1840}) => (
  <div style={{position: 'absolute', zIndex: 6, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 294, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: 128, lineHeight: 1.17}}>
      <div>BECOME A</div><div><span style={{color: red}}>10/10</span> MAN</div>
    </div>
    <div style={{position: 'absolute', top: 620, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.2, fontWeight: 950}}>(5 daily habits separating 10/10<br />men from everyone else)</div>
    <div style={{position: 'absolute', zIndex: 3, top: 900, left: 66, color: '#aaa69f', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.1}}>POTENTIAL AI</div>
    <Img src={asset('cover.png')} style={{position: 'absolute', top: 850, left: 40, width: 1000, height: 1293, objectFit: 'contain', objectPosition: 'center top'}} />
  </Paper>
);

const MorningSunlight: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 28, right: 28, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.2}}><div>MORNING</div><div>SUNLIGHT</div></div>
    <Img src={asset('sunlight.png')} style={{position: 'absolute', top: 576, left: 28, width: 1024, height: 512, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1110, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.17, fontWeight: 950}}>10-30 mins outside within<br />an hour of waking.</div>
    <div style={{position: 'absolute', top: 1320, left: 58, right: 58, textAlign: 'center', color: green, fontFamily: bodyFont, fontSize: 44, lineHeight: 1.18, fontWeight: 950}}>Sets your hormones and<br />energy for the entire day.</div>
    <div style={{position: 'absolute', top: 1535, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}>Most men skip this and<br />wonder why they feel flat<br />by noon</div>
    <Footer top={1842} />
  </Paper>
);

const ColdExposure: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 240, left: 18, right: 18, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 124, lineHeight: 1.18}}><div>COLD</div><div>EXPOSURE</div></div>
    <Img src={asset('cold.png')} style={{position: 'absolute', top: 620, left: 8, width: 1064, height: 356, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 990, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.17, fontWeight: 950}}>Cold shower or plunge, even<br />30 seconds counts</div>
    <div style={{position: 'absolute', top: 1200, left: 44, right: 44, textAlign: 'center', color: green, fontFamily: bodyFont, fontSize: 43, lineHeight: 1.18, fontWeight: 950}}>Trains your nervous system<br />to stay calm under pressure</div>
    <div style={{position: 'absolute', top: 1435, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.16, fontWeight: 950}}>The men who do this daily<br />handle stress visibly<br />differently than those who<br />don’t</div>
    <Footer top={1844} />
  </Paper>
);

const LearningSkill: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 240, left: 20, right: 20, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 120, lineHeight: 1.2}}><div>LEARNING A</div><div>NEW SKILL</div></div>
    <Img src={asset('skills.png')} style={{position: 'absolute', top: 620, left: 12, width: 1056, height: 352, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1002, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.17, fontWeight: 950}}>Compounds into something<br />visible</div>
    <div style={{position: 'absolute', top: 1224, left: 46, right: 46, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}>Most men consume content<br />passively instead of<br />building anything</div>
    <div style={{position: 'absolute', top: 1536, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.17, fontWeight: 950}}>This is the habit that<br /><span style={{color: green}}>separates presence from<br />just appearance</span></div>
    <Footer top={1844} />
  </Paper>
);

const ConsistentSleep: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 230, left: 20, right: 20, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 126, lineHeight: 1.2}}><div>CONSISTENT</div><div>SLEEP</div></div>
    <div style={{position: 'absolute', top: 558, left: 58, width: 186, textAlign: 'center', color: '#69655f', fontFamily: bodyFont, fontSize: 22, lineHeight: 1.08, fontWeight: 900}}>BEDTIME<br /><span style={{fontSize: 31}}>10:00 PM</span><br />Tonight</div>
    <div style={{position: 'absolute', top: 558, left: 254, width: 190, textAlign: 'center', color: '#69655f', fontFamily: bodyFont, fontSize: 22, lineHeight: 1.08, fontWeight: 900}}>WAKE UP<br /><span style={{fontSize: 31}}>6:00 AM</span><br />Tomorrow</div>
    <Img src={asset('sleep.png')} style={{position: 'absolute', top: 650, left: 46, width: 988, height: 450, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 812, left: 676, width: 290, textAlign: 'center', color: '#317c97', fontFamily: bodyFont, fontSize: 18, lineHeight: 1.05, fontWeight: 950, letterSpacing: 0.5}}>CIRCADIAN<br />RHYTHM</div>
    <div style={{position: 'absolute', top: 1106, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.15, fontWeight: 950}}>Not just enough hours —<br />the same hours</div>
    <div style={{position: 'absolute', top: 1298, left: 46, right: 46, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.17, fontWeight: 950}}>Your body repairs best on a<br />consistent rhythm, not a<br />random one</div>
    <div style={{position: 'absolute', top: 1560, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.16, fontWeight: 950}}>This alone <span style={{color: green}}>changes how<br />sharp your face looks</span> within<br />a week</div>
    <Footer top={1844} />
  </Paper>
);

const Posture: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 228, left: 18, right: 18, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 126, lineHeight: 1.2}}><div>POSTURE</div><div>CHECK-INS</div></div>
    <Img src={asset('posture.png')} style={{position: 'absolute', top: 610, left: 42, width: 996, height: 560, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 958, left: 373, width: 118, height: 15, backgroundColor: red}} />
    <div style={{position: 'absolute', zIndex: 2, top: 939, left: 476, width: 0, height: 0, borderTop: '26px solid transparent', borderBottom: '26px solid transparent', borderLeft: `36px solid ${red}`}} />
    <div style={{position: 'absolute', top: 1190, left: 44, right: 44, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.16, fontWeight: 950}}>At your desk, walking, in<br />conversation, at the gym</div>
    <div style={{position: 'absolute', top: 1394, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.17, fontWeight: 950}}>Most men only think about<br />posture once, then forget</div>
    <div style={{position: 'absolute', top: 1592, left: 38, right: 38, textAlign: 'center', color: green, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.17, fontWeight: 950}}>This is a full-day habit, not<br />a one-time fix</div>
    <Footer top={1844} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 520, left: 34, right: 34, textAlign: 'center', fontFamily: displayFont, fontSize: 98, lineHeight: 1.36}}><div>LOOKS GET YOU</div><div>NOTICED. HABITS GET</div><div>YOU RESPECTED.</div></div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1400, left: 451, width: 178, height: 178, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1600, left: 30, right: 30, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 950}}>DOWNLOAD</div><div style={{fontSize: 68, fontWeight: 950, color: red}}>POTENTIAL AI</div><div style={{fontSize: 40, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1886} />
  </Paper>
);

export const PotentialAIHabitsCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <MorningSunlight key="2" />, <ColdExposure key="3" />, <LearningSkill key="4" />, <ConsistentSleep key="5" />, <Posture key="6" />, <Closing key="7" />];
  return slides[Math.min(frame, slides.length - 1)];
};
