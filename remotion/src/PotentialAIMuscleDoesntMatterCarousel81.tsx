import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post81/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.08)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Swipe: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 18, top: 1705, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: ink, fontFamily: serif, fontSize: 32, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1}}>
    SLIDE TO LEARN
    <svg width="88" height="42" viewBox="0 0 88 42" aria-hidden="true"><path d="M4 21 H74 M57 5 L75 21 L57 37" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const Quote: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 9, top: 1180, left: 36, width: 1008, textAlign: 'center', color: '#fff', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 62, fontWeight: 900, letterSpacing: -0.8, lineHeight: 1.08, WebkitTextStroke: '3px #1d1b19', paintOrder: 'stroke fill', textShadow: '0 4px 10px rgba(0,0,0,0.3)'}}>
    “Muscle doesn’t matter”
  </div>
);

const PortraitSlide: React.FC<{portrait: string; back: string; fit?: 'cover' | 'contain'; position?: string}> = ({portrait, back, fit = 'cover', position = 'center top'}) => (
  <Brand>
    <div style={{position: 'absolute', zIndex: 4, top: 274, left: 86, width: 908, height: 1160, overflow: 'hidden', borderRadius: 30, background: back, border: '2px solid rgba(36,31,26,0.14)', boxShadow: '0 14px 34px rgba(30,27,24,0.13)'}}>
      <Img src={asset(portrait)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: position}} />
    </div>
    <Quote />
    <Swipe />
  </Brand>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 7, top: 1140, left: 424, width: 232, height: 220, borderRadius: 44, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 166, height: 184, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 8, top: 1406, left: 35, width: 1010, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 44, fontWeight: 900, lineHeight: 1.1}}>
      DOWNLOAD<br /><span style={{fontSize: 57, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE
    </div>
  </>
);

const Closing: React.FC = () => (
  <Brand>
    <div style={{position: 'absolute', top: 640, left: 70, width: 940, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 66, lineHeight: 1.16, fontWeight: 900}}>“Muscle doesn’t matter”</div>
    <AppCTA />
  </Brand>
);

export const PotentialAIMuscleDoesntMatterCarousel81: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [
    <PortraitSlide key="1" portrait="beach-athlete.png" back="linear-gradient(145deg,#c8e2e7,#f0e1c8)" fit="contain" position="center center" />,
    <PortraitSlide key="2" portrait="bw-athlete.png" back="linear-gradient(145deg,#c9c9c9,#ececec)" fit="contain" position="center center" />,
    <PortraitSlide key="3" portrait="pink-event.png" back="linear-gradient(145deg,#bc4563,#eee0da)" fit="contain" position="center center" />,
    <PortraitSlide key="4" portrait="home-athlete.png" back="linear-gradient(145deg,#d8ccbc,#f2e7dc)" />,
    <Closing key="5" />,
  ];
  return slides[Math.min(Math.max(frame, 0), slides.length - 1)];
};
