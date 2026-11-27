import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#39865a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post73/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />{children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.08}) => <div style={{position: 'absolute', zIndex: 5, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1165, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1410, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.05}}><div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div></div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Headline top={220} size={101} lineHeight={1.08}>
    <div>HOW YOUR</div><div><span style={{color: red}}>POSTURE</span> IS</div><div>CHANGING YOUR</div><div>FACE</div>
  </Headline>
  <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, top: 730, left: 42, width: 996, height: 1120, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 300, left: 32, width: 475, textAlign: 'center', fontFamily: displayFont, fontSize: 95, lineHeight: 1, color: red}}>BEFORE</div>
  <div style={{position: 'absolute', zIndex: 5, top: 300, right: 32, width: 475, textAlign: 'center', fontFamily: displayFont, fontSize: 95, lineHeight: 1, color: green}}>AFTER</div>
  <div style={{position: 'absolute', zIndex: 4, left: 538, top: 430, width: 4, height: 575, background: '#45423e'}} />
  <Img src={asset('before-after-color.png')} style={{position: 'absolute', zIndex: 3, top: 445, left: 14, width: 1052, height: 700, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1230, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, fontFamily: bodyFont, fontSize: 42, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 74, fontStyle: 'normal', lineHeight: 0.7}}>⟶</span></div>
  <Footer/>
</Paper>;

const ForwardHead: React.FC = () => <Paper><Header/>
  <Headline top={220} size={100} lineHeight={1.1}><div>WHAT IS</div><div style={{color: red}}>FORWARD HEAD</div><div style={{color: red}}>POSTURE?</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 595, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.19, fontWeight: 900}}>For every inch your head moves forward of your spine it adds 10lbs of effective load on your neck</div>
  <div style={{position: 'absolute', zIndex: 5, top: 760, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.19, fontWeight: 900}}>This pulls the jaw downward and backward, elongates the lower face, and compresses the airway.</div>
  <Img src={asset('neck-load-pair-color.png')} style={{position: 'absolute', zIndex: 3, top: 940, left: 8, width: 1064, height: 535, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 6, top: 1510, left: 55, right: 55, textAlign: 'center', fontFamily: displayFont, fontSize: 57, lineHeight: 1.18, fontWeight: 900}}>SIGNALLING <span style={{color: red}}>LOW STATUS</span><br/>TO EVERYONE AROUND</div>
  <Footer/>
</Paper>;

const Problem: React.FC = () => <Paper><Header/>
  <Headline top={220} size={126} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 510, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.23, fontWeight: 950}}>Phones<br/>Desks<br/>Sedentary living</div>
  <div style={{position: 'absolute', zIndex: 5, top: 785, left: 66, right: 66, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.2, fontWeight: 900}}>The average man spends <span style={{color: red}}>10 hours</span> a day with his head forward of his spine</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1038, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.18, fontWeight: 900}}>This chronically activates the stress response, elevates cortisol, compresses cervical vertebrae, and pulls facial soft tissue downward with gravity</div>
  <Img src={asset('problem-triptych-color.png')} style={{position: 'absolute', zIndex: 3, top: 1375, left: 8, width: 1064, height: 365, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const Fix: React.FC = () => <Paper><Header/>
  <Headline top={220} size={126} lineHeight={1.05}><div>THE <span style={{color: red}}>FIX</span></div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 440, left: 48, width: 690, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Wall posture drill daily</span> — head, shoulders and hips against a wall, hold for 2 minutes, resets cervical spine position</div>
  <div style={{position: 'absolute', zIndex: 5, top: 730, left: 48, width: 690, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Strengthen deep neck flexors</span> — chin tucks, dead hangs, face pulls</div>
  <div style={{position: 'absolute', zIndex: 5, top: 985, left: 48, width: 690, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Raise your phone and screen to eye level</span> — removes the primary cause of forward head posture immediately</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1285, left: 48, width: 690, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Strengthen the upper back</span> — rows, face pulls</div>
  <Img src={asset('wall-drill.png')} style={{position: 'absolute', zIndex: 3, top: 405, left: 675, width: 390, height: 350, objectFit: 'contain'}} />
  <Img src={asset('deep-neck-flexors.png')} style={{position: 'absolute', zIndex: 3, top: 700, left: 785, width: 280, height: 245, objectFit: 'contain'}} />
  <Img src={asset('phone-eye-level.png')} style={{position: 'absolute', zIndex: 3, top: 960, left: 700, width: 365, height: 340, objectFit: 'contain'}} />
  <Img src={asset('upper-back-pull.png')} style={{position: 'absolute', zIndex: 3, top: 1285, left: 710, width: 350, height: 325, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 420, left: 50, right: 50, textAlign: 'center', fontFamily: displayFont, fontSize: 92, lineHeight: 1.2, fontWeight: 900}}><div>YOUR POSTURE IS</div><div>YOUR SILENT FIRST</div><div>IMPRESSION</div></div>
  <div style={{position: 'absolute', zIndex: 5, top: 855, left: 55, right: 55, textAlign: 'center', fontFamily: displayFont, fontSize: 88, lineHeight: 1.18, fontWeight: 900}}><div>FIX IT BEFORE</div><div>ANYTHING ELSE</div></div>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIForwardHeadCarousel73: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <BeforeAfter key="2"/>, <ForwardHead key="3"/>, <Problem key="4"/>, <Fix key="5"/>, <Closing key="6"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
