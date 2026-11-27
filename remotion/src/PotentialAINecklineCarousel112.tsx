import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post112/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,.08)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;
const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.04, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 40, align = 'left', line = 1.08, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 0.45}}>{children}</div>;
const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 7}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}><span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;

const PairCrop: React.FC<{name: string; top: number; left: number; width: number; height: number; side: 'left' | 'right'; radius?: number}> = ({name, top, left, width, height, side, radius = 16}) => (
  <div style={{position: 'absolute', zIndex: 7, top, left, width, height, overflow: 'hidden', borderRadius: radius, background: 'linear-gradient(135deg,#e3e3e3,#c8d0d0)'}}>
    <Img src={asset(name)} style={{position: 'absolute', top: 0, left: side === 'left' ? 0 : '-100%', width: '200%', height: '100%', objectFit: 'cover'}} />
  </div>
);

const TankTop: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1470, left: -10}} width="250" height="180" viewBox="0 0 250 180" aria-hidden="true"><path d="M41 21 L72 3 L91 39 Q124 64 158 39 L178 3 L211 21 L239 78 L216 95 L205 174 H43 L31 95 L8 78Z" fill="#050505"/></svg>;
const CollarSketch: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1465, right: 32}} width="235" height="170" viewBox="0 0 235 170" aria-hidden="true"><g fill="none" stroke="#111" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M39 28 Q117 12 196 28 L224 67 L198 145 L153 101 L118 125 L82 101 L37 145 L10 67Z"/><path d="M39 28 Q54 61 82 101 L118 125 L153 101 Q184 63 196 28 M78 34 L117 31 L157 34 M118 125 V163"/><circle cx="118" cy="137" r="5" fill="#111"/></g></svg>;

const VNeckShirt: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 760, right: 45}} width="330" height="300" viewBox="0 0 330 300" aria-hidden="true"><g fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d="M98 35 L130 19 Q165 54 200 19 L232 35 L310 87 L274 136 L242 119 L237 285 H93 L88 119 L56 136 L20 87Z"/><path d="M130 19 Q132 66 165 101 Q199 66 200 19"/></g></svg>;
const CrewNeckShirt: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1080, right: 42}} width="330" height="330" viewBox="0 0 330 330" aria-hidden="true"><g fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d="M103 31 L132 18 Q165 54 198 18 L227 31 L282 60 Q300 110 290 136 L255 119 L243 315 H87 L75 119 L40 136 Q30 110 48 60Z"/><path d="M132 18 Q132 65 165 65 Q198 65 198 18"/></g></svg>;

const SoftCollar: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 625, right: 38}} width="345" height="245" viewBox="0 0 345 245" aria-hidden="true"><g fill="none" stroke="#111" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><path d="M69 37 Q137 56 177 37 Q223 54 277 37 L327 90 L296 214 L218 147 L176 173 L127 147 L50 214 L18 90Z"/><path d="M69 37 Q77 88 127 147 L176 173 L218 147 Q267 86 277 37 M112 58 Q174 72 236 58 M176 173 V232"/></g></svg>;
const StructuredCollar: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 985, right: 46}} width="330" height="330" viewBox="0 0 330 330" aria-hidden="true"><path d="M74 39 L128 24 Q163 52 201 24 L255 39 L297 93 L257 127 L211 99 L166 149 L120 99 L74 127 L33 93Z" fill="#050505"/><path d="M120 99 L166 149 L211 99 L199 50 Q163 66 128 50Z" fill="#f7f5ef"/><path d="M166 149 V304" stroke="#050505" strokeWidth="22" strokeLinecap="round"/><circle cx="166" cy="192" r="7" fill="#f7f5ef"/><circle cx="166" cy="234" r="7" fill="#f7f5ef"/><circle cx="166" cy="276" r="7" fill="#f7f5ef"/></svg>;

const Cover: React.FC = () => <Brand>
  <PairCrop name="cover-pair.png" top={195} left={58} width={470} height={540} side="left" />
  <PairCrop name="cover-pair.png" top={195} left={552} width={470} height={540} side="right" />
  <Title top={785} left={55} width={970} size={82} align="center" line={1.1}>WHY YOUR<br /><span style={{color: red}}>NECKLINE</span> IS<br />RUINING YOUR<br />JAWLINE</Title>
  <div style={{position: 'absolute', zIndex: 6, top: 1246, left: 165, width: 750, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1235, left: 528, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1305} left={130} width={820} size={49} align="center" line={1.17}><i>AND YOU DON'T<br />REALISE IT</i></Copy>
  <TankTop /><CollarSketch /><Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={280} width={730} size={70}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 380, left: 72, width: 690, height: 4, backgroundColor: ink}} />
  <Art name="quick-insight-icon.png" top={205} left={825} width={210} height={245} />
  <Copy top={490} width={640} size={39} line={1.08}>YOUR JAWLINE<br />DOESN’T EXIST IN<br />ISOLATION<br /><br />IT’S JUDGED IN CONTRAST<br /><br />AGAINST YOUR NECK AND<br />CLOTHING<br /><br />YOUR NECKLINE LITERALLY<br />FRAMES YOUR FACE<br /><br />AND CHANGES HOW SHARP<br />YOUR JAW LOOKS<br /><br />SAME FACE<br />DIFFERENT NECKLINE<br />COMPLETELY DIFFERENT<br />RESULT</Copy>
  <PairCrop name="quick-neckline-pair.png" top={520} left={720} width={300} height={330} side="left" />
  <PairCrop name="quick-neckline-pair.png" top={1120} left={720} width={300} height={330} side="right" />
  <Swipe />
</Brand>;

const MainConcept: React.FC = () => <Brand>
  <Title top={285} width={950} size={76}>THE MAIN CONCEPT</Title>
  <Copy top={545} width={640} size={40} line={1.08}>YOUR BRAIN READS EDGES<br />AND CONTRAST<br /><br />NOT JUST STRUCTURE<br /><br />IF YOUR NECKLINE SITS<br />TOO HIGH<br /><br />IT REMOVES SEPARATION<br /><br />BETWEEN YOUR JAW AND<br />NECK<br /><br />EVERYTHING BLENDS<br />TOGETHER<br /><br />SO YOUR JAW LOOKS<br />SOFTER<br /><br />EVEN IF IT ISN’T</Copy>
  <Art name="crane.png" top={865} left={730} width={330} height={520} />
  <Swipe />
</Brand>;

const WhatThisDoes: React.FC = () => <Brand>
  <Title top={260} width={930} size={80}>WHAT THIS DOES TO<br />YOUR FACE</Title>
  <Copy top={555} width={635} size={39} line={1.06}>A BAD NECKLINE<br />COMPRESSES YOUR LOWER<br />FACE<br /><br />JAWLINE LOOKS SHORTER<br />NECK LOOKS THICKER<br />FACE LOOKS LESS DEFINED<br /><br />A GOOD NECKLINE DOES<br />THE OPPOSITE<br /><br />IT CREATES SPACE<br /><br />SO YOUR JAW APPEARS:<br /><br />SHARPER<br />LONGER<br />MORE STRUCTURED</Copy>
  <PairCrop name="face-neckline-pair.png" top={625} left={735} width={300} height={350} side="left" />
  <PairCrop name="face-neckline-pair.png" top={1040} left={735} width={300} height={350} side="right" />
  <Swipe />
</Brand>;

const HiddenMistake: React.FC = () => <Brand>
  <Title top={270} width={900} size={82}>THE HIDDEN<br />MISTAKE</Title>
  <Copy top={555} width={600} size={39} line={1.07}>MOST PEOPLE WEAR<br />NECKLINES THAT SIT<br />TOO CLOSE<br /><br />TIGHT CREW NECKS<br />THICK COLLARS<br />BUNCHED FABRIC<br /><br />THIS REMOVES VISUAL<br />DEPTH<br /><br />AND HIDES THE JAW–<br />NECK SEPARATION<br /><br />SO YOUR STRUCTURE<br />NEVER FULLY SHOWS</Copy>
  <Art name="turtleneck-man.png" top={590} left={700} width={340} height={760} />
  <svg style={{position: 'absolute', zIndex: 10, top: 645, left: 708}} width="320" height="700" viewBox="0 0 320 700" aria-hidden="true"><path d="M22 58 L298 638 M298 58 L22 638" fill="none" stroke={red} strokeWidth="38" strokeLinecap="round"/></svg>
  <Swipe />
</Brand>;

const FixInstant: React.FC = () => <Brand>
  <Title top={275} width={860} size={84}>FIX 1<br />(INSTANT)</Title>
  <Copy top={555} width={630} size={40} line={1.08}>LOWER THE FRAME<br /><br />SLIGHTLY WIDER OR<br />DEEPER NECKLINES<br /><br />CREATE SPACE UNDER<br />THE JAW<br /><br />THIS INCREASES<br />CONTRAST<br /><br />AND INSTANTLY<br />SHARPENS APPEARANCE<br /><br />YOU’LL SEE IT<br />IMMEDIATELY</Copy>
  <VNeckShirt /><CrewNeckShirt /><Swipe />
</Brand>;

const FixUnique: React.FC = () => <Brand>
  <Title top={285} width={900} size={80}>FIX 2 (UNIQUE)</Title>
  <Copy top={555} width={640} size={40} line={1.08}>NECKLINE STIFFNESS<br />MATTERS<br /><br />SOFT, LOOSE COLLARS<br />COLLAPSE INWARD<br /><br />AND BLUR THE FRAME<br /><br />STRUCTURED COLLARS<br />HOLD SHAPE<br /><br />AND CREATE A CLEANER<br />OUTLINE<br /><br />THIS SUBTLY ENHANCES<br />JAW DEFINITION<br /><br />WITHOUT CHANGING YOUR<br />FACE AT ALL</Copy>
  <SoftCollar /><StructuredCollar /><Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={260} width={600} size={90}>SUMMARY</Title><Art name="summary-checklist.png" top={205} left={760} width={270} height={310} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={750} width={940} size={40} line={1.08}>• WEAR WIDER, THICKER<br />  NECKLINES<br /><br />• ADJUST THE NECKLINE<br />  ACCORDING TO YOUR POSTURE<br />  AND STRUCTURE<br /><br />• STOP HIDING YOUR NECK<br />  IN YOUR CLOTHES<br /><br />• TRAIN YOUR ACTUAL NECK<br />  MUSCLES</Copy><Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1230, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1460} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={410} left={75} width={930} size={49} align="center" line={1.18}>YOUR JAWLINE ISN’T<br />JUST YOUR JAW<br /><br />IT’S HOW IT’S FRAMED<br /><br />CHANGE THE FRAME<br /><br />AND YOUR STRUCTURE LOOKS<br />DIFFERENT INSTANTLY</Copy><AppCTA />
</Brand>;

export const PotentialAINecklineCarousel112: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, MainConcept, WhatThisDoes, HiddenMistake, FixInstant, FixUnique, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
