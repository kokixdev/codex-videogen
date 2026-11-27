import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post116/' + name);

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
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; weight?: number; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 40, align = 'left', line = 1.08, color = ink, weight = 900, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: weight, letterSpacing: 0.45}}>{children}</div>;
const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 7}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}><span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;

const Lamp: React.FC = () => <svg style={{position: 'absolute', zIndex: 6, left: 38, top: 1430}} width="180" height="220" viewBox="0 0 180 220" aria-hidden="true"><path d="M35 205 V42 L95 8" fill="none" stroke="#76553e" strokeWidth="8" strokeLinecap="round"/><path d="M91 7 L138 18 L115 75 L67 59Z" fill="#d79c53" stroke="#76553e" strokeWidth="5" strokeLinejoin="round"/><path d="M18 207 Q38 191 58 207 L71 216 H5Z" fill="#b58450" stroke="#76553e" strokeWidth="4"/><path d="M90 78 Q112 93 135 77" fill="none" stroke="#f4d184" strokeWidth="10" strokeLinecap="round"/></svg>;
const MoonBadge: React.FC<{top: number; left: number; size: number}> = ({top,left,size}) => <svg style={{position:'absolute',zIndex:7,top,left}} width={size} height={size} viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="94" fill="#26378e"/><circle cx="116" cy="74" r="43" fill="#ffd62f"/><circle cx="134" cy="60" r="43" fill="#26378e"/><path d="M13 139 Q49 98 87 139 Q127 102 187 140 V190 H13Z" fill="#5981c2"/><path d="M13 159 Q55 123 96 160 Q143 123 187 161 V190 H13Z" fill="#18275d"/><g fill="#fff0a8"><circle cx="37" cy="50" r="4"/><circle cx="64" cy="31" r="3"/><circle cx="153" cy="29" r="4"/><circle cx="172" cy="66" r="3"/></g></svg>;
const AlarmClock: React.FC = () => <svg style={{position:'absolute',zIndex:7,top:1270,right:58}} width="245" height="220" viewBox="0 0 245 220" aria-hidden="true"><path d="M45 46 Q24 16 9 41 L17 65 Q31 53 50 62 M199 47 Q219 17 236 43 L227 66 Q213 54 194 64" fill="#f4c844" stroke="#303e58" strokeWidth="7"/><circle cx="122" cy="115" r="77" fill="#fcfbf6" stroke="#345d86" strokeWidth="13"/><path d="M122 116 L122 62 M122 116 L157 138" stroke="#303e58" strokeWidth="8" strokeLinecap="round"/><path d="M100 197 L87 215 M144 197 L157 215" stroke="#303e58" strokeWidth="9" strokeLinecap="round"/><path d="M116 24 H128 M46 115 H56 M189 115 H199 M122 174 V184" stroke="#303e58" strokeWidth="6" strokeLinecap="round"/><path d="M122 116 L142 102" stroke="#e24444" strokeWidth="7" strokeLinecap="round"/></svg>;

const Cover: React.FC = () => <Brand>
  <Title top={235} left={42} width={996} size={74} align="center" line={1.04}>WHY YOUR FACE<br />LOOKS BETTER AT<br /><span style={{color: red}}>NIGHT</span></Title>
  <Art name="model-hook-bw.png" top={555} left={198} width={684} height={625} />
  <div style={{position:'absolute',zIndex:6,top:1260,left:165,width:750,height:4,backgroundColor:ink}}/><div style={{position:'absolute',zIndex:6,top:1249,left:528,width:24,height:24,borderRadius:20,backgroundColor:ink}}/>
  <Copy top={1310} left={135} width={810} size={46} align="center" line={1.1}><i>AND ITS NOT JUST<br />LIGHTING</i></Copy>
  <Lamp /><MoonBadge top={1435} left={865} size={176} />
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={260} width={720} size={74}>QUICK INSIGHT</Title><div style={{position:'absolute',zIndex:7,top:365,left:72,width:680,height:4,backgroundColor:ink}}/>
  <Art name="quick-insight-icon.png" top={185} left={830} width={205} height={240} />
  <Copy top={490} width={555} size={38} line={1.08}>MOST PEOPLE THINK<br />IT’S JUST LIGHTING<br /><br />BUT YOUR FACE<br />ACTUALLY CHANGES<br />THROUGHOUT THE DAY<br /><br />BASED ON:<br /><br />YOUR NERVOUS SYSTEM<br />YOUR TENSION<br />AND HOW YOUR BODY<br />IS REGULATED</Copy>
  <div style={{position:'absolute',zIndex:6,top:505,left:660,width:375,height:440,borderRadius:10,background:'rgba(230,244,247,.48)'}}/>
  <Art name="circadian-diagram.png" top={518} left={657} width={383} height={410} />
  <div style={{position:'absolute',zIndex:8,top:640,left:766,width:164,height:164,borderRadius:'50%',backgroundColor:'rgba(255,255,255,.97)',border:'4px solid #1b5983',boxSizing:'border-box'}} />
  <Copy top={694} left={778} width={140} size={22} align="center" line={1.05}>CIRCADIAN<br />RHYTHM</Copy>
  <Copy top={530} left={770} width={150} size={18} align="center">MIDNIGHT</Copy>
  <Copy top={875} left={770} width={150} size={18} align="center">NOON</Copy>
  <div style={{position:'absolute',zIndex:6,top:1050,left:668,width:372,height:270,borderRadius:10,overflow:'hidden',background:'#efd0a7'}}><Art name="sunset-vignette.png" top={0} left={0} width={372} height={270} fit="cover" /></div>
  <Swipe />
</Brand>;

const WhatIsHappening: React.FC = () => <Brand>
  <Title top={270} width={940} size={77}>WHATS ACTUALLY<br />HAPPENING</Title>
  <Copy top={570} width={590} size={39} line={1.06}>DURING THE DAY<br /><br />YOU’RE MORE STIMULATED<br /><br />THINKING<br />MOVING<br />INTERACTING<br /><br />YOUR BODY STAYS SLIGHTLY<br />“ON”<br /><br />SO YOUR FACE HOLDS:<br /><br />MORE TENSION<br />MORE CONTROL<br /><br />WITHOUT YOU REALISING</Copy>
  <Art name="brain-stress.png" top={620} left={675} width={365} height={460} />
  <AlarmClock />
  <Swipe />
</Brand>;

const ChangeAtNight: React.FC = () => <Brand>
  <Title top={270} width={940} size={82}>THE CHANGE AT<br />NIGHT</Title>
  <Copy top={555} width={595} size={39} line={1.08}>AT NIGHT<br /><br />THAT DROPS<br /><br />YOU’RE LESS ALERT<br /><br />LESS REACTIVE<br /><br />YOUR NERVOUS SYSTEM<br />SLOWS DOWN<br /><br />SO YOUR FACE FINALLY<br />RELAXES<br /><br />PROPERLY</Copy>
  <div style={{position:'absolute',zIndex:6,top:465,left:688,width:347,height:500,borderRadius:12,overflow:'hidden',background:'#60493f'}}><Art name="sunset-vignette.png" top={0} left={0} width={347} height={500} fit="cover" /></div>
  <MoonBadge top={1190} left={748} size={265} />
  <Swipe />
</Brand>;

const FaceEffects: React.FC = () => <Brand>
  <Title top={260} width={860} size={77}>WHAT THIS<br />DOES TO YOUR<br />FACE</Title>
  <Copy top={600} width={555} size={38} line={1.08}>THIS IS WHY YOU’LL NOTICE:<br /><br />SOFTER EYES<br />LESS JAW TENSION<br />A MORE RELAXED<br />EXPRESSION<br /><br />YOUR FACE LOOKS:<br /><br />CLEARER<br />CALMER<br />MORE NATURAL</Copy>
  <div style={{position:'absolute',zIndex:6,top:1170,left:610,width:430,height:320,borderRadius:10,overflow:'hidden',background:'#f7efe4'}}><Art name="sleeping-man.png" top={0} left={0} width={430} height={320} fit="cover" /></div>
  <Swipe />
</Brand>;

const PartPeopleMiss: React.FC = () => <Brand>
  <Title top={270} width={870} size={80}>THE PART<br />PEOPLE MISS</Title>
  <Copy top={570} width={550} size={37} line={1.06}>IT’S NOT THAT YOU “LOOK<br />BETTER”<br /><br />IT’S THAT YOU’RE<br />HOLDING LESS<br /><br />UNNECESSARY TENSION<br /><br />DURING THE DAY<br /><br />YOU’RE SUBTLY BRACING<br />YOUR FACE<br /><br />AT NIGHT<br /><br />THAT DISAPPEARS</Copy>
  <Art name="face-muscles.png" top={600} left={632} width={408} height={650} />
  <Swipe />
</Brand>;

const AnotherFactor: React.FC = () => <Brand>
  <Title top={270} width={690} size={80}>ANOTHER FACTOR</Title>
  <Art name="eye-icon.png" top={255} left={735} width={300} height={235} />
  <Copy top={570} width={590} size={38} line={1.07}>YOUR EYES BEHAVE<br />DIFFERENTLY TOO<br /><br />LESS INTENSE FOCUS<br />LESS SCREEN<br />EXPOSURE<br />LESS STRAIN<br /><br />SO THEY LOOK:<br /><br />LESS TIRED<br />LESS SHARP IN A<br />HARSH WAY<br />MORE RELAXED</Copy>
  <Art name="man-jaw-phone.png" top={860} left={680} width={350} height={660} />
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={250} width={600} size={90}>SUMMARY</Title><Art name="summary-checklist.png" top={205} left={755} width={270} height={300} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={755} width={950} size={37} line={1.1}>• NOTICE HOW MUCH TENSION<br />  YOU HOLD DURING THE DAY<br /><br />• CONSCIOUSLY RELAX YOUR<br />  JAW, EYES, FOREHEAD<br /><br />• REDUCE CONSTANT<br />  STIMULATION WHERE YOU CAN<br /><br />• STOP HOLDING YOUR FACE IN A<br />  “CONTROLLED” WAY</Copy>
  <Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position:'absolute',zIndex:7,top:1230,left:435,width:210,height:205,borderRadius:40,backgroundColor:'#fffdf8',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:152,height:168,objectFit:'contain'}}/></div>
  <Copy top={1460} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize:51,color:red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={405} left={60} width={960} size={49} align="center" line={1.16}>YOU DON’T LOOK<br />BETTER AT NIGHT<br /><br />YOU JUST STOP<br />HOLDING YOUR FACE<br />WRONG<br /><br />FIX THAT DURING THE<br />DAY<br /><br />AND YOUR BASELINE<br />CHANGES</Copy>
  <AppCTA />
</Brand>;

export const PotentialAINightFaceCarousel116: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, WhatIsHappening, ChangeAtNight, FaceEffects, PartPeopleMiss, AnotherFactor, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};

