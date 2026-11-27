import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post106/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow:'hidden',backgroundColor:'#f3f0e9',color:ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}} />
    <AbsoluteFill style={{backgroundColor:'rgba(255,253,248,0.08)'}} />{children}
  </AbsoluteFill>
);
const Header: React.FC = () => <div style={{position:'absolute',zIndex:20,top:88,left:62,right:62,display:'flex',justifyContent:'space-between',color:grey,fontFamily:serif,fontSize:23,lineHeight:1.06,fontWeight:900,letterSpacing:1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign:'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position:'absolute',zIndex:20,top:1823,left:0,right:0,textAlign:'center',color:'#817c73',fontFamily:serif,fontSize:20,fontWeight:900,letterSpacing:2}}>POTENTIAL AI</div>;
const Brand: React.FC<{children:React.ReactNode}> = ({children}) => <Paper><Header/>{children}<Footer/></Paper>;
const Title: React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center';line?:number;children:React.ReactNode}> = ({top,left=70,width=940,size=76,align='left',line=1.04,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color:ink,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:900,letterSpacing:1.1}}>{children}</div>;
const Copy: React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center';line?:number;color?:string;weight?:number;children:React.ReactNode}> = ({top,left=72,width=930,size=37,align='left',line=1.12,color=ink,weight=900,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:weight,letterSpacing:.15}}>{children}</div>;
const Art: React.FC<{name:string;top:number;left:number;width:number;height:number;fit?:'contain'|'cover';position?:string;z?:number}> = ({name,top,left,width,height,fit='contain',position='center',z=6}) => <Img src={asset(name)} style={{position:'absolute',zIndex:z,top,left,width,height,objectFit:fit,objectPosition:position}}/>;
const Swipe: React.FC = () => <div style={{position:'absolute',zIndex:18,top:1705,left:0,right:0,display:'flex',alignItems:'center',justifyContent:'center',gap:22,color:ink,fontFamily:serif,fontSize:32,fontWeight:900,fontStyle:'italic',letterSpacing:1}}>SLIDE TO LEARN<svg width="88" height="42" viewBox="0 0 88 42" aria-hidden="true"><path d="M4 21 H74 M57 5 L75 21 L57 37" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg></div>;
const Rule: React.FC<{top:number;left:number;width:number}> = ({top,left,width}) => <div style={{position:'absolute',zIndex:7,top,left,width,height:5,backgroundColor:ink}}><div style={{position:'absolute',top:-7,left:'calc(50% - 9px)',width:19,height:19,borderRadius:'50%',backgroundColor:ink}}/></div>;

const DopamineMolecule: React.FC = () => <svg style={{position:'absolute',zIndex:7,left:28,top:1335}} width="300" height="200" viewBox="0 0 300 200" aria-label="Dopamine molecule illustration">
  <g fill="none" stroke="#6ca6c8" strokeWidth="6" strokeLinejoin="round"><path d="M84 75 L123 52 L162 75 L162 121 L123 144 L84 121Z"/><path d="M162 75 L201 52 L238 75 L258 65 M162 121 L200 145 L230 130"/><path d="M84 75 L48 53 M84 121 L47 144"/></g>
  <g fill="#719cb4" fontFamily="Georgia,serif" fontSize="20" fontWeight="700"><text x="7" y="55">HO</text><text x="7" y="160">HO</text><text x="253" y="64">NH₂</text><text x="217" y="164">OH</text><text x="99" y="189" fontStyle="italic">Dopamine</text></g>
</svg>;

const Magnifier: React.FC = () => <svg style={{position:'absolute',zIndex:7,top:250,right:38}} width="230" height="235" viewBox="0 0 230 235" aria-hidden="true">
  <circle cx="98" cy="91" r="70" fill="#dcf2f3" stroke={ink} strokeWidth="8"/><path d="M79 112 C57 94 62 58 86 44 C110 30 138 46 139 73 C140 94 128 105 118 117 L118 138 L81 138Z" fill="#ffd13a" stroke={ink} strokeWidth="7" strokeLinejoin="round"/><path d="M80 82 L94 82 L101 63 L109 98 L120 77 L138 77" fill="none" stroke="#288ea8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d="M84 146 H116 M88 157 H112" stroke={ink} strokeWidth="6" strokeLinecap="round"/><path d="M146 137 L214 205 L193 225 L126 157" fill="#b67749" stroke={ink} strokeWidth="7" strokeLinejoin="round"/><path d="M53 30 L42 12 M151 27 L164 8 M171 91 H194 M99 2 V-8" stroke={ink} strokeWidth="6" strokeLinecap="round"/>
</svg>;

const BrainLabel: React.FC<{top:number;left:number;width:number;children:React.ReactNode}> = ({top,left,width,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:'center',fontFamily:serif,fontWeight:900,color:'#55508b',fontSize:16,letterSpacing:.7,backgroundColor:'#fffaf8',border:'2px solid #55508b',borderRadius:18,padding:'3px 4px',boxSizing:'border-box'}}>{children}</div>;

const Cover: React.FC = () => <Brand>
  <div style={{position:'absolute',zIndex:5,top:206,left:64,width:458,height:346,overflow:'hidden',border:'1px solid rgba(35,31,28,.18)',boxShadow:'0 5px 16px rgba(30,27,24,.12)',background:'linear-gradient(135deg,#c6a78b,#856554)'}}><Img src={asset('blond-portrait.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain'}}/></div>
  <div style={{position:'absolute',zIndex:5,top:206,left:558,width:458,height:346,overflow:'hidden',border:'1px solid rgba(35,31,28,.18)',boxShadow:'0 5px 16px rgba(30,27,24,.12)',background:'linear-gradient(135deg,#c2b18b,#61503d)'}}><Img src={asset('dark-haired-portrait.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain'}}/></div>
  <Title top={604} left={30} width={1020} size={76} align="center" line={1.03}>HOW <span style={{color:red}}>DOPAMINE</span><br/>IS CHANGING<br/>YOUR FACE</Title>
  <Rule top={974} left={155} width={770}/>
  <DopamineMolecule/>
  <Copy top={1218} left={254} width={570} size={45} align="center" line={1.14}><i>ALMOST NOBODY<br/>TALKS ABOUT IT!</i></Copy>
  <Art name="brain-smile.png" top={1275} left={801} width={244} height={253}/><BrainLabel top={1370} left={855} width={150}>DOPAMINE</BrainLabel>
  <Swipe/>
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={264} width={760} size={82}>QUICK INSIGHT</Title><div style={{position:'absolute',zIndex:7,top:375,left:72,width:682,height:4,backgroundColor:ink}}/><Magnifier/>
  <Copy top={476} width={660} size={37} line={1.12}>DOPAMINE DOESN’T JUST<br/>AFFECT MOTIVATION</Copy>
  <Copy top={608} width={650} size={36} line={1.1}>IT CHANGES:<br/>EYE BEHAVIOUR<br/>FACIAL TENSION<br/>POSTURE<br/>EXPRESSION<br/>AND NERVOUS SYSTEM OUTPUT</Copy>
  <Copy top={1004} width={690} size={35} line={1.1}>THIS IS WHY PEOPLE CAN LOOK<br/>COMPLETELY DIFFERENT</Copy>
  <Copy top={1214} width={680} size={35} line={1.1}>DEPENDING ON THEIR<br/>MENTAL STATE</Copy>
  <Art name="brain-smile.png" top={498} left={790} width={250} height={210}/>
  <Art name="woman-earbuds.png" top={800} left={765} width={280} height={360}/>
  <Art name="brain-molecule.png" top={1270} left={807} width={230} height={222}/>
  <Swipe/>
</Brand>;

const EyeArea: React.FC = () => <Brand>
  <Title top={265} left={50} width={980} size={74}>EYE AREA CHANGES</Title>
  <Copy top={464} width={660} size={35} line={1.1}>ONE THING ALMOST NOBODY<br/>MENTIONS</Copy>
  <Copy top={578} width={630} size={35} line={1.1}>IS HOW DOPAMINE AFFECTS<br/>THE EYES DIRECTLY</Copy>
  <Copy top={704} width={640} size={34} line={1.1}>HIGHER DOPAMINE STATES ARE<br/>ASSOCIATED WITH:</Copy>
  <Art name="eyes-focused.png" top={760} left={718} width={330} height={132}/>
  <Art name="eyes-tired.png" top={898} left={718} width={330} height={132}/>
  <Copy top={845} width={620} size={34} line={1.1}>STRONGER EYE FOCUS<br/>LOWER BLINK RATE<br/>AND INCREASED OCULAR<br/>ENGAGEMENT</Copy>
  <Copy top={1070} width={640} size={34} line={1.1}>THIS SUBTLY CREATES:<br/>MORE INTENSE EYE CONTACT<br/>SHARPER EXPRESSION<br/>AND MORE “PRESENCE”</Copy>
  <Copy top={1390} width={865} size={34} line={1.1}>WHICH PEOPLE OFTEN<br/>INTERPRET AS ATTRACTIVENESS</Copy>
  <Swipe/>
</Brand>;

const FacialMuscles: React.FC = () => <Brand>
  <Title top={270} width={820} size={84}>FACIAL MUSCLES</Title>
  <Copy top={478} width={790} size={35} line={1.1}>DOPAMINE ALSO CHANGES BASELINE<br/>MUSCLE ACTIVATION</Copy>
  <Copy top={600} width={760} size={35} line={1.1}>LOW DOPAMINE STATES OFTEN CREATE:<br/>SLOWER EXPRESSION<br/>FLATTER AFFECT<br/>AND REDUCED FACIAL ENGAGEMENT</Copy>
  <Copy top={856} width={740} size={35} line={1.1}>WHILE HIGHER DOPAMINE STATES<br/>INCREASE MICRO-EXPRESSION<br/>ACTIVITY</Copy>
  <Copy top={1082} width={650} size={35} line={1.1}>ESPECIALLY AROUND:<br/>THE EYES<br/>BROWS<br/>AND MOUTH</Copy>
  <Copy top={1353} width={690} size={35} line={1.1}>THIS MAKES THE FACE LOOK<br/>MORE ALIVE INSTANTLY</Copy>
  <Art name="facial-muscles.png" top={968} left={782} width={253} height={515}/><Swipe/>
</Brand>;

const OutlinePosture: React.FC = () => <svg style={{position:'absolute',zIndex:6,top:252,right:42}} width="320" height="345" viewBox="0 0 320 345" aria-hidden="true">
  <g fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="84" cy="38" r="17"/><path d="M84 55 C73 72 72 110 80 138 L71 220 L58 293 L96 298 L101 221 L111 152 L123 220 L134 293 L169 298 L159 220 L153 145 L153 80 L133 61Z"/><path d="M48 135 V237 M48 135 L39 151 M48 135 L57 151 M48 237 L39 221 M48 237 L57 221"/>
    <circle cx="231" cy="38" r="17"/><path d="M231 55 C213 69 204 100 207 130 C210 158 231 171 238 195 L228 223 L211 289 L246 298 L267 220 L271 184 L284 220 L282 291 L316 296 L315 211 L293 169 L284 111 L271 64Z"/><path d="M233 74 L248 96 L260 120 L263 147" strokeDasharray="4 11"/>
  </g>
</svg>;
const Posture: React.FC = () => <Brand>
  <Title top={257} width={710} size={79}>POSTURE &amp;<br/>MOVEMENT</Title><OutlinePosture/>
  <Copy top={514} width={680} size={35}>ONE OVERLOOKED EFFECT<br/>IS MOVEMENT QUALITY</Copy>
  <Copy top={690} width={650} size={35} line={1.1}>HIGHER DOPAMINE STATES<br/>USUALLY IMPROVE:<br/>POSTURAL EXTENSION<br/>MOVEMENT SHARPNESS<br/>AND MOTOR OUTPUT EFFICIENCY</Copy>
  <Copy top={1003} width={690} size={34} line={1.1}>PEOPLE LITERALLY MOVE<br/>DIFFERENTLY</Copy>
  <Copy top={1162} width={690} size={34} line={1.1}>WHEN DOPAMINE SIGNALLING IS<br/>HIGHER</Copy>
  <Copy top={1324} width={690} size={34} line={1.1}>THIS CHANGES PERCEIVED<br/>ATTRACTIVENESS MASSIVELY</Copy>
  <Copy top={1490} width={690} size={33} line={1.1}>EVEN BEFORE FACIAL FEATURES<br/>ARE ANALYSED</Copy>
  <Art name="posture-slouched.png" top={817} left={790} width={138} height={430}/><Art name="posture-upright.png" top={817} left={921} width={138} height={430}/><Swipe/>
</Brand>;

const CortisolGauge: React.FC = () => <svg style={{position:'absolute',zIndex:6,top:612,right:20}} width="300" height="300" viewBox="0 0 365 350" aria-label="Cortisol gauge">
  <path d="M35 250 A145 145 0 0 1 330 250" fill="none" stroke="#dad7d1" strokeWidth="46"/>
  <path d="M35 250 A145 145 0 0 1 75 150" fill="none" stroke="#26b56a" strokeWidth="42"/>
  <path d="M82 138 A145 145 0 0 1 147 108" fill="none" stroke="#72c936" strokeWidth="42"/>
  <path d="M155 106 A145 145 0 0 1 216 109" fill="none" stroke="#e0c62c" strokeWidth="42"/>
  <path d="M225 115 A145 145 0 0 1 286 157" fill="none" stroke="#f18b28" strokeWidth="42"/>
  <path d="M294 167 A145 145 0 0 1 330 250" fill="none" stroke="#e94437" strokeWidth="42"/>
  <text x="32" y="284" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" fill="#2389ae" transform="rotate(-78 32 284)">LOW</text>
  <text x="300" y="280" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" fill="#d94437" transform="rotate(77 300 280)">HIGH</text>
  <path d="M183 244 L242 135" stroke="#4e5964" strokeWidth="13" strokeLinecap="round"/><circle cx="183" cy="244" r="20" fill="#4e5964"/><text x="183" y="325" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="36" fontWeight="800" fill="#e74e43">CORTISOL</text>
</svg>;
const StressDrive: React.FC = () => <Brand>
  <Title top={265} width={820} size={82}>STRESS &amp; DRIVE</Title>
  <Copy top={470} width={690} size={35}>THIS IS ALSO WHY PURPOSE<br/>MATTERS PHYSICALLY</Copy>
  <Copy top={603} width={700} size={35} line={1.1}>HEALTHY DOPAMINE STATES<br/>USUALLY COME FROM:<br/>PROGRESS<br/>NOVELTY<br/>ACHIEVEMENT<br/>AND ANTICIPATION</Copy>
  <Copy top={947} width={690} size={35}>NOT JUST STIMULATION</Copy>
  <Copy top={1047} width={690} size={35}>CONSTANT CHEAP DOPAMINE</Copy>
  <Copy top={1134} width={690} size={35}>LIKE ENDLESS SCROLLING</Copy>
  <Copy top={1224} width={690} size={34} line={1.1}>OFTEN CREATES THE OPPOSITE<br/>EFFECT OVER TIME:</Copy>
  <Copy top={1380} width={690} size={34} line={1.1}>FLATTER EXPRESSION<br/>LOWER MOTIVATION<br/>AND DULLER EYE APPEARANCE</Copy>
  <CortisolGauge/><Swipe/>
</Brand>;

const SunriseScene: React.FC = () => <div style={{position:'absolute',zIndex:4,top:480,left:710,width:332,height:274,overflow:'hidden',border:'1px solid rgba(35,31,28,.2)',boxShadow:'0 5px 16px rgba(30,27,24,.12)',background:'linear-gradient(180deg,#f5d28e 0%,#fff2cf 46%,#98b965 47%,#657f40 100%)'}}>
  <div style={{position:'absolute',top:30,left:70,width:125,height:125,borderRadius:'50%',background:'radial-gradient(circle,#fffbdc 0%,#ffdc7a 60%,rgba(255,194,80,0) 100%)'}}/>
  <svg style={{position:'absolute',inset:0,width:'100%',height:'100%'}} viewBox="0 0 332 274" aria-hidden="true"><path d="M0 190 Q55 150 112 185 T220 175 T332 181 V274 H0Z" fill="#76954e"/><path d="M0 214 Q84 170 160 213 T332 198 V274 H0Z" fill="#5c763b"/><g fill="#445a32"><path d="M25 190 L37 87 L49 190Z M282 184 L296 70 L310 184Z M71 188 L81 122 L93 188Z"/></g></svg>
  <Art name="sunrise-woman.png" top={0} left={46} width={244} height={273}/>
</div>;
const SunIcon: React.FC = () => <svg style={{position:'absolute',zIndex:6,top:1030,right:65}} width="255" height="250" viewBox="0 0 255 250" aria-hidden="true">
  <g stroke="#f5bb24" strokeWidth="15" strokeLinecap="round"><path d="M127 14 V38 M43 48 L60 66 M15 127 H39 M52 215 L68 197 M202 214 L186 196 M239 127 H215 M203 47 L187 64"/></g><circle cx="127" cy="128" r="78" fill="#ffd84c"/><circle cx="99" cy="118" r="7" fill="#ed7850"/><circle cx="157" cy="118" r="7" fill="#ed7850"/><path d="M101 146 Q127 169 154 146" fill="none" stroke="#926528" strokeWidth="6" strokeLinecap="round"/>
</svg>;
const LightExposure: React.FC = () => <Brand>
  <Title top={270} left={55} width={970} size={74}>LIGHT EXPOSURE</Title>
  <Copy top={483} width={660} size={35} line={1.1}>SUNLIGHT STRONGLY<br/>INFLUENCES DOPAMINE<br/>PRODUCTION TOO</Copy>
  <Copy top={680} width={650} size={35} line={1.1}>ESPECIALLY MORNING LIGHT<br/>EXPOSURE</Copy>
  <SunriseScene/>
  <Copy top={840} width={660} size={35} line={1.1}>LOW SUNLIGHT<br/>ENVIRONMENTS DISRUPT:<br/>DOPAMINE RHYTHMS<br/>CIRCADIAN TIMING<br/>AND RETINAL SIGNALLING</Copy>
  <Copy top={1191} width={660} size={35}>WHICH SUBTLY AFFECTS:</Copy>
  <Copy top={1280} width={670} size={34} line={1.1}>ENERGY<br/>EXPRESSION<br/>AND EVEN EYE APPEARANCE<br/>THROUGHOUT THE DAY</Copy>
  <SunIcon/><Swipe/>
</Brand>;

const Checklist: React.FC = () => <div style={{position:'absolute',zIndex:7,top:210,right:70,width:235,height:300,borderRadius:18,border:'6px solid #292826',backgroundColor:'#f8f5ed',boxShadow:'6px 6px 0 #75c5d0',padding:'18px 19px',boxSizing:'border-box'}}>{['#e94b45','#60b884','#5488c4','#e2bd40'].map((c,i)=><div key={i} style={{display:'flex',alignItems:'center',height:58,borderBottom:'3px solid #292826',gap:15}}><div style={{width:39,height:39,backgroundColor:c,border:'4px solid #292826',borderRadius:5,display:'flex',alignItems:'center',justifyContent:'center',fontSize:27,fontWeight:900,color:'#292826'}}>✓</div><div style={{height:5,width:118,backgroundColor:'#292826'}}/></div>)}</div>;
const Summary: React.FC = () => <Brand>
  <Title top={250} width={600} size={94}>SUMMARY</Title><Checklist/><Title top={610} width={970} size={74}>WHAT TO DO:</Title>
  <Copy top={770} width={965} size={37} line={1.1}>• GET MORE MORNING SUNLIGHT<br/><br/>• REDUCE CONSTANT OVERSTIMULATION<br/><br/>• PURSUE DIFFICULT GOALS<br/>  CONSISTENTLY<br/><br/>• IMPROVE SLEEP AND CIRCADIAN<br/>  RHYTHM<br/><br/>• STOP RELYING ON INSTANT<br/>  DOPAMINE CONSTANTLY</Copy><Swipe/>
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position:'absolute',zIndex:7,top:1290,left:435,width:210,height:205,borderRadius:40,backgroundColor:'#fffdf8',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:152,height:168,objectFit:'contain'}}/></div>
  <Copy top={1522} left={45} width={990} size={42} align="center" line={1.12}>DOWNLOAD<br/><span style={{fontSize:50,color:red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={394} left={90} width={900} size={47} align="center" line={1.16}>YOUR FACE REFLECTS<br/><br/>YOUR NEUROLOGICAL<br/>STATE<br/><br/>FAR MORE THAN<br/>PEOPLE REALISE<br/><br/>HIGH DOPAMINE<br/>STATES<br/><br/>DON’T JUST CHANGE<br/>HOW YOU FEEL</Copy><AppCTA/>
</Brand>;

export const PotentialAIDopamineFaceCarousel106: React.FC = () => {
  const frame=useCurrentFrame();
  const slides=[Cover,QuickInsight,EyeArea,FacialMuscles,Posture,StressDrive,LightExposure,Summary,Closing];
  const Slide=slides[frame]??Cover;
  return <Slide/>;
};
