import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post114/${name}`);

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

const Shoes: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1450, right: 30}} width="215" height="142" viewBox="0 0 215 142" aria-hidden="true"><g fill="#f4c7cc" stroke="#db6b82" strokeWidth="5" strokeLinejoin="round"><path d="M12 99 Q33 84 53 50 L78 60 Q84 83 113 92 L141 109 Q151 123 139 130 H27 Q9 125 12 99Z"/><path d="M94 85 Q114 68 131 39 L156 51 Q162 77 187 87 L208 104 Q214 120 199 128 H103 Q87 119 94 85Z"/></g><g stroke="#fff8f5" strokeWidth="4"><path d="M51 88L82 93M48 97L76 101M134 80L166 88M131 90L160 98"/></g></svg>;
const BloodVessel: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 605, right: 38}} width="285" height="200" viewBox="0 0 285 200" aria-hidden="true"><path d="M14 125 C72 122 83 65 137 74 C180 80 196 144 267 52" fill="none" stroke="#e43d40" strokeWidth="28" strokeLinecap="round"/><path d="M60 109L31 72M99 83L113 35M171 104L228 137M211 100L248 99" fill="none" stroke="#e43d40" strokeWidth="16" strokeLinecap="round"/><path d="M14 125 C72 122 83 65 137 74 C180 80 196 144 267 52" fill="none" stroke="#ff9590" strokeWidth="8" strokeLinecap="round"/></svg>;
const SignalIcon: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 953, right: 55}} width="230" height="200" viewBox="0 0 230 200" aria-hidden="true"><g fill="none" stroke="#6341a6" strokeWidth="17" strokeLinecap="round"><path d="M32 166 C49 147 68 133 90 127"/><path d="M32 132 C62 101 96 82 136 75"/><path d="M32 95 C72 58 118 37 172 30"/></g><circle cx="30" cy="168" r="13" fill="#33235e"/></svg>;
const SkinCells: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1280, right: 35}} width="300" height="180" viewBox="0 0 300 180" aria-hidden="true"><path d="M26 122 H274 V155 H26Z" fill="#efbd41"/><g fill="#f3c2c3" stroke="#b66b6b" strokeWidth="3"><path d="M26 80 L58 54 L92 80 V124 H26Z"/><path d="M92 80 L126 54 L159 80 V124 H92Z"/><path d="M159 80 L192 54 L225 80 V124 H159Z"/><path d="M225 80 L257 54 L274 80 V124 H225Z"/><path d="M26 80 H274 L256 49 L225 26 H58 L26 49Z"/></g><g fill="#b96b64"><circle cx="60" cy="101" r="10"/><circle cx="126" cy="101" r="10"/><circle cx="192" cy="101" r="10"/><circle cx="250" cy="101" r="10"/></g></svg>;
const PostureFigure: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1120, right: 45}} width="300" height="360" viewBox="0 0 300 360" aria-hidden="true"><g fill="none" stroke="#111" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"><path d="M165 29 C198 20 217 42 216 70 C215 99 197 112 170 105 C148 100 139 80 145 54Z"/><path d="M176 105 C163 130 145 159 143 192 L152 284 L231 284 L219 199 C220 163 210 137 199 111"/><path d="M143 192 L112 260 L142 283 M219 199 L247 254 L229 284"/><path d="M113 46 C94 93 97 146 107 197 M94 216 C98 251 105 271 117 286" strokeDasharray="13 14"/><path d="M22 125 H76 M22 218 H76"/><path d="M58 111 L76 125 L58 139 M58 204 L76 218 L58 232"/></g><circle cx="198" cy="291" r="39" fill="#f5f2eb" stroke="#111" strokeWidth="9"/><path d="M181 291 L194 304 L217 278" fill="none" stroke="#111" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const Cover: React.FC = () => <Brand>
  <div style={{position: 'absolute', zIndex: 6, top: 205, left: 48, width: 420, height: 490, overflow: 'hidden', borderRadius: 8, background: '#b9b9b9'}}><Art name="bodybuilder-bw.png" top={0} left={0} width={420} height={490} /></div>
  <div style={{position: 'absolute', zIndex: 6, top: 215, left: 505, width: 520, height: 480, overflow: 'hidden', borderRadius: 12, background: '#fff'}}><Art name="leg-press.png" top={4} left={0} width={520} height={460} /></div>
  <Title top={735} left={55} width={970} size={75} align="center" line={1.12}>SKIPPING <span style={{color: red}}>LEG</span><br /><span style={{color: red}}>DAY</span> IS<br />CHANGING YOUR<br />FACE</Title>
  <div style={{position: 'absolute', zIndex: 6, top: 1190, left: 165, width: 750, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1179, left: 528, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1245} left={110} width={860} size={48} align="center" line={1.15}><i>AND MOST PEOPLE<br />DONT REALISE</i></Copy>
  <Art name="leg-anatomy-color.png" top={1380} left={12} width={175} height={395} />
  <Shoes /><Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={275} width={720} size={74}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 380, left: 72, width: 680, height: 4, backgroundColor: ink}} />
  <Art name="quick-insight-icon.png" top={195} left={830} width={205} height={240} />
  <Copy top={510} width={610} size={40} line={1.08}>YOUR LEGS HOLD THE<br />LARGEST MUSCLE<br />GROUPS<br /><br />SO TRAINING THEM<br /><br />CREATES THE BIGGEST<br />SYSTEMIC RESPONSE<br /><br />NOT JUST LOCALLY<br /><br />BUT ACROSS YOUR<br />ENTIRE BODY</Copy>
  <Art name="leg-press.png" top={510} left={720} width={330} height={300} />
  <Art name="leg-anatomy-color.png" top={970} left={760} width={255} height={525} />
  <Swipe />
</Brand>;

const Happening: React.FC = () => <Brand>
  <Title top={270} width={940} size={77}>WHATS ACTUALLY<br />HAPPENING</Title>
  <Copy top={515} width={570} size={39} line={1.08}>HEAVY LEG TRAINING<br /><br />(SQUATS, LEG PRESS, ETC.)<br /><br />CREATES A HIGHER<br />OVERALL DEMAND<br /><br />ON YOUR SYSTEM<br /><br />THIS INCREASES:<br /><br />CIRCULATION<br />NEUROMUSCULAR<br />ACTIVATION<br />AND HORMONAL<br />SIGNALLING<br /><br />MORE THAN SMALLER<br />MUSCLE GROUPS</Copy>
  <Art name="barbell-squat-illustrations-bw.png" top={855} left={660} width={385} height={430} />
  <Swipe />
</Brand>;

const WhatPeopleMiss: React.FC = () => <Brand>
  <Title top={270} left={55} width={970} size={70}>WHAT PEOPLE DONT<br />REALISE</Title>
  <Copy top={535} width={575} size={40} line={1.08}>YOUR BODY DOESN’T<br />GROW IN ISOLATION<br /><br />IT RESPONDS AS A<br />SYSTEM<br /><br />TRAINING LARGE<br />MUSCLE GROUPS<br /><br />SENDS A STRONGER<br />“ADAPTATION SIGNAL”<br /><br />THROUGHOUT THE<br />BODY<br /><br />NOT JUST IN YOUR LEGS</Copy>
  <Art name="leg-anatomy-color.png" top={610} left={700} width={315} height={565} />
  <Art name="muscle-fiber.png" top={1180} left={700} width={340} height={210} />
  <Swipe />
</Brand>;

const LinksToFace: React.FC = () => <Brand>
  <Title top={270} width={920} size={80}>HOW THIS LINKS TO<br />YOUR FACE</Title>
  <Copy top={555} width={610} size={40} line={1.08}>BETTER CIRCULATION<br /><br />= BETTER NUTRIENT<br />DELIVERY<br /><br />BETTER RECOVERY<br />SIGNALLING<br /><br />= BETTER TISSUE REPAIR<br /><br />OVER TIME<br /><br />THIS SHOWS UP AS:<br /><br />CLEARER SKIN<br />MORE COLOUR<br />LESS DULLNESS</Copy>
  <BloodVessel /><SignalIcon /><SkinCells />
  <Swipe />
</Brand>;

const PostureEffect: React.FC = () => <Brand>
  <Title top={275} width={900} size={82}>POSTURE EFFECT</Title>
  <Copy top={540} width={590} size={40} line={1.08}>LEG TRAINING ALSO<br />IMPROVES<br /><br />YOUR BASE STABILITY<br /><br />HIPS<br />GLUTES<br />CORE<br /><br />THIS CHANGES HOW YOU<br />STAND<br /><br />AND HOLD YOURSELF<br /><br />WHICH AFFECTS:<br /><br />NECK POSITION<br />JAW ALIGNMENT<br />OVERALL PRESENCE</Copy>
  <div style={{position: 'absolute', zIndex: 6, top: 585, left: 675, width: 350, height: 345, overflow: 'hidden', borderRadius: 8, background: '#c9c9c9'}}><Art name="barbell-squat-photo-bw.png" top={0} left={0} width={350} height={345} fit="cover" /></div>
  <PostureFigure />
  <Swipe />
</Brand>;

const WhyNotSkip: React.FC = () => <Brand>
  <Title top={260} left={55} width={970} size={68}>WHY YOU SHOULDNT<br />SKIP LEGS</Title>
  <Copy top={535} width={565} size={40} line={1.08}>IF YOU SKIP LEG DAY<br /><br />YOU’RE REDUCING THE<br />BIGGEST STIMULUS<br /><br />YOUR BODY GETS<br /><br />SO EVERYTHING<br />BECOMES:<br /><br />LESS EFFICIENT<br />LESS BALANCED<br /><br />YOUR PROGRESS SLOWS<br /><br />AND IT SHOWS</Copy>
  <Art name="back-man-dumbbells.png" top={665} left={645} width={400} height={770} />
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={260} width={600} size={90}>SUMMARY</Title><Art name="summary-checklist.png" top={205} left={755} width={270} height={300} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={755} width={950} size={40} line={1.08}>• INCLUDE AT LEAST ONE PROPER<br />  LEG SESSION PER WEEK<br /><br />• TRAIN WITH ENOUGH<br />  INTENSITY<br /><br />• FOCUS ON COMPOUND<br />  MOVEMENTS<br /><br />• DON’T TREAT IT AS OPTIONAL</Copy><Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1230, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1460} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={425} left={70} width={940} size={50} align="center" line={1.18}>LEG DAY ISN’T JUST<br />ABOUT LEGS<br /><br />IT DRIVES HOW YOUR<br />WHOLE BODY ADAPTS<br /><br />TRAIN LEGS PROPERLY<br /><br />AND EVERYTHING<br />IMPROVES</Copy><AppCTA />
</Brand>;

export const PotentialAILegDayCarousel114: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, Happening, WhatPeopleMiss, LinksToFace, PostureEffect, WhyNotSkip, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
