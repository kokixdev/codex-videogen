import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#39865a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post72/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />
  {children}
</AbsoluteFill>;

const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => <div style={{position: 'absolute', zIndex: 5, top, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1075, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1320, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.05}}><div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div></div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Headline top={228} size={112} lineHeight={1.1}><div>HOW TO ACHIEVE</div><div style={{color: red}}>FORWARD</div><div style={{color: red}}>GROWTH</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 625, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.14, fontWeight: 900}}>(The difference between average and attractive)</div>
  <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, top: 745, left: 20, width: 1040, height: 1100, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 300, left: 32, width: 475, textAlign: 'center', fontFamily: displayFont, fontSize: 95, lineHeight: 1, color: red}}>BEFORE</div>
  <div style={{position: 'absolute', zIndex: 5, top: 300, right: 32, width: 475, textAlign: 'center', fontFamily: displayFont, fontSize: 95, lineHeight: 1, color: green}}>AFTER</div>
  <div style={{position: 'absolute', zIndex: 4, left: 538, top: 430, width: 4, height: 700, background: '#45423e'}} />
  <Img src={asset('before-after.png')} style={{position: 'absolute', zIndex: 3, top: 445, left: 25, width: 1030, height: 900, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1458, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, fontFamily: bodyFont, fontSize: 42, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 74, fontStyle: 'normal', lineHeight: 0.7}}>⟶</span></div>
  <Footer/>
</Paper>;

const ForwardGrowth: React.FC = () => <Paper><Header/>
  <Headline top={226} size={111} lineHeight={1.08}><div>WHAT IS</div><div style={{color: red}}>FORWARD</div><div style={{color: red}}>GROWTH?</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 610, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.18, fontWeight: 900}}>Forward growth is when the maxilla and mandible develop <span style={{color: red}}>outward and upward</span> rather than downward and back.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 842, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.18, fontWeight: 900}}>It creates hunter eyes, stronger cheekbones, a defined jaw, and a shorter more compact face.</div>
  <Img src={asset('skull-pair-bw.png')} style={{position: 'absolute', zIndex: 3, top: 1070, left: 10, width: 1060, height: 655, objectFit: 'contain'}} />
  <svg style={{position: 'absolute', zIndex: 6, top: 1345, left: 465, width: 150, height: 75, overflow: 'visible'}} viewBox="0 0 150 75"><path d="M8 38 H128" stroke={red} strokeWidth="13" fill="none"/><path d="M112 12 L140 38 L112 64" stroke={red} strokeWidth="13" fill="none" strokeLinecap="square" strokeLinejoin="miter"/></svg>
  <Footer/>
</Paper>;

const Problem: React.FC = () => <Paper><Header/>
  <Headline top={225} size={123} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 505, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.2, fontWeight: 950}}>Mouth breathing<br/>Soft food<br/>Tongue on the floor of the mouth</div>
  <div style={{position: 'absolute', zIndex: 5, top: 765, left: 64, right: 64, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.18, fontWeight: 900}}>These three habits redirect facial development <span style={{color: red}}>downward</span> from childhood onward.</div>
  <Img src={asset('mouth-breathing.png')} style={{position: 'absolute', zIndex: 3, top: 1040, left: 8, width: 325, height: 690, objectFit: 'contain', filter: 'grayscale(1)'}} />
  <Img src={asset('soft-bread-bw.png')} style={{position: 'absolute', zIndex: 3, top: 1208, left: 318, width: 420, height: 430, objectFit: 'contain'}} />
  <Img src={asset('mouth-cutaway-bw.png')} style={{position: 'absolute', zIndex: 3, top: 1030, left: 715, width: 370, height: 705, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const TipRow: React.FC<{top: number; icon: string; children: React.ReactNode; iconStyle?: React.CSSProperties}> = ({top, icon, children, iconStyle}) => <>
  <div style={{position: 'absolute', zIndex: 5, top, left: 54, width: 735, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.17, fontWeight: 900}}>{children}</div>
  <Img src={asset(icon)} style={{position: 'absolute', zIndex: 4, top: top - 5, left: 817, width: 220, height: 215, objectFit: 'contain', ...iconStyle}} />
</>;

const Fix: React.FC = () => <Paper><Header/>
  <Headline top={214} size={130} lineHeight={1.05}><div>THE <span style={{color: red}}>FIX</span></div></Headline>
  <TipRow top={432} icon="mouth-cutaway-bw.png"><span style={{color: red}}>Mewing</span> — constant upward pressure on the palate all day every day</TipRow>
  <TipRow top={744} icon="jaw-muscle-bw.png" iconStyle={{left: 798, width: 246, height: 225}}><span style={{color: red}}>Chew hard foods</span> — mastic gum, tough meat, raw vegetables, real mechanical force required</TipRow>
  <TipRow top={1056} icon="sleep-on-back-bw.png" iconStyle={{left: 790, top: 1068, width: 278, height: 230}}><span style={{color: red}}>Sleep on your back</span> — removes gravitational drag on facial soft tissue overnight</TipRow>
  <TipRow top={1368} icon="forward-head-posture-bw.png" iconStyle={{left: 790, top: 1355, width: 278, height: 250}}><span style={{color: red}}>Fix forward head posture</span> — head forward position locks in downward growth permanently</TipRow>
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 375, left: 35, right: 35, textAlign: 'center', fontFamily: displayFont, fontSize: 91, lineHeight: 1.2, fontWeight: 900}}><div>YOUR FACE GROWS IN</div><div>THE DIRECTION YOU</div><div>TRAIN IT.</div></div>
  <div style={{position: 'absolute', zIndex: 5, top: 790, left: 50, right: 50, textAlign: 'center', fontFamily: displayFont, fontSize: 88, lineHeight: 1.17, fontWeight: 900, fontStyle: 'italic'}}><div>YOU CAN STILL CHANGE</div><div>THE DIRECTION.</div></div>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIForwardGrowthCarousel72: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <BeforeAfter key="2"/>, <ForwardGrowth key="3"/>, <Problem key="4"/>, <Fix key="5"/>, <Closing key="6"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
