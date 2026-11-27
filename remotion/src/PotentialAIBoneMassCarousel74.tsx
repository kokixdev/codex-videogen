import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#39865a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post74/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />{children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.08}) => <div style={{position: 'absolute', zIndex: 5, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1265, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1505, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.05}}><div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div></div>
</>;

const SteroidFormula: React.FC = () => <svg viewBox="0 0 260 210" style={{width: '100%', height: '100%'}} fill="none" stroke="#202020" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
  <path d="M26 70 62 48 100 68 100 112 62 134 26 112Z"/><path d="M100 68 138 46 176 68 176 112 138 134 100 112Z"/><path d="M176 68 210 50 238 68 238 108 210 126 176 112"/><path d="M62 48V18M26 112 5 126M138 134 138 170M210 50 228 24"/>
  <text x="35" y="18" fill="#202020" stroke="none" fontSize="24" fontFamily="Arial">HO</text><text x="219" y="25" fill="#202020" stroke="none" fontSize="23" fontFamily="Arial">OH</text><text x="130" y="200" fill="#202020" stroke="none" fontSize="24" fontFamily="Arial">O</text>
</svg>;

const DiagnosisCard: React.FC = () => <div style={{width: '100%', height: '100%', transform: 'rotate(4deg)', background: '#fffdf9', border: '2px solid #d5cfc2', boxShadow: '0 8px 18px rgba(45,39,31,.12)', padding: 16, boxSizing: 'border-box', fontFamily: bodyFont, color: '#292722'}}>
  <div style={{height: 14, width: 84, background: '#d2ae53', borderRadius: 8, margin: '-24px auto 18px'}} />
  <div style={{fontSize: 19, fontWeight: 900, letterSpacing: 1.2, borderBottom: '2px solid #bdb6a8', paddingBottom: 10}}>DIAGNOSIS</div>
  <div style={{fontSize: 23, fontWeight: 1000, marginTop: 18, lineHeight: 1.05}}>LOW<br/>TESTOSTERONE</div>
  <div style={{height: 2, background: '#c8c0b2', marginTop: 18}}/><div style={{height: 2, width: '70%', background: '#c8c0b2', marginTop: 11}}/>
</div>;

const VitaminCapsule: React.FC = () => <svg viewBox="0 0 300 150" style={{width: '100%', height: '100%'}}>
  <defs><linearGradient id="d3cap" x1="0" x2="1"><stop offset="0" stopColor="#2767cf"/><stop offset="0.5" stopColor="#2767cf"/><stop offset="0.5" stopColor="#fffdf8"/><stop offset="1" stopColor="#d9e4f0"/></linearGradient></defs>
  <g transform="rotate(-20 150 75)"><rect x="27" y="34" width="246" height="82" rx="41" fill="url(#d3cap)" stroke="#aaa69e" strokeWidth="3"/><path d="M150 35V115" stroke="#8794a6" strokeWidth="2"/><text x="57" y="84" fill="white" fontSize="21" fontWeight="800" fontFamily="Arial">VITAMIN D3</text></g>
</svg>;

const CalciumFoods: React.FC = () => <>
  <Img src={asset('sardines-can-cutout.png')} style={{position: 'absolute', zIndex: 4, top: 4, left: 4, width: 155, height: 150, objectFit: 'contain'}} />
  <Img src={asset('milk-glass-cutout.png')} style={{position: 'absolute', zIndex: 4, top: 120, right: 0, width: 112, height: 190, objectFit: 'contain'}} />
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Headline top={220} size={114} lineHeight={1.13}><div>HOW TO</div><div>INCREASE <span style={{color: red}}>BONE</span></div><div style={{color: red}}>MASS</div></Headline>
  <Img src={asset('cover-color.png')} style={{position: 'absolute', zIndex: 2, top: 690, left: 15, width: 1050, height: 1160, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 300, left: 32, width: 475, textAlign: 'center', fontFamily: displayFont, fontSize: 95, lineHeight: 1, color: red}}>BEFORE</div>
  <div style={{position: 'absolute', zIndex: 5, top: 300, right: 32, width: 475, textAlign: 'center', fontFamily: displayFont, fontSize: 95, lineHeight: 1, color: green}}>AFTER</div>
  <div style={{position: 'absolute', zIndex: 4, left: 538, top: 430, width: 4, height: 700, background: '#45423e'}} />
  <Img src={asset('before-after-color.png')} style={{position: 'absolute', zIndex: 3, top: 445, left: 20, width: 1040, height: 720, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1260, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, fontFamily: bodyFont, fontSize: 42, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 74, fontStyle: 'normal', lineHeight: 0.7}}>⟶</span></div>
  <Footer/>
</Paper>;

const BoneMass: React.FC = () => <Paper><Header/>
  <Headline top={220} size={122} lineHeight={1.15}><div>WHAT IS</div><div style={{color: red}}>BONE MASS</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 560, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}>Bone is living tissue that constantly breaks down and rebuilds.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 760, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}><span style={{color: red}}>Osteoblasts</span> build bone. Osteoclasts break it down. The balance between them determines your bone density, facial structure, and frame.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1050, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.2, fontWeight: 950}}>AFTER 25 BREAKDOWN<br/>STARTS OUTPACING GROWTH</div>
  <Img src={asset('skull-pair-color.png')} style={{position: 'absolute', zIndex: 3, top: 1225, left: 16, width: 1048, height: 560, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const Problem: React.FC = () => <Paper><Header/>
  <Headline top={220} size={126} lineHeight={1.08}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 590, left: 215, width: 650, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.22, fontWeight: 950}}>Low testosterone<br/>Chronic cortisol<br/>Vitamin D deficiency<br/>No impact loading</div>
  <div style={{position: 'absolute', zIndex: 4, top: 600, left: 30, width: 175, height: 190}}><SteroidFormula/></div>
  <div style={{position: 'absolute', zIndex: 4, top: 600, right: 25, width: 220, height: 190}}><DiagnosisCard/></div>
  <div style={{position: 'absolute', zIndex: 5, top: 845, left: 62, right: 62, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}>These <span style={{color: red}}>four signals</span> tell your body bone maintenance is not a priority</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1060, left: 64, right: 64, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}>The result: lower density, softer facial structure, narrower frame over time.</div>
  <Img src={asset('runner-color.png')} style={{position: 'absolute', zIndex: 3, top: 1240, left: 10, width: 295, height: 360, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 4, top: 1320, right: 8, width: 240, height: 150}}><VitaminCapsule/></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1575, left: 115, right: 115, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.16, fontWeight: 1000}}>YOUR BODY RESPONDS TO<br/>THE SIGNALS YOU GIVE IT.</div>
  <Footer/>
</Paper>;

const Fix: React.FC = () => <Paper><Header/>
  <Headline top={220} size={126} lineHeight={1.05}><div>THE <span style={{color: red}}>FIX</span></div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 440, left: 48, width: 725, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Heavy compound lifting</span> — squats, deadlifts, overhead press directly stimulate osteoblast activity</div>
  <div style={{position: 'absolute', zIndex: 5, top: 740, left: 48, width: 725, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Vitamin D3 and K2</span> — D3 drives calcium absorption, K2 directs it into bone not arteries</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1030, left: 48, width: 725, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Optimise testosterone</span> — low T directly reduces osteoblast signalling, sleep and training move this needle</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1340, left: 48, width: 725, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}><span style={{color: red}}>Increase dietary calcium</span> — dairy, sardines, leafy greens</div>
  <Img src={asset('deadlift-color.png')} style={{position: 'absolute', zIndex: 3, top: 405, left: 790, width: 265, height: 300, objectFit: 'contain'}} />
  <Img src={asset('d3k2-bottle-cutout.png')} style={{position: 'absolute', zIndex: 3, top: 720, right: 38, width: 150, height: 270, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 4, top: 1045, right: 15, width: 240, height: 220}}><SteroidFormula/><div style={{position: 'absolute', top: 20, right: 0, color: red, fontSize: 90, fontWeight: 900, lineHeight: 1}}>↑</div></div>
  <div style={{position: 'absolute', zIndex: 4, top: 1325, right: 8, width: 240, height: 300}}><CalciumFoods/></div>
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 500, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 90, lineHeight: 1.22, fontWeight: 900}}><div>YOUR BONES ARE THE</div><div>FOUNDATION OF YOUR</div><div>LOOKS</div></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1090, left: 45, right: 45, textAlign: 'center', fontFamily: displayFont, fontSize: 92, lineHeight: 1.16, fontWeight: 900}}>BUILD THEM STRONG</div>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIBoneMassCarousel74: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <BeforeAfter key="2"/>, <BoneMass key="3"/>, <Problem key="4"/>, <Fix key="5"/>, <Closing key="6"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
