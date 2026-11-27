import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#228545';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post61/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => <div style={{position: 'absolute', zIndex: 4, top, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1110, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
  </div>
  <div style={{position: 'absolute', zIndex: 5, top: 1372, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
    <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
    <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
    <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
  </div>
</>;

const Cover: React.FC = () => <Paper><Header />
  <Headline top={270} size={105} lineHeight={1.08}><div>HOW <span style={{color: red}}>CAFFEINE</span></div><div>CHANGES YOUR</div><div>FACE</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 615, left: 0, right: 0, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, fontWeight: 800}}>(most men use it wrong)</div>
  <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: 30, top: 705, width: 1020, height: 1080, objectFit: 'contain', objectPosition: 'center bottom'}} />
  <Footer />
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header />
  <div style={{position: 'absolute', zIndex: 4, top: 365, left: 65, right: 65, display: 'flex', justifyContent: 'space-around', fontFamily: displayFont, fontSize: 105, fontWeight: 900}}>
    <span style={{color: red}}>BEFORE</span><span style={{color: green}}>AFTER</span>
  </div>
  <div style={{position: 'absolute', zIndex: 3, top: 490, height: 570, left: '50%', width: 3, backgroundColor: '#36332f'}} />
  <Img src={asset('before-after.png')} style={{position: 'absolute', zIndex: 2, top: 465, left: 15, width: 1050, height: 760, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1290, left: 0, right: 0, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, fontWeight: 900, fontStyle: 'italic', color: '#4d4943'}}>SLIDE TO LEARN <span style={{fontSize: 60, color: ink}}>⟶</span></div>
  <Footer />
</Paper>;

const Explainer: React.FC = () => <Paper><Header />
  <Headline top={230} size={95} lineHeight={1.1}><div>WHAT DOES</div><div><span style={{color: red}}>CAFFEINE</span> DO?</div></Headline>
  <Img src={asset('medical-strip.png')} style={{position: 'absolute', zIndex: 2, top: 495, left: 35, width: 1010, height: 440, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 4, top: 965, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontWeight: 800, fontSize: 46, lineHeight: 1.2}}>
    Caffeine blocks <b style={{color: red}}>adenosine</b>, the chemical that makes you feel tired. It also <b style={{color: red}}>constricts blood vessels</b> — which is why your eyes look brighter and less puffy right after your first cup.
  </div>
  <Footer />
</Paper>;

const Correct: React.FC = () => <Paper><Header />
  <Headline top={245} size={110} lineHeight={1.08}><div>IF USED</div><div style={{color: red}}>CORRECTLY</div></Headline>
  <Img src={asset('correct-bw.png')} style={{position: 'absolute', zIndex: 2, top: 490, left: 30, width: 1020, height: 390, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 4, top: 910, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontWeight: 850, fontSize: 47, lineHeight: 1.2}}>
    <div><b style={{color: green}}>Reduces</b> under-eye puffiness temporarily</div>
    <div style={{marginTop: 46}}><b style={{color: green}}>Suppresses</b> appetite — helps you stay lean</div>
    <div style={{marginTop: 46}}><b style={{color: green}}>Sharpens</b> alertness, makes your eyes look more awake</div>
  </div>
  <Footer />
</Paper>;

const Incorrect: React.FC = () => <Paper><Header />
  <Headline top={245} size={110} lineHeight={1.08}><div>IF USED</div><div style={{color: red}}>INCORRECTLY</div></Headline>
  <Img src={asset('incorrect-triptych.png')} style={{position: 'absolute', zIndex: 2, top: 495, left: 25, width: 1030, height: 365, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 4, top: 900, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontWeight: 850, fontSize: 46, lineHeight: 1.18}}>
    <div>Raises <b style={{color: red}}>cortisol</b> if taken first thing on waking</div>
    <div style={{marginTop: 42}}><b style={{color: red}}>Dehydrates</b> skin — the diuretic effect pulls water out</div>
    <div style={{marginTop: 42}}>Late-day caffeine wrecks <b style={{color: red}}>REM sleep</b>, which shows up as dark circles the next day</div>
  </div>
  <Footer />
</Paper>;

const ClockIcon: React.FC = () => <svg width="180" height="180" viewBox="0 0 180 180" style={{display: 'block'}}>
  <circle cx="90" cy="90" r="78" fill="#faf8f3" stroke="#77736c" strokeWidth="8" />
  <circle cx="90" cy="90" r="4" fill={ink} />
  <path d="M90 90V54M90 90l42-26" stroke={ink} strokeWidth="8" strokeLinecap="round" />
  <path d="M90 20v9M90 151v9M20 90h9M151 90h9" stroke="#77736c" strokeWidth="5" />
  <text x="90" y="40" textAnchor="middle" fontFamily="Arial" fontSize="17" fontWeight="700" fill={ink}>12</text>
  <text x="133" y="96" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="700" fill={ink}>3</text>
  <text x="90" y="143" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="700" fill={ink}>6</text>
  <text x="47" y="96" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="700" fill={ink}>9</text>
</svg>;
const SunsetIcon: React.FC = () => <svg width="180" height="180" viewBox="0 0 180 180" style={{display: 'block'}}>
  <defs><clipPath id="sunsetClip61"><circle cx="90" cy="90" r="78" /></clipPath><linearGradient id="sunsetGrad61" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f6c56b"/><stop offset="1" stopColor="#ed7155"/></linearGradient></defs>
  <g clipPath="url(#sunsetClip61)"><rect width="180" height="180" fill="url(#sunsetGrad61)"/><circle cx="90" cy="77" r="34" fill="#fff1ca"/><path d="M0 108 Q45 87 90 108 T180 108 V180 H0Z" fill="#6f6978"/><path d="M0 123H180M10 141H170M34 159H146" stroke="#f8dbaf" strokeWidth="5" /></g><circle cx="90" cy="90" r="78" fill="none" stroke="#fffdf8" strokeWidth="6"/>
</svg>;
const FixRow: React.FC<{top: number; children: React.ReactNode; art: React.ReactNode}> = ({top, children, art}) => <div style={{position: 'absolute', zIndex: 3, top, left: 66, right: 62, minHeight: 250, display: 'flex', alignItems: 'center', gap: 20}}>
  <div style={{width: 640, fontFamily: bodyFont, fontSize: 45, lineHeight: 1.16, fontWeight: 900}}>{children}</div><div style={{width: 235, height: 210, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{art}</div>
</div>;
const Fix: React.FC = () => <Paper><Header />
  <Headline top={240} size={116}>THE <span style={{color: red}}>FIX</span></Headline>
  <FixRow top={430} art={<ClockIcon />}>Wait <b style={{color: red}}>90 mins</b> after waking before your first cup</FixRow>
  <FixRow top={750} art={<SunsetIcon />}>Cap it by early <b style={{color: red}}>afternoon</b></FixRow>
  <FixRow top={1030} art={<Img src={asset('fix-water.png')} style={{width: 235, height: 220, objectFit: 'contain'}} />}>Match every cup with a glass of <b style={{color: red}}>water</b></FixRow>
  <FixRow top={1380} art={<Img src={asset('fix-coffee.png')} style={{width: 245, height: 220, objectFit: 'contain'}} />}><b style={{color: red}}>Iced</b> over hot — less teeth staining, less inflammation</FixRow>
  <Footer />
</Paper>;

const Closing: React.FC = () => <Paper><Header />
  <Headline top={430} size={100} lineHeight={1.16}><div>CAFFEINE ISN’T</div><div>THE ENEMY.</div><div>TIMING IS.</div></Headline>
  <AppCTA /><Footer />
</Paper>;

export const PotentialAICaffeineFaceCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Explainer key="3" />, <Correct key="4" />, <Incorrect key="5" />, <Fix key="6" />, <Closing key="7" />];
  return slides[Math.min(frame, slides.length - 1)];
};
