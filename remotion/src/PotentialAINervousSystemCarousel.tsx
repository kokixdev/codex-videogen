import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c9292c';
const green = '#278a50';
const blue = '#1688ad';
const purple = '#7040a0';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post32/' + name);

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
const Footer: React.FC<{top?: number}> = ({top=1800}) => (
  <div style={{position: 'absolute', zIndex: 10, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 230, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 119, lineHeight: 1.1}}>
      <div>HOW YOUR</div><div style={{color: red}}>NERVOUS SYSTEM</div><div>CHANGES YOUR</div><div>FACE</div>
    </div>
    <div style={{position: 'absolute', top: 830, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.15, fontWeight: 950}}>(most men have no idea this is<br />happening)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 970, left: 0, width: 1080, height: 1040, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', top: 1720, left: 70, color: '#b5b0a7', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.4}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 332, left: 30, width: 500, textAlign: 'center', fontFamily: displayFont, fontSize: 138, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 332, right: 30, width: 500, textAlign: 'center', fontFamily: displayFont, fontSize: 138, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 585, left: 45, width: 990, height: 495, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 5, top: 380, left: 538, height: 790, width: 4, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1360, left: 78, right: 78, textAlign: 'center', fontFamily: bodyFont, fontSize: 54, lineHeight: 1.18, fontWeight: 950, fontStyle: 'italic'}}>
      THIS ISN’T JUST MOOD -<br />HERES EXACTLY WHY <span style={{fontSize: 74, fontStyle: 'normal'}}>⟶</span>
    </div>
    <Footer top={1805} />
  </Paper>
);

const DiagramLabel: React.FC<{left: number; top: number; width: number; color: string; children: React.ReactNode}> = ({left, top, width, color, children}) => (
  <div style={{position: 'absolute', zIndex: 4, top, left, width, padding: '7px 10px', borderRadius: 10, backgroundColor: 'rgba(255,253,248,0.88)', color, textAlign: 'center', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.05, fontWeight: 950}}>{children}</div>
);

const TwoModes: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 236, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.04}}><div>THE <span style={{color: red}}>2 MODES</span></div><div>RUNNING YOUR BODY</div></div>
    <Img src={asset('nervous-system-diagram.png')} style={{position: 'absolute', top: 520, left: 90, width: 900, height: 600, objectFit: 'contain'}} />
    <DiagramLabel left={24} top={1110} width={320} color={red}>SYMPATHETIC<br />(FIGHT OR FLIGHT)</DiagramLabel>
    <DiagramLabel left={380} top={1110} width={320} color={purple}>VAGUS NERVE</DiagramLabel>
    <DiagramLabel left={736} top={1110} width={320} color={blue}>PARASYMPATHETIC<br />(REST AND DIGEST)</DiagramLabel>
    <div style={{position: 'absolute', top: 1210, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, lineHeight: 1.12, fontWeight: 950}}>
      Your nervous system runs on two modes: sympathetic (<span style={{color: red}}>fight or flight</span>) and parasympathetic (<span style={{color: green}}>rest and digest</span>), controlled largely by your vagus nerve. Which one dominates decides how your whole body behaves by default — including your face.
    </div>
    <Footer top={1810} />
  </Paper>
);

const Symptom: React.FC<{top: number; children: React.ReactNode}> = ({top, children}) => (
  <div style={{position: 'absolute', top, left: 78, right: 70, textAlign: 'left', fontFamily: bodyFont, fontSize: 45, lineHeight: 1.12, fontWeight: 950}}>{children}</div>
);

const Signs: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 118, lineHeight: 1.08}}><div>THE SIGNS OF</div><div style={{color: red}}>LOW VAGAL TONE</div></div>
    <Img src={asset('symptoms-triptych.png')} style={{position: 'absolute', top: 594, left: 18, width: 1044, height: 390, objectFit: 'contain'}} />
    <Symptom top={1010}>1. <span style={{color: red}}>Jaw or brow that’s tense</span> even at rest, without you noticing</Symptom>
    <Symptom top={1172}>2. <span style={{color: red}}>Dull or pale complexion</span> with no obvious cause</Symptom>
    <Symptom top={1324}>3. <span style={{color: red}}>Flushing or reddening easily</span> under mild pressure</Symptom>
    <Symptom top={1478}>4. <span style={{color: red}}>Struggling to “look relaxed”</span> even when you actually feel calm</Symptom>
    <Footer top={1810} />
  </Paper>
);

const Step: React.FC<{top: number; number: string; title: string; children: React.ReactNode}> = ({top, number, title, children}) => (
  <>
    <div style={{position: 'absolute', top, left: 46, width: 650, whiteSpace: 'nowrap', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.04, fontWeight: 950}}><span>{number} / </span><span style={{color: red}}>{title}</span></div>
    <div style={{position: 'absolute', top: top + 60, left: 100, width: 575, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.1, fontWeight: 950, textAlign: 'center'}}>{children}</div>
  </>
);

const RaiseIt: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 232, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 124, lineHeight: 1.05}}><div>HOW TO ACTUALLY</div><div><span style={{color: red}}>RAISE</span> IT</div></div>
    <Step top={520} number="01" title="Slow breathing">Longer exhale than inhale activates the vagus nerve</Step>
    <Img src={asset('breathing-pair.png')} style={{position: 'absolute', top: 530, right: 5, width: 390, height: 228, objectFit: 'contain'}} />
    <Step top={770} number="02" title="Cold exposure">Trains faster nervous system recovery</Step>
    <Img src={asset('cold-plunge.png')} style={{position: 'absolute', top: 760, right: 15, width: 370, height: 250, objectFit: 'contain'}} />
    <Step top={1036} number="03" title="Humming/deep singing">The vagus nerve runs through your throat - this stimulates it</Step>
    <Img src={asset('humming.png')} style={{position: 'absolute', top: 1018, right: 8, width: 360, height: 260, objectFit: 'contain'}} />
    <Step top={1320} number="04" title="Quality sleep">The single most important for full nervous system recovery</Step>
    <Img src={asset('sleeping.png')} style={{position: 'absolute', top: 1302, right: 0, width: 410, height: 260, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1610, left: 110, right: 110, padding: '16px 14px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS BEFORE YOUR<br />NEXT STRESSFUL DAY</div>
    <Footer top={1830} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 410, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.13}}><div>YOUR FACE ISNT JUST</div><div>AN EXPRESSION.</div><div>ITS A READ OUT</div></div>
    <div style={{position: 'absolute', top: 1122, left: 70, right: 70, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.2, fontWeight: 950}}>(SEND THIS TO SOMEONE WHO ALWAYS LOOKS STRESSED)</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1370, left: 454, width: 172, height: 172, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1550, left: 32, right: 32, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 48, fontWeight: 950}}>DOWNLOAD</div><div style={{fontSize: 78, fontWeight: 950, color: red}}>POTENTIAL AI</div><div style={{fontSize: 46, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1852} />
  </Paper>
);

export const PotentialAINervousSystemCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <TwoModes key="3" />, <Signs key="4" />, <RaiseIt key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
