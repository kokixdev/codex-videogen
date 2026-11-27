import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#161616';
const red = '#c82228';
const green = '#258a45';
const paperAsset = (name: string) => staticFile(`potential-ai-post75/${name}`);
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={paperAsset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />
  {children}
</AbsoluteFill>;

const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
  <span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
</div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>@POTENTIALAI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.08}) => <div style={{position: 'absolute', zIndex: 5, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1120, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={paperAsset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
  </div>
  <div style={{position: 'absolute', zIndex: 5, top: 1370, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.05}}>
    <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
    <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
    <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
  </div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Headline top={355} size={105} lineHeight={1.18}><div>HOW TO ACHIEVE</div><div style={{color: red}}>CCW ROTATION</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 640, left: 75, right: 75, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.18, fontWeight: 950}}>(most men have never heard<br/>of it)</div>
  <Img src={paperAsset('cover-monochrome.png')} style={{position: 'absolute', zIndex: 2, top: 805, left: 0, width: 1080, height: 1620, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 430, left: 30, width: 490, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1, color: red}}>BEFORE</div>
  <div style={{position: 'absolute', zIndex: 5, top: 430, right: 30, width: 490, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1, color: green}}>AFTER</div>
  <div style={{position: 'absolute', zIndex: 4, left: 538, top: 445, width: 4, height: 845, background: '#45423e'}} />
  <Img src={paperAsset('profile-pair.png')} style={{position: 'absolute', zIndex: 3, top: 705, left: 18, width: 1044, height: 650, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1510, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, fontFamily: bodyFont, fontSize: 42, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 74, fontStyle: 'normal', lineHeight: 0.7}}>⟶</span></div>
  <Footer/>
</Paper>;

const CcwRotation: React.FC = () => <Paper><Header/>
  <Headline top={250} size={92} lineHeight={1.18}><div>WHAT IS <span style={{color: red}}>CCW</span></div><div style={{color: red}}>ROTATION?</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 690, left: 82, right: 82, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.2, fontWeight: 950}}>
    Ccw rotation is when the <span style={{color: red}}>maxilla</span> and <span style={{color: red}}>mandible</span> (main jaw bones) develop forward and up (ccw) instead of the backwards (cw)
  </div>
  <Img src={paperAsset('profile-pair.png')} style={{position: 'absolute', zIndex: 3, top: 1180, left: 18, width: 1044, height: 620, objectFit: 'contain'}} />
  <svg viewBox="0 0 1080 1920" style={{position: 'absolute', zIndex: 4, inset: 0, width: '100%', height: '100%'}}>
    <path d="M630 1658 C735 1710 840 1688 930 1610" fill="none" stroke={green} strokeWidth="8" strokeLinecap="round" />
    <path d="M916 1615 L931 1608 L932 1630" fill="none" stroke={green} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M968 1708 C1014 1685 1032 1638 1038 1598" fill="none" stroke={green} strokeWidth="8" strokeLinecap="round" />
    <path d="M1025 1611 L1038 1595 L1045 1617" fill="none" stroke={green} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <Footer/>
</Paper>;

const Problem: React.FC = () => <Paper><Header/>
  <Headline top={230} size={126} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 600, left: 66, right: 66, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.25, fontWeight: 950}}>
    Mouth breathing<br/>Soft food<br/>Tongue on the floor of the mouth
  </div>
  <div style={{position: 'absolute', zIndex: 5, top: 970, left: 75, right: 75, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.22, fontWeight: 950}}>
    These send daily signals to your bones to grow <span style={{color: red}}>downward</span>
  </div>
  <Img src={paperAsset('glasses-man.png')} style={{position: 'absolute', zIndex: 3, top: 1295, left: 8, width: 330, height: 390, objectFit: 'contain'}} />
  <Img src={paperAsset('bao-buns.png')} style={{position: 'absolute', zIndex: 3, top: 1340, left: 340, width: 400, height: 300, objectFit: 'contain'}} />
  <Img src={paperAsset('tongue-profile.png')} style={{position: 'absolute', zIndex: 3, top: 1305, right: 0, width: 370, height: 360, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const Fix: React.FC = () => <Paper><Header/>
  <Headline top={230} size={126} lineHeight={1.05}><div>THE <span style={{color: red}}>FIX</span></div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 430, left: 48, width: 700, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 950}}><span style={{color: green}}>Tongue on roof of mouth</span><br/>— all day every day</div>
  <Img src={paperAsset('tongue-profile.png')} style={{position: 'absolute', zIndex: 3, top: 390, right: 16, width: 310, height: 190, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 670, left: 48, width: 700, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 950}}><span style={{color: green}}>Nasal breathing only</span> — activates the full CCW chain</div>
  <Img src={paperAsset('nasal-airway.png')} style={{position: 'absolute', zIndex: 3, top: 645, right: 8, width: 320, height: 200, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 900, left: 48, width: 700, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.16, fontWeight: 950}}><span style={{color: green}}>Chew hard foods (in forward motion)</span> — mastic gum, tough meat, raw vegetables</div>
  <Img src={paperAsset('chewing-meat.png')} style={{position: 'absolute', zIndex: 3, top: 910, right: 4, width: 300, height: 190, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1160, left: 48, width: 700, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 950}}><span style={{color: green}}>Sleep on your back</span> — stops gravitational drag overnight</div>
  <Img src={paperAsset('sleeping-back.png')} style={{position: 'absolute', zIndex: 3, top: 1165, right: 4, width: 320, height: 170, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1405, left: 48, width: 700, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.16, fontWeight: 950}}><span style={{color: green}}>Fix forward head posture</span> — head forward locks in downward growth</div>
  <Img src={paperAsset('forward-head.png')} style={{position: 'absolute', zIndex: 3, top: 1380, right: 6, width: 300, height: 280, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 420, left: 48, right: 48, textAlign: 'center', fontFamily: displayFont, fontSize: 89, lineHeight: 1.24, fontWeight: 900}}>
    <div>YOUR FACE REFLECTS</div><div>THE SIGNALS YOU</div><div>SEND IT</div>
  </div>
  <div style={{position: 'absolute', zIndex: 5, top: 890, left: 50, right: 50, textAlign: 'center', fontFamily: displayFont, fontSize: 90, lineHeight: 1.16, fontWeight: 900}}>SEND BETTER SIGNALS</div>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAICCWRotationCarousel75: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <BeforeAfter key="2"/>, <CcwRotation key="3"/>, <Problem key="4"/>, <Fix key="5"/>, <Closing key="6"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
