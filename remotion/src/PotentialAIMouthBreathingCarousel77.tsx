import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f32';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post77/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />{children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 26, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1838, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 23, fontWeight: 900, letterSpacing: 2}}>@POTENTIALAI</div>;
const Title: React.FC<{top: number; size: number; children: React.ReactNode; align?: 'left' | 'center'; lineHeight?: number; left?: number; right?: number}> = ({top, size, children, align = 'left', lineHeight = 1.08, left, right}) => <div style={{position: 'absolute', zIndex: 5, top, left: left ?? (align === 'center' ? 32 : 70), right: right ?? (align === 'center' ? 32 : 70), textAlign: align, fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 1}}>{children}</div>;
const Block: React.FC<{top: number; left?: number; width?: number; right?: number; size?: number; children: React.ReactNode; italic?: boolean; align?: 'left' | 'center'; lineHeight?: number}> = ({top, left = 70, width, right = 70, size = 38, children, italic = false, align = 'left', lineHeight = 1.2}) => <div style={{position: 'absolute', zIndex: 6, top, left, right: width ? undefined : right, width, textAlign: align, fontFamily: bodyFont, fontSize: size, lineHeight, fontWeight: 850, letterSpacing: 0.15, fontStyle: italic ? 'italic' : 'normal'}}>{children}</div>;

const CortisolFormula: React.FC = () => <svg viewBox="0 0 330 235" style={{width: '100%', height: '100%'}} fill="none" stroke="#242321" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
  <path d="m15 79 34-20 34 20v40l-34 20-34-20Z"/><path d="m83 79 34-20 34 20v40l-34 20-34-20Z"/><path d="m151 79 34-20 34 20v40l-34 20-34-20Z"/><path d="m219 79 34-20 34 20v40l-34 20-34-20Z"/>
  <path d="M49 59V21M15 119 1 137M117 139v40M185 59V23M253 59l18-24M287 79l29-14M253 139l10 37"/><text x="17" y="21" fill="#242321" stroke="none" fontSize="21" fontFamily="Arial">HO</text><text x="175" y="21" fill="#242321" stroke="none" fontSize="21" fontFamily="Arial">OH</text><text x="266" y="31" fill="#242321" stroke="none" fontSize="21" fontFamily="Arial">O</text><text x="107" y="210" fill="#242321" stroke="none" fontSize="21" fontFamily="Arial">O</text>
</svg>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1240, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1490, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.04, fontWeight: 1000}}><div style={{fontSize: 41}}>DOWNLOAD</div><div style={{fontSize: 70, color: red}}>POTENTIAL AI</div><div style={{fontSize: 40}}>FROM THE APP STORE</div></div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Img src={asset('cover-men.png')} style={{position: 'absolute', zIndex: 3, top: 222, left: 26, width: 1028, height: 535, objectFit: 'contain'}} />
  <Title top={770} size={101} align="center" lineHeight={1.08}><div>HOW <span style={{color: red}}>MOUTH</span></div><div style={{color: red}}>BREATHING</div><div>CHANGES YOUR</div><div>FACE</div></Title>
  <Block top={1260} left={78} width={924} size={42} italic align="center">(The damage starts the moment you fall asleep)</Block>
  <Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/>
  <Title top={270} size={95}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 5, top: 378, left: 70, width: 655, height: 6, background: ink}}/>
  <Block top={500} width={920} size={40}>Mouth breathing isn’t a habit.<br/>It’s a hormonal and mechanical cascade affecting:</Block>
  <Block top={760} width={920} size={39} lineHeight={1.35}><span style={{color: red}}>AIRWAY</span> MECHANICS<br/><span style={{color: red}}>MAXILLARY</span> DEVELOPMENT<br/><span style={{color: red}}>NITRIC OXIDE</span> PRODUCTION<br/><span style={{color: red}}>CORTISOL</span> REGULATION<br/><span style={{color: red}}>SLEEP</span> ARCHITECTURE</Block>
  <Block top={1215} width={930} size={39}>The face you have right now is partly a record of how you breathe.</Block>
  <Img src={asset('insight-men.png')} style={{position: 'absolute', zIndex: 3, top: 1440, left: 110, width: 860, height: 340, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const StructuralMechanism: React.FC = () => <Paper><Header/>
  <Title top={250} size={94} width={610}><div>STRUCTURAL</div><div>MECHANISM</div></Title>
  <Img src={asset('skull-tongue.png')} style={{position: 'absolute', zIndex: 3, top: 225, right: 18, width: 440, height: 460, objectFit: 'contain'}} />
  <Block top={745} width={930} size={40}>Your <span style={{color: red}}>MAXILLA</span> develops in response to tongue pressure.</Block>
  <Block top={925} width={930} size={40}>Nasal breathing keeps the tongue on the roof of the mouth.</Block>
  <Block top={1110} width={930} size={39}>This pushes the maxilla upward and forward. Mouth breathing removes that pressure entirely.</Block>
  <Block top={1435} width={930} size={49}>BONE FOLLOWS FORCE.</Block>
  <Block top={1535} width={930} size={38} italic>Remove the force and the bone reflects it.</Block>
  <Footer/>
</Paper>;

const NitricOxide: React.FC = () => <Paper><Header/>
  <Title top={260} size={94} width={630}><div>NITRIC OXIDE</div><div>EFFECT</div></Title>
  <Img src={asset('nitric-oxide-airway.png')} style={{position: 'absolute', zIndex: 3, top: 250, right: 16, width: 430, height: 475, objectFit: 'contain'}} />
  <Block top={745} width={940} size={38}>The nose produces <span style={{color: red}}>NITRIC OXIDE.</span> The mouth does not. It opens blood vessels, improves oxygen delivery, and supports cellular health. Mouth breathers bypass this entirely.</Block>
  <Block top={1085} width={940} size={38}>Less nitric oxide means reduced oxygen efficiency at the cellular level.</Block>
  <Block top={1275} width={940} size={38}>You’re breathing more air and absorbing less oxygen.</Block>
  <Block top={1470} width={940} size={45}>MOST MEN HAVE NO IDEA THIS MECHANISM EXISTS.</Block>
  <Footer/>
</Paper>;

const SleepDestruction: React.FC = () => <Paper><Header/>
  <Title top={245} size={96} width={640}><div>SLEEP</div><div>DESTRUCTION</div></Title>
  <Block top={565} width={565} size={37}>Mouth breathing collapses the airway during sleep.</Block>
  <Block top={770} width={565} size={37}>This fragments sleep architecture — deep sleep drops.</Block>
  <Block top={1000} width={565} size={37}>Deep sleep is when <span style={{color: red}}>GROWTH HORMONE</span> peaks.</Block>
  <Block top={1235} width={565} size={37}>GH drives collagen synthesis, tissue repair, and fat metabolism.</Block>
  <Img src={asset('sleep-airway-pair.png')} style={{position: 'absolute', zIndex: 3, top: 565, right: 5, width: 500, height: 470, objectFit: 'contain'}} />
  <Block top={1485} width={930} size={40}>CHRONICALLY LOW GH MEANS:</Block>
  <Block top={1580} width={930} size={36}>Faster face aging, slower recovery &amp; worse body composition</Block>
  <Footer/>
</Paper>;

const Cortisol: React.FC = () => <Paper><Header/>
  <Title top={255} size={105}>CORTISOL</Title>
  <div style={{position: 'absolute', zIndex: 3, top: 250, right: 30, width: 400, height: 255}}><CortisolFormula/></div>
  <Block top={580} width={925} size={40}>Fragmented sleep spikes <span style={{color: red}}>CORTISOL.</span></Block>
  <Block top={740} width={930} size={38}>Cortisol degrades collagen, thins skin, and redistributes facial fat. It also suppresses testosterone at the hypothalamic level — reducing LH signalling to the testes.</Block>
  <Block top={1110} width={930} size={38}>Lower testosterone means reduced skin thickness, less jawline definition, and slower tissue repair.</Block>
  <Block top={1390} width={930} size={43}>THIS ISN’T JUST A BREATHING PROBLEM.</Block>
  <Block top={1505} width={930} size={39} italic>It’s a hormonal problem with a visible address.</Block>
  <Footer/>
</Paper>;

const WhatToDo: React.FC = () => <Paper><Header/>
  <Title top={245} size={104}>WHAT TO DO</Title>
  <Img src={asset('what-to-do-man.png')} style={{position: 'absolute', zIndex: 3, top: 220, right: 58, width: 330, height: 340, objectFit: 'contain'}} />
  <Block top={620} width={930} size={36}><b>Mouth tape during sleep</b> — trains nasal breathing overnight</Block>
  <Block top={815} width={930} size={36}><b>Nasal strips or saline rinse before bed</b> — clear the airway so nasal breathing is actually possible</Block>
  <Block top={1075} width={930} size={36}><b>Tongue posture during the day</b> — rest it flat on the roof of your mouth</Block>
  <Block top={1285} width={930} size={36}><b>Fix forward head posture</b> — it mechanically narrows the airway</Block>
  <Block top={1485} width={930} size={36}><b>Get a sleep study if you snore</b> — undiagnosed sleep apnea is common, but correctable</Block>
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Title top={430} size={105} align="center" lineHeight={1.22}><div>YOUR FACE</div><div>REFLECTS HOW</div><div>YOU BREATHE</div></Title>
  <Title top={915} size={108} align="center" lineHeight={1.15}><div>FIX THE</div><div>MECHANISM</div></Title>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIMouthBreathingCarousel77: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <QuickInsight key="2"/>, <StructuralMechanism key="3"/>, <NitricOxide key="4"/>, <SleepDestruction key="5"/>, <Cortisol key="6"/>, <WhatToDo key="7"/>, <Closing key="8"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
