import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post113/${name}`);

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
const ShowerIcon: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1400, right: 32}} width="210" height="260" viewBox="0 0 210 260" aria-hidden="true"><g fill="none" stroke="#080808" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><path d="M164 18 H116 Q88 18 88 47 V86"/><path d="M43 87 H176 L162 123 H55Z" fill="#080808" stroke="#080808"/></g><g stroke="#080808" strokeWidth="9" strokeLinecap="round"><path d="M68 145v15M96 145v22M124 145v15M152 145v22M68 190v15M96 183v18M124 190v15M152 183v18M68 228v12M96 222v15M124 228v12M152 222v15"/></g></svg>;
const Cover: React.FC = () => <Brand>
  <div style={{position: 'absolute', zIndex: 6, top: 220, left: 58, width: 430, height: 520, overflow: 'hidden', borderRadius: 14, background: '#e7ecea'}}><Art name="shower-man.png" top={0} left={-20} width={470} height={550} /></div>
  <div style={{position: 'absolute', zIndex: 6, top: 220, left: 510, width: 512, height: 286, overflow: 'hidden', borderRadius: 12, background: '#fff'}}><Art name="imdb-article.jpg" top={0} left={0} width={512} height={286} fit="cover" /></div>
  <div style={{position: 'absolute', zIndex: 6, top: 516, left: 510, width: 512, height: 230, overflow: 'hidden', borderRadius: 12, background: '#fff'}}><Art name="original-source-lineup.jpg" top={0} left={0} width={512} height={230} fit="cover" /></div>
  <Title top={785} left={62} width={956} size={78} align="center" line={1.12}>DO YOU<br />ACTUALLY NEED<br /><span style={{color: red}}>BODY WASH</span></Title>
  <div style={{position: 'absolute', zIndex: 6, top: 1160, left: 165, width: 750, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1149, left: 528, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1215} left={100} width={880} size={54} align="center" line={1.13}><i>OR IS IT OVERUSED?</i></Copy>
  <div style={{position: 'absolute', zIndex: 7, top: 1390, left: 35, width: 190, height: 360, overflow: 'hidden'}}><Art name="body-shop-bottle.jpg" top={0} left={0} width={190} height={360} /></div>
  <ShowerIcon /><Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={265} width={720} size={74}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 370, left: 72, width: 680, height: 4, backgroundColor: ink}} />
  <Art name="quick-insight-icon.png" top={190} left={830} width={205} height={240} />
  <Copy top={480} width={615} size={39} line={1.08}>MOST PEOPLE USE BODY<br />WASH DAILY<br /><br />WITHOUT THINKING<br />ABOUT WHY<br /><br />BUT YOUR SKIN ISN’T<br />MEANT<br /><br />TO BE CONSTANTLY<br />STRIPPED<br /><br />IT REGULATES ITSELF<br /><br />MORE THAN PEOPLE<br />REALISE</Copy>
  <Art name="skin-healthy.png" top={510} left={705} width={330} height={350} />
  <Art name="skin-oily.png" top={1030} left={705} width={330} height={350} />
  <Swipe />
</Brand>;

const WhatItDoes: React.FC = () => <Brand>
  <Title top={275} width={920} size={82}>WHAT IT DOES</Title>
  <Copy top={515} width={590} size={42} line={1.07}>BODY WASH REMOVES:<br /><br />DIRT<br />SWEAT<br />AND OILS<br /><br />THAT’S USEFUL<br /><br />BUT IT DOESN’T JUST<br />REMOVE “BAD” THINGS<br /><br />IT ALSO STRIPS<br />NATURAL OILS<br /><br />YOUR SKIN PRODUCES<br />FOR PROTECTION</Copy>
  <Art name="skin-oily.png" top={660} left={675} width={375} height={460} />
  <Swipe />
</Brand>;

const Barrier: React.FC = () => <Brand>
  <Title top={270} width={850} size={80}>THE PART PEOPLE<br />MISS</Title>
  <Copy top={560} width={545} size={42} line={1.08}>YOUR SKIN HAS A BARRIER<br /><br />MADE OF OILS + BACTERIA<br /><br />THIS HELPS:<br /><br />KEEP MOISTURE IN<br />KEEP IRRITATION OUT<br /><br />IF YOU CONSTANTLY<br />WASH EVERYTHING<br /><br />YOU DISRUPT THAT<br />BALANCE</Copy>
  <Art name="skin-healthy.png" top={855} left={620} width={420} height={430} />
  <Swipe />
</Brand>;

const IngredientAngle: React.FC = () => <Brand>
  <Title top={270} width={945} size={78}>HORMONE/<br />INGREDIENT ANGLE</Title>
  <Copy top={565} width={570} size={40} line={1.06}>SOME BODY WASHES<br />CONTAIN<br /><br />FRAGRANCE<br />COMPOUNDS<br />PRESERVATIVES<br /><br />IN LARGE OR CONSTANT<br />EXPOSURE<br /><br />SOME CAN INTERACT<br />WITH THE BODY<br /><br />BUT FOR MOST PEOPLE<br /><br />THIS EFFECT IS SMALL<br /><br />NOT EXTREME</Copy>
  <div style={{position: 'absolute', zIndex: 7, top: 670, left: 660, width: 385, height: 535, overflow: 'hidden', borderRadius: 12, background: '#fff'}}><Art name="dove-ingredients.jpg" top={0} left={0} width={385} height={535} fit="cover" /></div>
  <Swipe />
</Brand>;

const WhenItMakesSense: React.FC = () => <Brand>
  <Title top={270} width={900} size={82}>WHEN IT<br />MAKES SENSE</Title>
  <Copy top={555} width={925} size={43} line={1.12}>AFTER INTENSE WORKOUTS<br /><br />OR WHEN YOU’RE ACTUALLY DIRTY<br /><br />TARGETED USE WORKS BETTER<br /><br />(ARMPITS, FEET, ETC.)<br /><br />NOT NECESSARILY FULL-BODY<br /><br />EVERY TIME</Copy>
  <Art name="gym-man.png" top={1115} left={510} width={490} height={505} />
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={260} width={600} size={90}>SUMMARY</Title><Art name="summary-checklist.png" top={205} left={755} width={270} height={300} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={755} width={950} size={40} line={1.08}>• DON’T OVERUSE IT DAILY ON<br />  YOUR WHOLE BODY<br /><br />• USE IT WHEN YOU ACTUALLY<br />  NEED IT<br /><br />• AVOID HEAVILY FRAGRANCED<br />  PRODUCTS IF POSSIBLE<br /><br />• LET YOUR SKIN REGULATE<br />  ITSELF MORE</Copy><Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1230, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1460} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={430} left={70} width={940} size={52} align="center" line={1.18}>BODY WASH ISN’T BAD<br /><br />IT’S JUST OVERUSED<br /><br />USE IT PROPERLY<br /><br />AND YOUR SKIN WILL<br />BE BETTER OFF</Copy><AppCTA />
</Brand>;

export const PotentialAIBodyWashCarousel113: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, WhatItDoes, Barrier, IngredientAngle, WhenItMakesSense, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
