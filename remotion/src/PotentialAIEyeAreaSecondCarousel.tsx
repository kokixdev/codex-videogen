import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post47/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.12)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number; color?: string}> = ({top = 1838, color = '#817c73'}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, textAlign: 'center', color, fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.08}) => (
  <div style={{position: 'absolute', zIndex: 4, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>
);
const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 4, top: 1240, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1490, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={268} size={119} lineHeight={1.02}>
      <div>HOW TO</div><div>IMPROVE YOUR</div><div style={{color: red}}>EYE AREA</div>
    </Headline>
    <div style={{position: 'absolute', zIndex: 4, top: 650, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.15, fontWeight: 950}}>(3 things most men ignore)</div>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: -8, top: 800, width: 1096, height: 1120, objectFit: 'contain', objectPosition: 'center top'}} />
    <Footer top={1838} color="#f3f0e9" />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', zIndex: 5, top: 350, left: 34, width: 480, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 116, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', zIndex: 5, top: 350, right: 34, width: 480, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 116, lineHeight: 1}}>AFTER</div>
    <div style={{position: 'absolute', zIndex: 3, top: 515, left: 539, height: 950, width: 3, backgroundColor: ink}} />
    <Img src={asset('before.png')} style={{position: 'absolute', zIndex: 2, left: 14, top: 500, width: 525, height: 970, objectFit: 'contain', objectPosition: 'center'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', zIndex: 2, right: 14, top: 500, width: 525, height: 970, objectFit: 'contain', objectPosition: 'center'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 1565, left: 40, right: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: bodyFont, fontSize: 40, fontStyle: 'italic', fontWeight: 950}}><span>SLIDE TO LEARN</span><span style={{fontSize: 62, lineHeight: 0.8, fontStyle: 'normal'}}>→</span></div>
    <Footer top={1800} />
  </Paper>
);

const Eyelashes: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={255} size={86} lineHeight={1.03}><div><span style={{color: red}}>EYELASHES</span> AND</div><div style={{color: red}}>EYEBROWS</div></Headline>
    <Img src={asset('lashes-before.png')} style={{position: 'absolute', top: 463, left: 46, width: 470, height: 260, objectFit: 'cover', borderRadius: 4}} />
    <Img src={asset('lashes-after.png')} style={{position: 'absolute', top: 463, right: 46, width: 470, height: 260, objectFit: 'cover', borderRadius: 4}} />
    <div style={{position: 'absolute', zIndex: 4, top: 572, left: 500, width: 80, textAlign: 'center', color: red, fontSize: 68, fontWeight: 1000}}>→</div>
    <div style={{position: 'absolute', top: 760, left: 68, right: 68, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.16, fontWeight: 900}}>Both instantly accentuate your looks massively by increasing contrast</div>
    <div style={{position: 'absolute', top: 895, left: 72, fontFamily: displayFont, fontSize: 56, lineHeight: 1, fontWeight: 900}}>TO FIX:</div>
    <div style={{position: 'absolute', top: 985, left: 68, width: 700, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.2, fontWeight: 900}}>
      <div style={{position: 'absolute', top: 0}}>Area focused massage to<br />increase blood flow</div>
      <div style={{position: 'absolute', top: 180}}>Tinting or dyeing for<br />instant effect</div>
      <div style={{position: 'absolute', top: 348}}>Bimatoprost for growth if<br />desperate (unnatural)</div>
    </div>
    <Img src={asset('eye-massage.png')} style={{position: 'absolute', top: 955, right: 26, width: 304, height: 220, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1228, right: 36, width: 332, height: 390, background: 'rgba(255,255,255,.76)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('eyelash-products-labelled.png')} style={{width: 326, height: 374, objectFit: 'contain'}} />
    </div>
    <Footer top={1818} />
  </Paper>
);

const Sclera: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={252} size={87} lineHeight={1.03}><div>ACHIEVE A</div><div><span style={{color: red}}>WHITER SCLERA</span></div></Headline>
    <Img src={asset('sclera-before-photo.jpg')} style={{position: 'absolute', top: 480, left: 36, width: 498, height: 210, objectFit: 'cover', border: '2px solid rgba(25,23,20,.15)'}} />
    <Img src={asset('sclera-after-photo.jpg')} style={{position: 'absolute', top: 480, right: 36, width: 498, height: 210, objectFit: 'cover', border: '2px solid rgba(25,23,20,.15)'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 555, left: 498, width: 84, textAlign: 'center', color: red, fontSize: 66, fontWeight: 1000}}>→</div>
    <div style={{position: 'absolute', top: 722, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 36, lineHeight: 1.18, fontWeight: 900}}>Redness and dull eyes come from dehydration, poor sleep, screen strain, and alcohol</div>
    <div style={{position: 'absolute', top: 872, left: 72, fontFamily: displayFont, fontSize: 54, lineHeight: 1, fontWeight: 900}}>TO FIX:</div>
    <div style={{position: 'absolute', top: 960, left: 62, width: 690, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>
      <div style={{position: 'absolute', top: 0}}>Hydrate properly</div>
      <div style={{position: 'absolute', top: 205}}>7-8 hours sleep</div>
      <div style={{position: 'absolute', top: 410}}>Cut screen time or use<br />blue light glasses</div>
    </div>
    <Img src={asset('hydrate.png')} style={{position: 'absolute', top: 920, right: 20, width: 315, height: 220, objectFit: 'contain'}} />
    <Img src={asset('sleep-clock-clean.png')} style={{position: 'absolute', top: 1135, right: 26, width: 280, height: 210, objectFit: 'contain'}} />
    <Img src={asset('screen-time.png')} style={{position: 'absolute', top: 1370, right: 18, width: 330, height: 235, objectFit: 'contain'}} />
    <Footer top={1818} />
  </Paper>
);

const Eyelid: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={255} size={83} lineHeight={1.06}><div>REDUCE</div><div style={{color: red}}>UPPER EYELID</div><div style={{color: red}}>EXPOSURE</div></Headline>
    <Img src={asset('eyelid-before.png')} style={{position: 'absolute', top: 594, left: 22, width: 518, height: 470, objectFit: 'cover', objectPosition: 'center 30%'}} />
    <Img src={asset('eyelid-after.png')} style={{position: 'absolute', top: 594, right: 22, width: 518, height: 470, objectFit: 'cover', objectPosition: 'center 30%'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 790, left: 498, width: 84, textAlign: 'center', color: red, fontSize: 66, fontWeight: 1000}}>→</div>
    <div style={{position: 'absolute', top: 1100, left: 60, right: 60, fontFamily: bodyFont, fontSize: 37, lineHeight: 1.18, fontWeight: 900}}>
      <div style={{marginBottom: 30}}>Squinting narrows the visible eyelid instantly and trains the eye muscles over time</div>
      <div style={{marginBottom: 30}}>Long-distance gazing daily, like scanning for prey, builds it into your default resting expression over time</div>
      <div>Puffiness reduction (cold compress, better diet etc)</div>
    </div>
    <Footer top={1832} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={390} size={110} lineHeight={1.2}><div>YOUR EYES AREN’T</div><div>TIRED. THEY’RE</div><div>UNTRAINED.</div></Headline>
    <div style={{position: 'absolute', top: 910, left: 62, right: 62, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.22, fontWeight: 950}}>(SEND THIS TO A FRIEND STILL<br />SWEARING BY CASTOR OIL)</div>
    <AppCTA />
    <Footer top={1845} />
  </Paper>
);

export const PotentialAIEyeAreaSecondCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Eyelashes key="3" />, <Sclera key="4" />, <Eyelid key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
