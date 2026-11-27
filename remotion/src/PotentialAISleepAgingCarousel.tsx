import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#258347';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post70/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />{children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.04}) => <div style={{position: 'absolute', zIndex: 5, top, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1285, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1530, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.04}}><div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div></div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Headline top={235} size={104} lineHeight={1.08}><div>HOW POOR</div><div><span style={{color: red}}>SLEEP</span> AGES</div><div>YOU</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 670, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, fontWeight: 900, lineHeight: 1.17}}>(The damage starts within<br/>24hrs)</div>
  <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, top: 890, left: -40, width: 1160, height: 1040, objectFit: 'contain', objectPosition: 'center top'}} /><Footer/>
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header/>
  <div style={{position: 'absolute', zIndex: 5, top: 355, left: 62, right: 62, display: 'flex', justifyContent: 'space-around', fontFamily: displayFont, fontSize: 106, fontWeight: 900}}><span style={{color: red}}>BEFORE</span><span style={{color: green}}>AFTER</span></div>
  <div style={{position: 'absolute', zIndex: 3, top: 520, height: 775, left: '50%', width: 3, backgroundColor: '#36332f'}} />
  <Img src={asset('before-after.png')} style={{position: 'absolute', zIndex: 2, top: 550, left: 18, width: 1044, height: 745, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1360, left: 0, right: 0, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, fontWeight: 900, fontStyle: 'italic', color: '#4d4943'}}>SLIDE TO LEARN <span style={{fontSize: 60, color: ink}}>⟶</span></div><Footer/>
</Paper>;

const SleepDoes: React.FC = () => <Paper><Header/>
  <Headline top={250} size={107} lineHeight={1.08}><div>WHAT DOES</div><div><span style={{color: red}}>SLEEP</span> DO?</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 555, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.2, fontWeight: 900}}>Sleep is the only time your body<br/>runs full cellular repair</div>
  <div style={{position: 'absolute', zIndex: 5, top: 755, left: 68, right: 68, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.19, fontWeight: 900}}>Growth hormone peaks in deep<br/>sleep — driving collagen synthesis,<br/>tissue repair and fat metabolism.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1045, left: 56, right: 56, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.18, fontWeight: 950, letterSpacing: 0.6}}><span style={{color: red}}>ONE</span> BAD NIGHT SHOWS IN YOUR<br/>FACE BEFORE ANYTHING ELSE</div>
  <Img src={asset('tired-coffee.png')} style={{position: 'absolute', zIndex: 2, top: 1190, left: 165, width: 750, height: 625, objectFit: 'contain'}} /><Footer/>
</Paper>;

const ClockBadge: React.FC<{hours: string; redAccent?: boolean}> = ({hours, redAccent}) => <svg viewBox="0 0 230 200" width="230" height="200" aria-hidden="true">
  <path d="M57 28a82 82 0 1 0 100 7" fill="none" stroke={redAccent ? red : ink} strokeWidth="10" strokeLinecap="round"/>
  <path d="M151 19l35 10-19 31" fill="none" stroke={redAccent ? red : ink} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M115 62v46l32 17" fill="none" stroke={redAccent ? red : ink} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
  <text x="115" y="104" textAnchor="middle" fontFamily={displayFont} fontWeight="900" fontSize="46" fill={ink}>{hours}</text><text x="115" y="144" textAnchor="middle" fontFamily={bodyFont} fontWeight="900" fontSize="20" fill={ink}>HOURS</text>
</svg>;

const Problem: React.FC = () => <Paper><Header/>
  <Headline top={220} size={121} lineHeight={1.02}><div>THE</div><div style={{color: red}}>PROBLEM</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 520, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, fontWeight: 900}}>Most men get <span style={{color: red}}>6 hours</span> or less</div>
  <div style={{position: 'absolute', zIndex: 5, top: 655, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.18, fontWeight: 900}}>This chronically suppresses<br/>growth hormone, elevates cortisol,<br/>and breaks down collagen faster<br/>than the body can rebuild it</div>
  <div style={{position: 'absolute', zIndex: 5, top: 930, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.18, fontWeight: 900}}><span style={{color: red}}>The result:</span> hollow eyes, dull<br/>skin, loss of facial definition,<br/>accelerated ageing.</div>
  <div style={{position: 'absolute', zIndex: 3, top: 1325, left: 45, width: 395, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><ClockBadge hours="6" redAccent/></div>
  <Img src={asset('sleep-problem.png')} style={{position: 'absolute', zIndex: 2, top: 1210, left: 410, width: 650, height: 565, objectFit: 'contain'}} /><Footer/>
</Paper>;

const DarkRoom: React.FC = () => <svg viewBox="0 0 300 210" width="300" height="210" aria-hidden="true">
  <defs><linearGradient id="night" x2="0" y2="1"><stop offset="0" stopColor="#06080f"/><stop offset="1" stopColor="#242533"/></linearGradient></defs>
  <rect width="300" height="210" rx="18" fill="url(#night)"/><circle cx="231" cy="48" r="19" fill="#e8dfbe"/><circle cx="239" cy="42" r="19" fill="#070912"/>
  <path d="M28 151h245v18H28zM49 105h129a19 19 0 0 1 19 19v27H49z" fill="#c8c6c4"/><rect x="58" y="91" width="83" height="24" rx="12" fill="#f3f0e9"/><path d="M32 167v27m239-27v27" stroke="#8a8790" strokeWidth="8" strokeLinecap="round"/>
</svg>;
type TipProps = {top: number; art: React.ReactNode; children: React.ReactNode};
const Tip: React.FC<TipProps> = ({top, art, children}) => <>
  <div style={{position: 'absolute', zIndex: 5, top, left: 64, width: 680, height: 250, display: 'flex', alignItems: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.16, fontWeight: 900, letterSpacing: 0.1}}><div style={{width: '100%'}}>{children}</div></div>
  <div style={{position: 'absolute', zIndex: 3, top: top + 20, left: 758, width: 278, height: 210, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{art}</div>
</>;
const Fix: React.FC = () => <Paper><Header/>
  <Headline top={245} size={128} lineHeight={1.05}><div>THE <span style={{color: red}}>FIX</span></div></Headline>
  <Tip top={440} art={<ClockBadge hours="8"/>}><><span style={{color: red}}>Sleep 8 hours minimum</span> — GH release is front loaded in the first sleep cycles</></Tip>
  <Tip top={735} art={<DarkRoom/>}><><span style={{color: red}}>Dark room completely</span> — light exposure suppresses melatonin which directly disrupts GH release</></Tip>
  <Tip top={1030} art={<Img src={asset('steak.png')} style={{width: 285, height: 215, objectFit: 'contain'}}/>}><><span style={{color: red}}>Eat your last meal 2-3 hours before bed</span> — prevent insulin spikes</></Tip>
  <Tip top={1325} art={<Img src={asset('mouth-breathing.png')} style={{width: 265, height: 245, objectFit: 'contain'}}/>}><><span style={{color: red}}>Fix mouth breathing</span> — airway collapse fragments deep sleep</></Tip>
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Headline top={275} size={91} lineHeight={1.22}><div>YOUR FACE REFLECTS</div><div>EVERY NIGHT OF SLEEP</div><div>YOU’VE EVER HAD</div></Headline>
  <Headline top={880} size={100} lineHeight={1.2}><div>START GIVING IT</div><div>BETTER NIGHTS</div></Headline>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAISleepAgingCarousel70: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <BeforeAfter key="2"/>, <SleepDoes key="3"/>, <Problem key="4"/>, <Fix key="5"/>, <Closing key="6"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
