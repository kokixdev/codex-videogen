import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const green = '#288345';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post23/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', zIndex: 9, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 23, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const AppCTA: React.FC = () => (
  <>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1220, left: 455, width: 170, height: 170, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1405, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.09}}>
      <div style={{fontSize: 44, fontWeight: 950}}>DOWNLOAD</div>
      <div style={{fontSize: 76, fontWeight: 950, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 44, fontWeight: 900}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 26, right: 26, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.06}}>
      <div>HOW TO ACTUALLY</div><div>GET <span style={{color: red}}>THICKER</span></div><div style={{color: red}}>EYEBROWS</div>
    </div>
    <div style={{position: 'absolute', top: 650, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.18, fontWeight: 900}}>(most men are wasting they’re<br />money)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 815, left: 0, width: 1080, height: 1105, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1265, right: 74, color: '#9a968e', fontFamily: bodyFont, fontSize: 24, fontWeight: 800, letterSpacing: 1.4}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 330, left: 24, width: 510, textAlign: 'center', color: ink, fontFamily: displayFont, fontSize: 136, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 330, right: 24, width: 510, textAlign: 'center', color: ink, fontFamily: displayFont, fontSize: 136, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 540, left: 0, width: 1080, height: 650, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 455, left: 538, height: 755, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1470, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>
      HERES EXACTLY WHAT WORKS <span style={{display: 'inline-block', marginLeft: 18, fontSize: 62, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1765} />
  </Paper>
);

const FoligainBox: React.FC = () => (
  <div style={{position: 'absolute', top: 535, right: 54, width: 310, height: 275, background: 'linear-gradient(135deg,#fff,#f0f1ed)', border: '1px solid #d7d8d3', boxShadow: '0 5px 12px rgba(0,0,0,.12)', padding: '17px 18px', boxSizing: 'border-box', color: '#303630', fontFamily: 'Arial,sans-serif'}}>
    <div style={{fontSize: 25, fontWeight: 900, letterSpacing: 1.3}}>FOLIGAIN</div>
    <div style={{position: 'absolute', top: 55, left: 0, right: 0, height: 8, backgroundColor: '#8e4d8e'}} />
    <div style={{marginTop: 30, fontSize: 20, letterSpacing: 1.2}}>WOMEN’S</div>
    <div style={{marginTop: 7, fontSize: 34, lineHeight: 1, fontWeight: 500}}>Minoxidil</div>
    <div style={{marginTop: 5, fontSize: 16, fontWeight: 700}}>TOPICAL SOLUTION USP, 2%</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 51, height: 54, background: 'linear-gradient(90deg,#724273,#9b64a0)', color: '#fff', textAlign: 'center', paddingTop: 8, boxSizing: 'border-box', fontSize: 18, fontWeight: 800}}>HAIR REGROWTH TREATMENT</div>
    <div style={{position: 'absolute', bottom: 12, left: 18, fontSize: 15}}>UNSCENTED TOPICAL SOLUTION</div>
  </div>
);

const LatisseBottle: React.FC = () => (
  <div style={{position: 'absolute', top: 1265, right: 98, width: 152, height: 220, fontFamily: 'Arial,sans-serif'}}>
    <div style={{position: 'absolute', top: 0, left: 50, width: 58, height: 65, background: 'linear-gradient(90deg,#08706e,#15918b,#075b5b)', borderRadius: '14px 14px 5px 5px'}} />
    <div style={{position: 'absolute', top: 55, left: 15, width: 128, height: 160, background: 'linear-gradient(90deg,#f8f1e8,#fff,#e9e1d7)', border: '1px solid #cabeb0', borderRadius: '18px 18px 28px 28px', textAlign: 'center', padding: '20px 7px 8px', boxSizing: 'border-box', color: '#34302a'}}>
      <div style={{fontSize: 12, fontWeight: 700}}>ALLERGAN</div>
      <div style={{marginTop: 10, fontFamily: 'Georgia,serif', fontSize: 24, fontWeight: 700}}>LATISSE</div>
      <div style={{fontSize: 10, marginTop: 4}}>bimatoprost ophthalmic</div>
      <div style={{fontSize: 10}}>solution 0.03%</div>
      <div style={{fontSize: 10, marginTop: 9}}>3 mL</div>
    </div>
  </div>
);

const Combo: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 235, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.05}}>
      <div>THE COMBO THAT</div><div>ACTUALLY WORKS</div>
    </div>
    <div style={{position: 'absolute', top: 520, left: 54, width: 650, fontFamily: bodyFont}}>
      <div style={{fontSize: 56, fontWeight: 950, lineHeight: 1.05}}>01 / <span style={{color: red}}>2% minoxidil</span></div>
      <div style={{marginTop: 12, fontSize: 40, lineHeight: 1.14, fontWeight: 950}}>Applied directly to the brow<br />with a spoolie</div>
    </div>
    <FoligainBox />
    <div style={{position: 'absolute', top: 790, left: 54, width: 650, fontFamily: bodyFont}}>
      <div style={{fontSize: 56, lineHeight: 1.02, fontWeight: 950}}>02 / <span style={{color: red}}>0.25-0.5mm<br />derma roller</span></div>
      <div style={{marginTop: 12, fontSize: 40, lineHeight: 1.11, fontWeight: 950}}>
        Before applying minoxidil,<br />helps open up the skin so it<br />actually absorbs. Combined<br />shows a 44% improvement<br />than minoxidil alone
      </div>
    </div>
    <Img src={asset('derma-roller.png')} style={{position: 'absolute', top: 865, right: 0, width: 350, height: 300, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1275, left: 54, width: 650, fontFamily: bodyFont}}>
      <div style={{fontSize: 56, fontWeight: 950, lineHeight: 1.05}}>03 / <span style={{color: red}}>Bimatoprost</span></div>
      <div style={{marginTop: 12, fontSize: 40, lineHeight: 1.14, fontWeight: 950}}>Prescription only, but single<br />most effective way to increase<br />growth</div>
    </div>
    <LatisseBottle />
    <div style={{position: 'absolute', top: 1585, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, fontWeight: 950, fontStyle: 'italic'}}>
      HERES WHAT TO AVOID <span style={{fontSize: 62, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1780} />
  </Paper>
);

const CastorBottle: React.FC = () => (
  <div style={{position: 'absolute', top: 565, right: 88, width: 260, height: 395, fontFamily: 'Arial,sans-serif'}}>
    <div style={{position: 'absolute', top: 0, left: 85, width: 90, height: 68, background: 'linear-gradient(90deg,#24201a,#3a3027,#171512)', borderRadius: '15px 15px 7px 7px'}} />
    <div style={{position: 'absolute', top: 55, left: 28, width: 204, height: 325, background: 'linear-gradient(90deg,#552718,#873b20,#4c2015)', border: '3px solid #482016', borderRadius: '34px 34px 25px 25px', boxShadow: '0 8px 15px rgba(0,0,0,.15)', padding: 15, boxSizing: 'border-box'}}>
      <div style={{width: '100%', height: '100%', background: 'linear-gradient(90deg,#efc831,#ffdf3e 80%,#e0b91f)', border: '2px solid #67a93d', padding: '14px 7px', boxSizing: 'border-box', textAlign: 'center', color: '#151a17'}}>
        <div style={{fontSize: 22, fontWeight: 950, letterSpacing: 1.1}}>NATURE SPELL</div>
        <div style={{marginTop: 7, fontSize: 15, fontWeight: 850}}>AUTHENTIC JAMAICAN</div>
        <div style={{marginTop: 7, fontSize: 18, lineHeight: 1.1, fontWeight: 950}}>BLACK CASTOR &amp;<br />ROSEMARY HAIR OIL</div>
        <div style={{position: 'absolute', left: 31, right: 31, bottom: 37, height: 6, backgroundColor: '#3e942d'}} />
        <div style={{position: 'absolute', left: 46, right: 46, bottom: 12, fontSize: 12}}>150 mL / 5.07 fl oz</div>
      </div>
    </div>
  </div>
);

const BrowSerum: React.FC = () => (
  <div style={{position: 'absolute', top: 1100, right: 35, width: 390, height: 315, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 14, fontFamily: 'Arial,sans-serif'}}>
    <div style={{position: 'relative', width: 100, height: 235}}>
      <div style={{position: 'absolute', top: 0, left: 31, width: 40, height: 56, background: 'linear-gradient(90deg,#0e1715,#283632,#0b100f)', borderRadius: 10, transform: 'rotate(-18deg)'}} />
      <div style={{position: 'absolute', top: 44, left: 24, width: 53, height: 174, background: 'linear-gradient(90deg,#111b18,#34413c,#111815)', borderRadius: '12px 12px 15px 15px', transform: 'rotate(-18deg)', color: '#fff', textAlign: 'center', paddingTop: 55, boxSizing: 'border-box', fontWeight: 900, fontSize: 13, letterSpacing: 1}}>NATUCAIN<br /><span style={{fontSize: 11}}>BROW</span></div>
    </div>
    <div style={{width: 205, height: 290, background: 'linear-gradient(90deg,#0c3228,#15503d,#0d382c)', boxShadow: '0 5px 12px rgba(0,0,0,.16)', padding: '18px 13px', boxSizing: 'border-box', textAlign: 'center', color: '#e6efe7'}}>
      <div style={{fontSize: 43, lineHeight: 1, fontWeight: 300}}>N</div>
      <div style={{fontSize: 14, letterSpacing: 1}}>NATUCAIN</div>
      <div style={{marginTop: 45, fontFamily: 'Georgia,serif', fontSize: 23, lineHeight: 1}}>BROW SERUM</div>
      <div style={{marginTop: 12, fontSize: 15}}>GROWTH ACTIVATOR</div>
      <div style={{marginTop: 30, fontSize: 14}}>0% HORMONES</div>
      <div style={{fontSize: 13}}>6.2 ml / 0.21 fl oz</div>
    </div>
  </div>
);

const WhatDoesNotWork: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.05}}>
      <div>WHAT <span style={{color: red}}>DOESN’T</span></div><div>WORK</div>
    </div>
    <div style={{position: 'absolute', top: 555, left: 55, width: 640, fontFamily: bodyFont}}>
      <div style={{fontSize: 56, fontWeight: 950, lineHeight: 1.05}}>01 / <span style={{color: red}}>Castor oil</span></div>
      <div style={{marginTop: 15, fontSize: 40, lineHeight: 1.14, fontWeight: 950}}>Big hype currently but<br />genuinely low evidence. More<br />anecdotal than proof</div>
    </div>
    <CastorBottle />
    <div style={{position: 'absolute', top: 980, left: 55, width: 640, fontFamily: bodyFont}}>
      <div style={{fontSize: 56, lineHeight: 1.02, fontWeight: 950}}>02 / <span style={{color: red}}>Random brow<br />serums</span></div>
      <div style={{marginTop: 14, fontSize: 40, lineHeight: 1.11, fontWeight: 950}}>
        Check the label - if there’s no<br />
        active ingredient like minoxidil,<br />
        bimatoprost, or peptides like<br />
        copper peptides, then it’s likely<br />
        pointless
      </div>
    </div>
    <BrowSerum />
    <div style={{position: 'absolute', top: 1510, left: 50, right: 50, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.12, fontWeight: 950, fontStyle: 'italic'}}>SAVE THIS TO STOP WASTING<br />YOUR TIME</div>
    <Footer top={1780} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 300, left: 26, right: 26, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.12}}>
      <div>YOUR EYEBROWS</div><div>ARENT STUCK. YOUR</div><div>JUST USING THE</div><div>WRONG PRODUCTS</div>
    </div>
    <div style={{position: 'absolute', top: 1120, left: 50, right: 50, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 950}}>(SEND THIS TO SOMEONE WHO<br />STILL USES CASTOR OIL)</div>
    <AppCTA />
    <Footer top={1795} />
  </Paper>
);

export const PotentialAIEyebrowGrowthCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Combo key="3" />, <WhatDoesNotWork key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};

