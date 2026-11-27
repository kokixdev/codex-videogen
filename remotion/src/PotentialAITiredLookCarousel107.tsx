import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink='#292826'; const red='#e43d40'; const grey='#77736c'; const serif='Georgia, "Times New Roman", serif';
const asset=(name:string)=>staticFile(`potential-ai-post107/${name}`);
const Paper:React.FC<{children:React.ReactNode}>=({children})=><AbsoluteFill style={{overflow:'hidden',backgroundColor:'#f3f0e9',color:ink}}><Img src={asset('crumpled-paper.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/><AbsoluteFill style={{backgroundColor:'rgba(255,253,248,.08)'}}/>{children}</AbsoluteFill>;
const Header:React.FC=()=> <div style={{position:'absolute',zIndex:20,top:88,left:62,right:62,display:'flex',justifyContent:'space-between',color:grey,fontFamily:serif,fontSize:23,lineHeight:1.06,fontWeight:900,letterSpacing:1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign:'right'}}>POTENTIAL AI</span></div>;
const Footer:React.FC=()=> <div style={{position:'absolute',zIndex:20,top:1823,left:0,right:0,textAlign:'center',color:'#817c73',fontFamily:serif,fontSize:20,fontWeight:900,letterSpacing:2}}>POTENTIAL AI</div>;
const Brand:React.FC<{children:React.ReactNode}>=({children})=><Paper><Header/>{children}<Footer/></Paper>;
const Title:React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center';line?:number;children:React.ReactNode}>=({top,left=70,width=940,size=76,align='left',line=1.04,children})=><div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color:ink,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:900,letterSpacing:1.1}}>{children}</div>;
const Copy:React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center';line?:number;color?:string;weight?:number;children:React.ReactNode}>=({top,left=72,width=930,size=36,align='left',line=1.12,color=ink,weight=900,children})=><div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:weight,letterSpacing:.15}}>{children}</div>;
const Art:React.FC<{name:string;top:number;left:number;width:number;height:number;fit?:'contain'|'cover';z?:number}>=({name,top,left,width,height,fit='contain',z=6})=><Img src={asset(name)} style={{position:'absolute',zIndex:z,top,left,width,height,objectFit:fit,objectPosition:'center'}}/>;
const Swipe:React.FC=()=> <div style={{position:'absolute',zIndex:18,top:1705,left:0,right:0,display:'flex',alignItems:'center',justifyContent:'center',gap:22,color:ink,fontFamily:serif,fontSize:32,fontWeight:900,fontStyle:'italic',letterSpacing:1}}>SLIDE TO LEARN<svg width="88" height="42" viewBox="0 0 88 42" aria-hidden="true"><path d="M4 21 H74 M57 5 L75 21 L57 37" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></svg></div>;
const Rule:React.FC<{top:number;left:number;width:number}>=({top,left,width})=><div style={{position:'absolute',zIndex:7,top,left,width,height:5,backgroundColor:ink}}><div style={{position:'absolute',top:-7,left:'calc(50% - 9px)',width:19,height:19,borderRadius:'50%',backgroundColor:ink}}/></div>;

const EyeIcon:React.FC=()=> <svg style={{position:'absolute',zIndex:6,left:36,top:1465}} width="190" height="130" viewBox="0 0 190 130" aria-hidden="true"><path d="M10 67 Q95 -8 180 67 Q95 142 10 67Z" fill="none" stroke={ink} strokeWidth="8"/><circle cx="95" cy="67" r="33" fill="none" stroke={ink} strokeWidth="8"/><circle cx="95" cy="67" r="16" fill={ink}/><path d="M54 22 L44 7 M95 11 V0 M136 22 L147 7" stroke={ink} strokeWidth="7" strokeLinecap="round"/></svg>;
const GooglyEyes:React.FC=()=> <svg style={{position:'absolute',zIndex:6,right:26,top:1470}} width="190" height="135" viewBox="0 0 190 135" aria-hidden="true"><ellipse cx="55" cy="67" rx="46" ry="61" fill="#fff" stroke="#d4d1cc" strokeWidth="5"/><ellipse cx="145" cy="67" rx="43" ry="61" fill="#fff" stroke="#d4d1cc" strokeWidth="5"/><circle cx="62" cy="73" r="29" fill="#9c5c1a"/><circle cx="151" cy="73" r="28" fill="#9c5c1a"/><circle cx="62" cy="73" r="16" fill="#171515"/><circle cx="151" cy="73" r="16" fill="#171515"/><circle cx="51" cy="61" r="7" fill="#fff"/><circle cx="140" cy="61" r="7" fill="#fff"/></svg>;
const Magnifier:React.FC=()=> <svg style={{position:'absolute',zIndex:7,top:247,right:30}} width="225" height="240" viewBox="0 0 225 240" aria-hidden="true"><circle cx="95" cy="95" r="69" fill="#d9f2f3" stroke={ink} strokeWidth="8"/><path d="M75 114 C55 91 59 56 86 42 C111 28 137 45 138 73 C139 95 127 106 117 117 L117 137 L81 137Z" fill="#ffd13a" stroke={ink} strokeWidth="7" strokeLinejoin="round"/><path d="M77 81 H93 L101 62 L109 98 L120 76 H139" fill="none" stroke="#278fa8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d="M82 146 H116 M86 158 H112" stroke={ink} strokeWidth="6" strokeLinecap="round"/><path d="M142 139 L210 207 L190 227 L124 159" fill="#ad754c" stroke={ink} strokeWidth="7" strokeLinejoin="round"/><path d="M50 29 L39 11 M149 26 L162 8 M169 95 H191 M96 3 V-8" stroke={ink} strokeWidth="6" strokeLinecap="round"/></svg>;
const LungsIcon:React.FC=()=> <svg style={{position:'absolute',zIndex:6,top:245,right:50}} width="300" height="290" viewBox="0 0 300 290" aria-label="Breathing mechanics illustration"><g fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d="M150 25 C130 25 118 39 118 60 V104 M150 25 C170 25 182 39 182 60 V104 M118 65 C98 60 89 80 83 105 L52 129 M182 65 C202 60 211 80 217 105 L248 129 M150 104 L150 151 M150 151 C119 115 95 142 92 191 C89 229 109 246 131 232 C145 223 146 192 150 167 C154 192 155 223 169 232 C191 246 211 229 208 191 C205 142 181 115 150 151Z"/></g><path d="M4 110 H52 M4 110 L23 92 M4 110 L23 128" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const Cover:React.FC=()=> <Brand>
  <div style={{position:'absolute',zIndex:5,top:206,left:62,width:460,height:355,overflow:'hidden',border:'1px solid rgba(35,31,28,.18)',boxShadow:'0 5px 16px rgba(30,27,24,.12)',background:'linear-gradient(135deg,#858b89,#dadbd7)'}}><Img src={asset('tired-man.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain'}}/></div>
  <div style={{position:'absolute',zIndex:5,top:206,left:558,width:460,height:355,overflow:'hidden',border:'1px solid rgba(35,31,28,.18)',boxShadow:'0 5px 16px rgba(30,27,24,.12)',background:'linear-gradient(135deg,#b9a17f,#654e3b)'}}><Img src={asset('rested-man.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain'}}/></div>
  <Title top={593} left={34} width={1012} size={76} align="center" line={1.02}>WHY SOME PEOPLE<br/>ALWAYS LOOK<br/><span style={{color:red}}>TIRED</span></Title>
  <Rule top={1010} left={162} width={756}/>
  <Copy top={1100} left={196} width={688} size={49} align="center" line={1.13}><i>EVEN WHEN FULLY<br/>RESTED!</i></Copy>
  <EyeIcon/><GooglyEyes/><Swipe/>
</Brand>;

const QuickInsight:React.FC=()=> <Brand>
  <Title top={260} width={760} size={82}>QUICK INSIGHT</Title><div style={{position:'absolute',zIndex:7,top:374,left:72,width:682,height:4,backgroundColor:ink}}/><Magnifier/>
  <Copy top={466} width={670} size={36}>A MAJOR PART OF EYE<br/>ATTRACTIVENESS</Copy>
  <Copy top={580} width={670} size={36}>COMES FROM LOWER<br/>EYELID SUPPORT</Copy>
  <Copy top={698} width={670} size={35}>THE AREA UNDERNEATH<br/>THE EYE</Copy>
  <Copy top={819} width={670} size={35} line={1.1}>IS SUPPORTED BY:<br/>MIDFACE STRUCTURE<br/>FAT DISTRIBUTION<br/>ORBICULARIS MUSCLE TONE<br/>AND SKIN THICKNESS</Copy>
  <Copy top={1187} width={670} size={35}>WHEN SUPPORT WEAKENS</Copy>
  <Copy top={1278} width={670} size={34} line={1.1}>THE EYES IMMEDIATELY<br/>LOOK MORE FATIGUED</Copy>
  <Art name="eye-cross-section.png" top={712} left={743} width={302} height={300}/>
  <div style={{position:'absolute',zIndex:7,top:1017,left:763,width:286,fontFamily:serif,fontSize:19,fontWeight:800,lineHeight:1.28,color:ink}}>TARSOLIGAMENT<br/>ORBITAL SEPTUM AND FAT<br/>BONY ORBITAL RIM<br/>ORBICULARIS OCULI MUSCLE<br/>SOOF</div>
  <Swipe/>
</Brand>;

const Sympathetic:React.FC=()=> <Brand>
  <Title top={245} width={700} size={76}>SYMPATHETIC<br/>TENSION</Title>
  <Copy top={480} width={690} size={35}>ONE MECHANISM ALMOST<br/>NOBODY TALKS ABOUT</Copy>
  <Copy top={606} width={690} size={35}>IS CHRONIC SYMPATHETIC<br/>ACTIVATION</Copy>
  <Copy top={737} width={680} size={35}>HIGH STRESS STATES<br/>INCREASE:</Copy>
  <Copy top={872} width={690} size={34} line={1.1}>ORBITAL MUSCLE TENSION<br/>VASOCONSTRICTION<br/>AND CORTISOL EXPOSURE<br/>TO THIN FACIAL TISSUE</Copy>
  <Copy top={1120} width={690} size={35}>OVER TIME</Copy>
  <Copy top={1200} width={690} size={34}>THE EYE AREA STARTS<br/>LOOKING TIGHTER</Copy>
  <Copy top={1375} width={690} size={34}>BUT MORE EXHAUSTED AT<br/>THE SAME TIME</Copy>
  <Art name="vascular-body.png" top={455} left={770} width={268} height={885}/><Swipe/>
</Brand>;

const Breathing:React.FC=()=> <Brand>
  <Title top={240} width={710} size={77}>BREATHING<br/>MECHANICS</Title><LungsIcon/>
  <Copy top={466} width={650} size={35} line={1.1}>BREATHING PATTERNS<br/>MATTER MORE THAN<br/>PEOPLE REALISE TOO</Copy>
  <Copy top={644} width={650} size={35}>CHRONIC MOUTH<br/>BREATHING CHANGES:</Copy>
  <Copy top={790} width={650} size={35} line={1.1}>TONGUE POSTURE<br/>HEAD POSITION<br/>AND CERVICAL MUSCLE<br/>RECRUITMENT</Copy>
  <Copy top={1058} width={650} size={35}>THIS SUBTLY ALTERS:</Copy>
  <Copy top={1152} width={640} size={34} line={1.1}>MIDFACE POSITIONING<br/>EYE POSTURE<br/>AND TENSION AROUND<br/>THE ORBIT</Copy>
  <Copy top={1426} width={650} size={34}>ESPECIALLY OVER LONG<br/>PERIODS</Copy>
  <div style={{position:'absolute',zIndex:4,top:738,left:730,width:330,height:410,boxSizing:'border-box',background:'rgba(250,248,242,.94)',border:'2px solid rgba(41,40,38,.22)',boxShadow:'0 6px 16px rgba(35,31,28,.08)'}}/>
  <Art name="inhale-diagram.png" top={753} left={744} width={148} height={205}/><Art name="exhale-diagram.png" top={753} left={900} width={148} height={205}/>
  <div style={{position:'absolute',zIndex:8,top:959,left:738,width:160,textAlign:'center',fontFamily:serif,fontSize:20,fontWeight:900,color:'#7b4d45',lineHeight:1.12}}>INHALE<br/>CHEST EXPANDS<br/>LUNG<br/>DIAPHRAGM<br/>CONTRACTS</div>
  <div style={{position:'absolute',zIndex:8,top:959,left:894,width:160,textAlign:'center',fontFamily:serif,fontSize:20,fontWeight:900,color:'#7b4d45',lineHeight:1.12}}>EXHALE<br/>CHEST CONTRACTS<br/>DIAPHRAGM<br/>RELAXES</div>
  <Swipe/>
</Brand>;

const SleepVascularity:React.FC=()=> <Brand>
  <Title top={250} width={800} size={78}>SLEEP &amp;<br/>VASCULARITY</Title>
  <Copy top={476} width={690} size={35}>SLEEP AFFECTS THE EYE AREA<br/>DISPROPORTIONATELY</Copy>
  <Copy top={606} width={690} size={35}>BECAUSE THE TISSUE<br/>UNDERNEATH THE EYES</Copy>
  <Copy top={740} width={690} size={35}>IS EXTREMELY THIN AND<br/>VASCULAR</Copy>
  <Copy top={864} width={680} size={35}>EVEN SMALL CHANGES IN:</Copy>
  <Copy top={951} width={690} size={34} line={1.1}>CIRCULATION<br/>FLUID RETENTION<br/>OR INFLAMMATORY SIGNALLING</Copy>
  <Copy top={1164} width={690} size={35}>BECOME VISIBLE THERE FIRST</Copy>
  <Copy top={1263} width={690} size={34}>THAT’S WHY POOR SLEEP<br/>INSTANTLY SHOWS IN THE EYES</Copy>
  <Art name="sleeping-person.png" top={673} left={769} width={272} height={570}/><Swipe/>
</Brand>;

const SunriseTile:React.FC=()=> <div style={{position:'absolute',zIndex:5,top:560,left:710,width:335,height:260,overflow:'hidden',border:'1px solid rgba(35,31,28,.18)',boxShadow:'0 5px 16px rgba(30,27,24,.12)',background:'linear-gradient(180deg,#f2b778 0%,#ffdba3 38%,#fff1cf 65%,#bca26e 100%)'}}><div style={{position:'absolute',top:38,left:70,width:190,height:150,borderRadius:'50%',background:'radial-gradient(circle,#fff9dc 0%,rgba(255,230,176,.8) 40%,rgba(255,215,156,0) 76%)'}}/><svg style={{position:'absolute',inset:0,width:'100%',height:'100%'}} viewBox="0 0 335 260" aria-hidden="true"><path d="M0 204 Q66 168 134 198 T335 190 V260 H0Z" fill="#78825b"/><path d="M0 226 Q82 188 176 222 T335 214 V260 H0Z" fill="#5d7147"/><g fill="#4c6240"><path d="M31 214 L40 157 L48 214Z M274 205 L284 142 L294 205Z M109 216 L116 172 L124 216Z"/></g><g fill="#fff6d8"><path d="M65 60 q4 -8 14 0 q-10 -2 -14 0 M227 83 q5 -7 15 0 q-9 -2 -15 0 M185 44 q5 -7 14 0 q-9 -2 -14 0"/></g></svg></div>;
const LightExposure:React.FC=()=> <Brand>
  <Title top={260} width={840} size={82}>LIGHT EXPOSURE</Title>
  <Copy top={476} width={670} size={35}>ANOTHER OVERLOOKED FACTOR<br/>IS SUNLIGHT EXPOSURE</Copy>
  <Copy top={626} width={650} size={35}>NATURAL LIGHT HELPS<br/>REGULATE:</Copy>
  <Copy top={754} width={680} size={35} line={1.1}>DOPAMINE<br/>CIRCADIAN RHYTHM<br/>COLLAGEN PRODUCTION<br/>AND MITOCHONDRIAL ACTIVITY</Copy>
  <Copy top={1052} width={680} size={35}>LOW SUNLIGHT EXPOSURE<br/>OVER TIME</Copy>
  <Copy top={1178} width={680} size={35}>OFTEN CREATES DULLER SKIN<br/>TONE</Copy>
  <Copy top={1304} width={680} size={34}>AND WEAKER LOOKING SUPPORT<br/>AROUND THE EYES</Copy>
  <SunriseTile/><Swipe/>
</Brand>;

const Checklist:React.FC=()=> <div style={{position:'absolute',zIndex:7,top:211,right:70,width:235,height:300,borderRadius:18,border:'6px solid #292826',backgroundColor:'#f8f5ed',boxShadow:'6px 6px 0 #75c5d0',padding:'18px 19px',boxSizing:'border-box'}}>{['#e94b45','#60b884','#5488c4','#e2bd40'].map((c,i)=><div key={i} style={{display:'flex',alignItems:'center',height:58,borderBottom:'3px solid #292826',gap:15}}><div style={{width:39,height:39,backgroundColor:c,border:'4px solid #292826',borderRadius:5,display:'flex',alignItems:'center',justifyContent:'center',fontSize:27,fontWeight:900,color:'#292826'}}>✓</div><div style={{height:5,width:118,backgroundColor:'#292826'}}/></div>)}</div>;
const Summary:React.FC=()=> <Brand><Title top={250} width={600} size={94}>SUMMARY</Title><Checklist/><Title top={610} width={970} size={74}>WHAT TO DO:</Title><Copy top={770} width={965} size={37} line={1.1}>• IMPROVE SLEEP QUALITY AND<br/>  CONSISTENCY<br/><br/>• REDUCE CHRONIC STRESS<br/>  LOAD<br/><br/>• OPTIMISE NASAL BREATHING<br/><br/>• GET MORE MORNING SUNLIGHT<br/><br/>• REDUCE EXCESSIVE SCREEN<br/>  STRAIN</Copy><Swipe/></Brand>;

const AppCTA:React.FC=()=> <><div style={{position:'absolute',zIndex:7,top:1290,left:435,width:210,height:205,borderRadius:40,backgroundColor:'#fffdf8',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:152,height:168,objectFit:'contain'}}/></div><Copy top={1522} left={45} width={990} size={42} align="center" line={1.12}>DOWNLOAD<br/><span style={{fontSize:50,color:red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy></>;
const Closing:React.FC=()=> <Brand><Copy top={548} left={90} width={900} size={50} align="center">THAT “TIRED LOOK”</Copy><Copy top={742} left={90} width={900} size={48} align="center" line={1.18}>USUALLY STARTS DEEPER<br/>THAN GENETICS ALONE</Copy><AppCTA/></Brand>;

export const PotentialAITiredLookCarousel107:React.FC=()=>{const frame=useCurrentFrame();const slides=[Cover,QuickInsight,Sympathetic,Breathing,SleepVascularity,LightExposure,Summary,Closing];const Slide=slides[frame]??Cover;return <Slide/>;};
