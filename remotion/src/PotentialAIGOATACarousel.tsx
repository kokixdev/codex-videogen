import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post12/${name}`);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, zIndex: 8, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255, 253, 248, 0.16)'}} />
    {children}
  </AbsoluteFill>
);

const AppStoreCTA: React.FC<{top?: number; iconTop?: number; compact?: boolean}> = ({top = 1390, iconTop = 1210, compact = false}) => (
  <>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: iconTop, left: 454, width: 172, height: 172, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.16, letterSpacing: 0.5}}>
      <div style={{fontSize: compact ? 34 : 40, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: compact ? 58 : 72, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: compact ? 34 : 40, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
  </>
);

const CoverSlide: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 225, left: 35, right: 35, textAlign: 'center', fontFamily: displayFont, fontSize: 132, lineHeight: 1.24, letterSpacing: 0.9}}>
      <div>HOW TO</div>
      <div>ACTUALLY</div>
      <div>ACHIEVE <span style={{color: red}}>GOATA</span></div>
    </div>
    <div style={{position: 'absolute', zIndex: 2, top: 770, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.25, fontWeight: 900}}>
      (The movement your body was<br />built for)
    </div>
    <Img src={asset('cover.png')} style={{position: 'absolute', zIndex: 1, left: 40, top: 880, width: 1000, height: 1040, objectFit: 'contain', objectPosition: 'center top', maskImage: 'linear-gradient(to bottom, black 0%, black 93%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 93%, transparent 100%)'}} />
    <div style={{position: 'absolute', zIndex: 3, left: 88, top: 1430, color: '#e2ded5', fontFamily: bodyFont, fontSize: 21, fontWeight: 800, letterSpacing: 2}}>POTENTIAL AI</div>
  </Paper>
);

const GuideLines: React.FC<{left: number; color: string}> = ({left, color}) => (
  <div style={{position: 'absolute', zIndex: 3, left, top: 560, width: 500, height: 1000, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 111, top: 180, width: 4, height: 615, background: color}} />
    <div style={{position: 'absolute', left: 382, top: 180, width: 4, height: 615, background: color}} />
    <div style={{position: 'absolute', left: 246, top: 260, width: 4, height: 600, background: color}} />
    <div style={{position: 'absolute', left: 50, top: 285, width: 400, height: 5, background: color}} />
    <div style={{position: 'absolute', left: 155, top: 690, width: 5, height: 245, background: color}} />
    <div style={{position: 'absolute', left: 333, top: 690, width: 5, height: 245, background: color}} />
    <div style={{position: 'absolute', left: 102, top: 917, width: 112, height: 5, background: color, transform: 'rotate(-18deg)'}} />
    <div style={{position: 'absolute', left: 289, top: 917, width: 112, height: 5, background: color, transform: 'rotate(18deg)'}} />
  </div>
);

const BeforeAfterSlide: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 320, left: 18, width: 505, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 320, right: 18, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 2, top: 470, left: 539, height: 1005, width: 3, backgroundColor: ink}} />
    <Img src={asset('posture.png')} style={{position: 'absolute', left: 20, top: 560, width: 520, height: 920, objectFit: 'cover', objectPosition: 'center top'}} />
    <Img src={asset('posture.png')} style={{position: 'absolute', left: 540, top: 560, width: 520, height: 920, objectFit: 'cover', objectPosition: 'center top'}} />
    <GuideLines left={20} color="#e3453e" />
    <GuideLines left={540} color="#287f45" />
    <div style={{position: 'absolute', top: 1505, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, fontWeight: 900, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 52, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <Footer top={1715} />
  </Paper>
);

const InfoLines: React.FC = () => (
  <div style={{position: 'absolute', top: 1028, left: 42, right: 42, textAlign: 'center', fontFamily: bodyFont, fontSize: 31, lineHeight: 1.25, fontWeight: 900}}>
    <div>Greatest Of All Time Actions" —</div>
    <div>movement built from studying</div>
    <div><span style={{color: red}}>durable movers:</span> babies, elite</div>
    <div>athletes, indigenous populations.</div>
    <div>It's built around staying in your</div>
    <div><span style={{color: red}}>&quot;columns&quot;</span> (ankle, knee, hip,</div>
    <div>shoulder aligned on each side) and</div>
    <div>letting your <span style={{color: green}}>hips drive</span></div>
    <div><span style={{color: green}}>movement</span> instead of your</div>
    <div><span style={{color: red}}>lower back compensating</span> for it.</div>
  </div>
);

const GOATASlide: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 255, left: 32, right: 32, textAlign: 'center', fontFamily: displayFont, fontSize: 86, lineHeight: 1.14, letterSpacing: 0.6}}>
      <div>WHAT ACTUALLY</div>
      <div>IS <span style={{color: red}}>GOATA</span>?</div>
    </div>
    <Img src={asset('baby.png')} style={{position: 'absolute', left: -5, top: 635, width: 360, height: 330, objectFit: 'contain'}} />
    <Img src={asset('sprinter.png')} style={{position: 'absolute', left: 310, top: 655, width: 480, height: 350, objectFit: 'contain'}} />
    <Img src={asset('cultural.png')} style={{position: 'absolute', right: 42, top: 535, width: 240, height: 500, objectFit: 'contain'}} />
    <svg width="240" height="500" viewBox="0 0 240 500" style={{position: 'absolute', right: 42, top: 535, zIndex: 2, pointerEvents: 'none'}}>
      <defs>
        <marker id="goataOrangeArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#ed7a2f" /></marker>
        <marker id="goataGreenArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#45ae31" /></marker>
      </defs>
      <line x1="88" y1="215" x2="88" y2="438" stroke="#ed7a2f" strokeWidth="5" markerEnd="url(#goataOrangeArrow)" />
      <line x1="151" y1="215" x2="151" y2="438" stroke="#ed7a2f" strokeWidth="5" markerEnd="url(#goataOrangeArrow)" />
      <line x1="117" y1="458" x2="77" y2="458" stroke="#45ae31" strokeWidth="5" markerEnd="url(#goataGreenArrow)" />
      <line x1="122" y1="458" x2="163" y2="458" stroke="#45ae31" strokeWidth="5" markerEnd="url(#goataGreenArrow)" />
    </svg>
    <InfoLines />
    <div style={{position: 'absolute', top: 1510, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 32, fontWeight: 900, fontStyle: 'italic'}}>
      SLIDE TO SEE HOW TO FIX IT <span style={{display: 'inline-block', marginLeft: 12, fontSize: 50, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1715} />
  </Paper>
);

const RowTitle: React.FC<{number: string; children: React.ReactNode}> = ({number, children}) => (
  <div style={{fontFamily: bodyFont, fontSize: 34, lineHeight: 1.12, fontWeight: 900}}><span>{number} / </span><span style={{color: red}}>{children}</span></div>
);
const RowBody: React.FC<{children: React.ReactNode; top: number}> = ({children, top}) => (
  <div style={{position: 'absolute', top, left: 65, width: 610, fontFamily: bodyFont, fontSize: 29, lineHeight: 1.27, fontWeight: 700}}>{children}</div>
);

const FixSlide: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 94, lineHeight: 1.1}}>
      HOW TO <span style={{color: red}}>FIX</span> IT
    </div>
    <div style={{position: 'absolute', top: 420, left: 0, right: 0, height: 8, background: ink}} />

    <div style={{position: 'absolute', top: 475, left: 65, width: 610}}><RowTitle number="01">1-2 fist width stance</RowTitle></div>
    <RowBody top={535}>Narrow stances force<br />compensation at the ankle and<br />knee. Wide forces bowing and atp</RowBody>
    <div style={{position: 'absolute', top: 450, right: 45, width: 335, height: 300}}>
      <Img src={asset('stance.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
      <svg width="335" height="300" viewBox="0 0 335 300" style={{position: 'absolute', inset: 0}}>
        <path d="M130 44 L135 245 M206 44 L201 245" stroke="#ebc834" strokeWidth="5" />
        <path d="M92 196 L151 203 M181 203 L243 195 M135 197 L136 270 M201 196 L200 270" stroke="#3ba77d" strokeWidth="5" fill="none" />
      </svg>
    </div>

    <div style={{position: 'absolute', top: 735, left: 65, width: 610}}><RowTitle number="02">Resting in deep squat daily</RowTitle></div>
    <RowBody top={790}>The default resting position in<br />mobility training</RowBody>
    <Img src={asset('squat.png')} style={{position: 'absolute', top: 750, right: 68, width: 270, height: 245, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1015, left: 65, width: 610}}><RowTitle number="03">Single leg balance work</RowTitle></div>
    <RowBody top={1070}>Strengthens necessary muscles</RowBody>
    <Img src={asset('balance.png')} style={{position: 'absolute', top: 985, right: 55, width: 295, height: 275, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1310, left: 65, width: 610}}><RowTitle number="04">Barefoot walking</RowTitle></div>
    <RowBody top={1365}>Helps with natural arch,<br />stabilising muscles, ankle<br />collapsing and heel striking</RowBody>
    <Img src={asset('barefoot.png')} style={{position: 'absolute', top: 1320, right: 70, width: 285, height: 260, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 1625, left: 240, width: 600, height: 90, display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#444', color: '#fff', fontFamily: bodyFont, fontSize: 34, lineHeight: 1.12, fontWeight: 900, textAlign: 'center', textDecoration: 'underline'}}>
      SAVE THIS AND START<br />TODAY
    </div>
    <Footer top={1760} />
  </Paper>
);

const ClosingSlide: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 270, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 102, lineHeight: 1.28, letterSpacing: 0.7}}>
      <div>YOUR BODY KNOWS</div>
      <div>HOW TO MOVE</div>
      <div>EFFICIENTLY.</div>
      <div>YOU’VE JUST</div>
      <div>TRAINED IT NOT TOO</div>
    </div>
    <div style={{position: 'absolute', top: 1050, left: 75, right: 75, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.35, fontWeight: 900}}>
      (SEND THIS TO SOMEONE WITH<br />WOATA)
    </div>
    <AppStoreCTA top={1430} iconTop={1235} compact />
    <Footer top={1785} />
  </Paper>
);

export const PotentialAIGOATACarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<CoverSlide key="1" />, <BeforeAfterSlide key="2" />, <GOATASlide key="3" />, <FixSlide key="4" />, <ClosingSlide key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
