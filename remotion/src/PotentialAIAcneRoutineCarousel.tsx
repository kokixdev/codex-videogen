import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const green = '#288345';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post21/' + name);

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
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1210, left: 455, width: 170, height: 170, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1395, left: 40, right: 40, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.09}}>
      <div style={{fontSize: 44, fontWeight: 950}}>DOWNLOAD</div>
      <div style={{fontSize: 76, fontWeight: 950, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 44, fontWeight: 900}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 260, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.12, letterSpacing: 0.5}}>
      <div>HOW TO</div><div>ACTUALLY GET</div><div>RID OF <span style={{color: red}}>ACNE</span></div>
    </div>
    <div style={{position: 'absolute', top: 680, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, lineHeight: 1.18, fontWeight: 900}}>(What actually works after<br />trying everything)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 865, left: 24, width: 1032, height: 1050, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1270, left: 92, color: '#9a968e', fontFamily: bodyFont, fontSize: 24, fontWeight: 800, letterSpacing: 1.5}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 325, left: 25, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 136, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 325, right: 25, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 136, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 505, left: 0, width: 1080, height: 710, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 470, left: 538, height: 760, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1455, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 20, fontSize: 62, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1765} />
  </Paper>
);

const Causes: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.13}}>
      <div>WHAT ACTUALLY</div><div>CAUSES <span style={{color: red}}>ACNE</span>?</div>
    </div>
    <Img src={asset('acne-diagram.png')} style={{position: 'absolute', top: 580, left: 16, width: 1048, height: 360, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 970, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.18, fontWeight: 900}}>
      Acne starts with excess <span style={{color: red}}>sebum</span> and<br />
      skin cell shedding <span style={{color: red}}>clogging</span><br />
      <span style={{color: red}}>your follicle.</span> That invites a<br />
      bacteria called <span style={{color: red}}>C. acnes,</span> which<br />
      triggers <span style={{color: red}}>inflammation</span> you see<br />
      as a red, painful spot. Most<br />
      <span style={{color: green}}>skincare targets one piece of</span><br />
      <span style={{color: green}}>this chain, not all of it</span> — which<br />
      is why random products rarely<br />
      clear anything on their own.
    </div>
    <div style={{position: 'absolute', top: 1515, left: 34, right: 34, textAlign: 'center', fontFamily: bodyFont, fontSize: 45, fontWeight: 950, fontStyle: 'italic'}}>
      SLIDE TO SEE WHAT WORKS <span style={{fontSize: 62, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1780} />
  </Paper>
);

const OrdinaryProducts: React.FC = () => (
  <div style={{position: 'absolute', top: 500, right: 36, width: 370, height: 310, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 12}}>
    <div style={{position: 'relative', width: 112, height: 250, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
      <div style={{position: 'absolute', top: 0, left: 36, width: 40, height: 56, background: 'linear-gradient(90deg,#f2f2ef,#fff,#dededb)', borderRadius: '13px 13px 5px 5px'}} />
      <div style={{position: 'absolute', top: 42, left: 46, width: 20, height: 42, background: '#f7f7f3', borderRadius: '7px 7px 2px 2px'}} />
      <div style={{width: 108, height: 182, background: 'linear-gradient(90deg,#6b2f20,#9b4c2b,#5e251b)', border: '2px solid #50251d', borderRadius: '14px 14px 25px 25px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 7}}>
        <div style={{width: '100%', height: 122, background: '#f7f6f0', color: '#171717', textAlign: 'center', padding: '8px 4px', fontFamily: 'Arial, sans-serif', lineHeight: 1.08, border: '1px solid #d5d2c9'}}>
          <div style={{fontFamily: 'Georgia,serif', fontSize: 15, fontWeight: 700}}>The Ordinary.</div>
          <div style={{marginTop: 8, fontSize: 8, letterSpacing: 0.5}}>DIRECT ACIDS</div>
          <div style={{marginTop: 7, fontSize: 10, fontWeight: 800}}>Salicylic Acid 2%</div>
          <div style={{fontSize: 8}}>Anhydrous Solution</div>
        </div>
      </div>
    </div>
    <div style={{width: 200, height: 270, background: 'linear-gradient(90deg,#f6f6f2,#fff 70%,#ecece8)', boxShadow: '0 3px 9px rgba(0,0,0,.13)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 13, color: '#292929', fontFamily: 'Arial, sans-serif'}}>
      <div style={{fontFamily: 'Georgia,serif', fontSize: 22, fontWeight: 700}}>The Ordinary.</div>
      <div style={{marginTop: 12, height: 28, background: '#b4aca1', color: '#fff', textAlign: 'center', fontSize: 13, lineHeight: '28px', letterSpacing: 1}}>DIRECT ACIDS</div>
      <div style={{marginTop: 18, fontSize: 18, lineHeight: 1.12, fontWeight: 800}}>Salicylic Acid 2%<br />Anhydrous Solution</div>
      <div style={{marginTop: 8, fontSize: 12}}>Formulated for blemish-prone skin</div>
      <div style={{marginTop: 18, fontSize: 13}}>30 mL / 1 fl. oz.</div>
    </div>
  </div>
);

const PadagisProducts: React.FC = () => (
  <div style={{position: 'absolute', top: 865, right: 26, width: 390, height: 330, fontFamily: 'Arial, sans-serif', color: '#212121'}}>
    <div style={{position: 'absolute', top: 16, left: 5, width: 370, height: 105, border: '2px solid #d1d7dc', borderRadius: '18px 28px 28px 18px', background: 'linear-gradient(180deg,#f7f8f8,#dfe4e7)', boxShadow: '0 4px 7px rgba(0,0,0,.12)', padding: '13px 20px 9px 62px', boxSizing: 'border-box'}}>
      <div style={{fontSize: 18, fontWeight: 900}}>Benzoyl Peroxide <span style={{color: '#bd2450'}}>2.5%</span></div>
      <div style={{fontSize: 13, marginTop: 5}}>Aqueous Base, Acne Treatment Gel</div>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 48, background: 'linear-gradient(90deg,#c9d5dc,#f2f4f5)', borderRadius: '17px 0 0 17px'}} />
      <div style={{position: 'absolute', left: -16, top: 23, width: 25, height: 58, background: '#d9e0e4', border: '2px solid #bdc8ce', borderRadius: 8}} />
      <div style={{position: 'absolute', right: 16, bottom: 9, width: 75, height: 5, background: '#0b4c76'}} />
      <div style={{position: 'absolute', right: 16, bottom: 16, width: 75, height: 4, background: '#bd2545'}} />
    </div>
    <div style={{position: 'absolute', left: 32, top: 141, width: 345, height: 166, background: 'linear-gradient(180deg,#f7f8f8,#e3e7e9)', border: '2px solid #d0d5d7', boxShadow: '0 4px 7px rgba(0,0,0,.13)', padding: '17px 18px', boxSizing: 'border-box'}}>
      <div style={{fontSize: 25, lineHeight: 1, fontWeight: 900}}>Benzoyl Peroxide <span style={{color: '#bd2450', fontSize: 23}}>2.5%</span></div>
      <div style={{fontSize: 15, marginTop: 6}}>Aqueous Base, Acne Treatment Gel</div>
      <div style={{fontSize: 13, marginTop: 24}}>NET WT 2.1 OZ (60 g)</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 25, height: 8, background: '#0b4c76'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 15, height: 5, background: '#bd2545'}} />
      <div style={{position: 'absolute', right: 18, bottom: 27, fontSize: 17, color: '#315e7c', fontWeight: 800}}>Padagis</div>
    </div>
  </div>
);

const Works: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 120, lineHeight: 1.12}}>
      <div>WHAT ACTUALLY</div><div>WORKS</div>
    </div>
    <div style={{position: 'absolute', top: 530, left: 55, width: 625, fontFamily: bodyFont}}>
      <div style={{fontSize: 52, fontWeight: 950, lineHeight: 1.05}}>01 / <span style={{color: red}}>Salicylic acid</span></div>
      <div style={{marginTop: 14, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}>
        Breaks down the buildup<br />clogging your pores. Best for<br />blackheads and comedonal acne
      </div>
    </div>
    <OrdinaryProducts />
    <div style={{position: 'absolute', top: 835, left: 55, width: 625, fontFamily: bodyFont}}>
      <div style={{fontSize: 52, fontWeight: 950, lineHeight: 1.05}}>02 / <span style={{color: red}}>Benzoyl peroxide</span></div>
      <div style={{marginTop: 14, fontSize: 38, lineHeight: 1.16, fontWeight: 900}}>
        Best for red, inflamed,<br />pustular acne. <span style={{color: green}}>Start low — 2.5%</span><br />benzoyl peroxide works as<br />well as 10% with far less<br /><span style={{color: green}}>irritation</span>
      </div>
    </div>
    <PadagisProducts />
    <div style={{position: 'absolute', top: 1240, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.2, fontWeight: 900}}>
      Use one in AM and other PM. Wait atleast 8<br />
      weeks before judging. And once it’s cleared<br />
      taper down to more minimal routine with<br />
      ultimate goal being <span style={{color: green}}>no skincare!</span>
    </div>
    <div style={{position: 'absolute', top: 1510, left: 145, right: 145, padding: '22px 18px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.12, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS AND START<br />TODAY</div>
    <Footer top={1780} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 300, left: 26, right: 26, textAlign: 'center', fontFamily: displayFont, fontSize: 105, lineHeight: 1.18}}>
      <div>CLEAR SKIN ISNT A</div><div>FOREVER ROUTINE.</div><div>ITS A PROBLEM YOU</div><div>SOLVE THEN LEAVE</div><div>ALONE</div>
    </div>
    <div style={{position: 'absolute', top: 1000, left: 55, right: 55, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 42, lineHeight: 1.2, fontWeight: 950}}>(COMMENT IF YOU’VE GOT ACNE<br />AND TRYING THIS)</div>
    <AppCTA />
    <Footer top={1795} />
  </Paper>
);

export const PotentialAIAcneRoutineCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Causes key="3" />, <Works key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};


