import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43e43';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post84/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.10)'}} />
  {children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 112, left: 70, right: 70, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.08, fontWeight: 800, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1842, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 22, fontWeight: 800, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1728, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 35, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1.2}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 49}}>⟶</span></div>;
const Title: React.FC<{top: number; left?: number; width?: number; size: number; align?: 'left'|'center'|'right'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 936, size, align = 'left', line = 1.12, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 2.1}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'|'right'; line?: number; color?: string; italic?: boolean; children: React.ReactNode}> = ({top, left = 72, width = 936, size = 42, align = 'left', line = 1.2, color = ink, italic = false, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 800, letterSpacing: 1.0, fontStyle: italic ? 'italic' : 'normal'}}>{children}</div>;
const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 5}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const PhotoTile: React.FC<{name: string; top: number; left: number; width: number; height: number; tone?: string; contain?: boolean}> = ({name, top, left, width, height, tone = '#c4c9c4', contain = true}) => <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background: tone, border: '1px solid rgba(35,31,28,.16)', boxShadow: '0 2px 8px rgba(30,27,24,.12)'}}><Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: contain ? 'contain' : 'cover', objectPosition: 'center bottom'}} /></div>;

const InsightIcon: React.FC = () => <svg viewBox="0 0 260 260" style={{position: 'absolute', zIndex: 6, top: 220, right: 18, width: 218, height: 218}}><circle cx="112" cy="106" r="70" fill="#52c8eb" stroke={ink} strokeWidth="10"/><circle cx="112" cy="106" r="53" fill="#f9d524" stroke={ink} strokeWidth="8"/><path d="M84 116c7-24 18-36 35-36 18 0 29 14 30 34l-16 20h-32z" fill="#ffe23b" stroke={ink} strokeWidth="8" strokeLinejoin="round"/><path d="M103 136h31m-27 13h23" stroke={ink} strokeWidth="8" strokeLinecap="round"/><path d="M157 159l61 60" stroke={ink} strokeWidth="22" strokeLinecap="round"/><path d="M83 112l14-1 9 10 23-26" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const DoodleFigure: React.FC = () => <svg viewBox="0 0 240 220" style={{position: 'absolute', zIndex: 6, top: 705, right: 20, width: 215, height: 200}} fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><circle cx="56" cy="34" r="18"/><path d="M56 53v56m0-35 31 12m-31-12-22 18m22 17-20 34m20-34 24 28M96 109h112M96 109V184h112v-75m-112 0 28 18h38l18-18"/><path d="M175 184v-43m0 0-12 14m12-14 12 14"/></svg>;
const RiseIcon: React.FC = () => <svg viewBox="0 0 280 260" style={{position: 'absolute', zIndex: 6, top: 260, right: 28, width: 270, height: 250}} fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><circle cx="146" cy="57" r="25"/><path d="M141 84 108 137l-32 29m65-80 44 38 34-38m-78 1 9 63-43 45m43-45 46 45m-133 18 159-46 22 51-167 47z"/><path d="m70 71-22-18m40-8-4-27m70 33 25-18m13 40 29-3"/></svg>;
const PuzzleIcon: React.FC = () => <svg viewBox="0 0 300 230" style={{position: 'absolute', zIndex: 6, top: 1070, right: 34, width: 300, height: 230}} fill="none" stroke={ink} strokeWidth="8" strokeLinejoin="round"><path d="M160 56h83v50c-26-4-35 6-35 21 0 15 10 24 35 20v54H61v-55c25 4 38-5 38-20 0-14-13-24-38-20V56h99z"/><circle cx="53" cy="40" r="28" fill={ink} stroke={ink}/><path d="M45 71v67l-23 53m23-53 49 15 34-32m-82-38 40 18" strokeWidth="16" strokeLinecap="round"/></svg>;
const CheckBullets: React.FC = () => <div style={{position: 'absolute', zIndex: 8, top: 840, left: 72, width: 930, fontFamily: serif, fontWeight: 900, color: ink, fontSize: 46, lineHeight: 1.13, letterSpacing: .6}}><div style={{marginBottom: 62}}>• &nbsp; IMPROVE YOUR PHYSIQUE</div><div style={{marginBottom: 62}}>• &nbsp; BUILD VALUABLE SKILLS</div><div style={{marginBottom: 62}}>• &nbsp; STOP SEEKING VALIDATION</div><div style={{marginBottom: 62}}>• &nbsp; IMPROVE EYE CONTACT</div><div>• &nbsp; BECOME COMPETENT AT<br/><span style={{paddingLeft: 50}}>DIFFICULT THINGS</span></div></div>;
const AppCTA: React.FC = () => <><div style={{position: 'absolute', zIndex: 6, top: 1260, left: 420, width: 240, height: 240, borderRadius: 48, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 170, height: 190, objectFit: 'contain'}} /></div><Copy top={1530} left={35} width={1010} size={42} line={1.06} align="center">DOWNLOAD<br/><span style={{fontSize: 62, color: red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy></>;

const Cover: React.FC = () => <Paper><Header/>
  <PhotoTile name="suit-man.png" top={215} left={80} width={435} height={440} tone="linear-gradient(135deg,#56605d,#b7b7ac)"/>
  <PhotoTile name="blue-shirt-man.png" top={215} left={565} width={435} height={440} tone="linear-gradient(135deg,#d0d6ca,#827e6e)"/>
  <Title top={700} left={28} width={1024} size={84} align="center" line={1.10}><span style={{color:red}}>CONFIDENCE</span> IS<br/>THE MOST<br/>POWERFUL<br/>LOOKSMAX</Title>
  <div style={{position:'absolute',zIndex:8,top:1134,left:160,width:760,height:5,background:ink}}><div style={{position:'absolute',width:20,height:20,borderRadius:'50%',background:ink,top:-7,left:'calc(50% - 10px)'}}/></div>
  <Copy top={1200} left={70} width={940} size={54} line={1.08} align="center" italic>AND ITS NOT EVEN<br/>CLOSE</Copy>
  <div style={{position:'absolute',zIndex:7,top:1470,left:34,width:225,height:180,transform:'rotate(-4deg)',background:'#f1e8db',border:'1px solid #b7aea2',boxShadow:'0 4px 10px rgba(40,34,27,.12)',padding:18,boxSizing:'border-box',fontFamily:serif,fontWeight:800,fontSize:25,lineHeight:1.15,color:'#4c4742'}}>building trust<br/>in your own<br/><span style={{background:'#f35b77',color:'#231f1c'}}>confidence</span></div>
  <div style={{position:'absolute',zIndex:8,top:1455,right:42,width:225,height:205,transform:'rotate(3deg)',borderRadius:22,background:'#ffe66a',border:'5px solid #6861b2',boxShadow:'0 5px 9px rgba(40,34,27,.14)',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',fontFamily:serif,fontSize:30,lineHeight:1.0,fontWeight:900,color:'#211f26'}}>Believe<br/>in Yourself!</div>
  <Swipe/><Footer/>
</Paper>;
const QuickInsight: React.FC = () => <Paper><Header/><Title top={280} width={760} size={78}>QUICK INSIGHT</Title><div style={{position:'absolute',zIndex:8,top:386,left:72,width:700,height:5,background:ink}}/><InsightIcon/>
  <Copy top={490} width={780} size={42} line={1.14}>MOST PEOPLE THINK<br/>CONFIDENCE COMES FROM<br/>MINDSET</Copy>
  <Copy top={690} width={500} size={45} color={red}>IT DOESN’T</Copy><DoodleFigure/>
  <Copy top={825} width={890} size={42}>CONFIDENCE IS USUALLY<br/>THE OUTPUT OF:</Copy>
  <Copy top={1010} width={580} size={42} line={1.25}>COMPETENCE<br/>EXPERIENCE<br/>AND SELF-RESPECT</Copy>
  <PhotoTile name="suit-man.png" top={1015} left={680} width={320} height={310} tone="linear-gradient(135deg,#55645f,#a8b4ad)"/>
  <Copy top={1420} width={920} size={42} line={1.16}>THIS IS WHY FAKE CONFIDENCE<br/>IS EASY TO SPOT</Copy>
  <Swipe/><Footer/>
</Paper>;
const NervousSystem: React.FC = () => <Paper><Header/><Title top={295} width={680} size={84} line={1.08}>THE NERVOUS<br/>SYSTEM</Title>
  <Pic name="nervous-system.png" top={420} left={675} width={380} height={640}/>
  <Copy top={620} width={650} size={41} line={1.18}>ONE THING ALMOST NOBODY<br/>MENTIONS</Copy>
  <Copy top={790} width={650} size={41}>IS NERVOUS SYSTEM<br/>REGULATION</Copy>
  <Copy top={960} width={700} size={41}>CONFIDENT PEOPLE USUALLY:</Copy>
  <Copy top={1090} width={830} size={43} line={1.25}>MOVE SLOWER<br/>FIDGET LESS<br/>BLINK LESS<br/>AND TOLERATE SILENCE BETTER</Copy>
  <Copy top={1390} width={850} size={41}>PEOPLE PERCEIVE THIS AS<br/>STATUS</Copy>
  <Copy top={1535} width={900} size={41}>BEFORE YOU’VE EVEN SPOKEN</Copy>
  <Swipe/><Footer/>
</Paper>;
const DontBeLoud: React.FC = () => <Paper><Header/><Title top={285} width={880} size={84}>DONT BE LOUD!</Title>
  <PhotoTile name="networking-group.png" top={500} left={610} width={405} height={320} tone="linear-gradient(130deg,#b5aa98,#716d64)"/>
  <Copy top={575} width={535} size={42} line={1.16}>MANY MEN CONFUSE<br/>CONFIDENCE WITH<br/>DOMINANCE</Copy>
  <Copy top={900} width={900} size={42}>THEY’RE NOT THE SAME<br/>THING</Copy>
  <Copy top={1080} width={930} size={42}>LOUD PEOPLE OFTEN SEEK<br/>ATTENTION</Copy>
  <Copy top={1260} width={930} size={42}>CONFIDENT PEOPLE DON’T<br/>NEED IT</Copy>
  <Copy top={1450} width={930} size={42}>THE STRONGEST PRESENCE<br/>IN THE ROOM</Copy>
  <Copy top={1580} width={930} size={42}>IS USUALLY THE CALMEST</Copy>
  <Swipe/><Footer/>
</Paper>;
const EyeContact: React.FC = () => <Paper><Header/><Title top={285} width={780} size={88}>EYE CONTACT</Title>
  <PhotoTile name="eye-contact.png" top={480} left={635} width={380} height={490} tone="linear-gradient(145deg,#bfd0c4,#6d9b9a)"/>
  <Copy top={525} width={550} size={42} line={1.15}>YOUR EYES REVEAL<br/>CONFIDENCE INSTANTLY</Copy>
  <Copy top={755} width={570} size={42}>STRONG EYE CONTACT<br/>SIGNALS:</Copy>
  <Copy top={920} width={530} size={42} line={1.22}>CERTAINTY<br/>COMFORT<br/>AND SOCIAL<br/>COMPETENCE</Copy>
  <Copy top={1220} width={920} size={41}>AVOIDING EYE CONTACT<br/>REPEATEDLY</Copy>
  <Copy top={1375} width={920} size={41}>OFTEN COMMUNICATES<br/>INSECURITY</Copy>
  <Copy top={1530} width={920} size={41}>EVEN WHEN NONE EXISTS</Copy>
  <Swipe/><Footer/>
</Paper>;
const Archetypes: React.FC = () => <Paper><Header/><Title top={275} width={940} size={78} line={1.08}>THE ATTRACTIVE<br/>ARCHETYPES</Title>
  <PhotoTile name="suit-man.png" top={575} left={735} width={285} height={260} tone="linear-gradient(145deg,#c4d0ce,#6d8986)"/>
  <PhotoTile name="mysterious-man.png" top={930} left={735} width={285} height={260} tone="linear-gradient(145deg,#3c3b3b,#08090b)"/>
  <PhotoTile name="athlete.png" top={1270} left={735} width={285} height={260} tone="linear-gradient(145deg,#c4b69b,#8d7657)"/>
  <Copy top={555} width={630} size={37} line={1.16}>ONE MISTAKE MEN MAKE<br/>IS TRYING TO BECOME THE<br/>SAME GUY</Copy>
  <Copy top={795} width={630} size={37} line={1.15}>WOMEN ARE ATTRACTED TO<br/>DIFFERENT ARCHETYPES:</Copy>
  <Copy top={1010} width={620} size={36} line={1.18}>THE ATHLETE<br/>THE BUSINESSMAN<br/>THE MYSTERIOUS GUY<br/>THE CREATIVE<br/>THE INTELLECTUAL</Copy>
  <Copy top={1370} width={630} size={36} line={1.14}>THE KEY IS BECOMING THE<br/>BEST VERSION OF YOURS</Copy>
  <Copy top={1518} width={630} size={36}>NOT COPYING SOMEONE ELSE’S</Copy>
  <Swipe/><Footer/>
</Paper>;
const BuildConfidence: React.FC = () => <Paper><Header/><Title top={285} width={720} size={83} line={1.08}>HOW TO BUILD<br/>CONFIDENCE</Title><RiseIcon/>
  <Copy top={630} width={900} size={42} line={1.17}>REAL CONFIDENCE<br/>COMES FROM EVIDENCE</Copy>
  <Copy top={845} width={800} size={42}>GET STRONGER</Copy>
  <Copy top={1000} width={800} size={42}>IMPROVE YOUR SKILLS</Copy>
  <Copy top={1155} width={590} size={42} line={1.16}>KEEP PROMISES TO<br/>YOURSELF</Copy><PuzzleIcon/>
  <Copy top={1385} width={800} size={42}>DEVELOP COMPETENCE</Copy>
  <Copy top={1535} width={900} size={42} line={1.18}>YOUR BRAIN STARTS BELIEVING<br/>WHAT YOUR ACTIONS PROVE</Copy>
  <Swipe/><Footer/>
</Paper>;
const Summary: React.FC = () => <Paper><Header/><Title top={290} width={620} size={92}>SUMMARY</Title><Pic name="checklist.png" top={220} left={675} width={340} height={410}/>
  <Title top={650} width={850} size={68}>WHAT TO DO:</Title><CheckBullets/>
  <Swipe/><Footer/>
</Paper>;
const Closing: React.FC = () => <Paper><Header/>
  <Copy top={515} left={65} width={950} size={58} align="center" line={1.3}>LOOKS GET<br/>ATTENTION</Copy>
  <Copy top={875} left={65} width={950} size={58} align="center" line={1.3}>CONFIDENCE KEEPS IT</Copy>
  <Copy top={1105} left={65} width={950} size={58} align="center" line={1.25}>THAT’S WHY IT<br/>CHANGES EVERYTHING</Copy>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIConfidentPost84: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <QuickInsight key="2"/>, <NervousSystem key="3"/>, <DontBeLoud key="4"/>, <EyeContact key="5"/>, <Archetypes key="6"/>, <BuildConfidence key="7"/>, <Summary key="8"/>, <Closing key="9"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
