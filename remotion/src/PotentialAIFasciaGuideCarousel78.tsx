import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#282725';
const red = '#cf3437';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post78/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.12)'}} />
  {children}
</AbsoluteFill>;

const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 118, left: 72, right: 72, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.08, fontWeight: 800, letterSpacing: 1.6}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1840, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 23, fontWeight: 800, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1737, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 34, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1.3}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 48}}>⟶</span></div>;
const Title: React.FC<{top: number; left?: number; width?: number; size: number; align?: 'left' | 'center' | 'right'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 70, width = 940, size, align = 'left', line = 1.08, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.7}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center' | 'right'; line?: number; color?: string; italic?: boolean; children: React.ReactNode}> = ({top, left = 72, width = 936, size = 35, align = 'left', line = 1.22, color = ink, italic = false, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 800, letterSpacing: 1.05, fontStyle: italic ? 'italic' : 'normal'}}>{children}</div>;
const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 5}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;

const Bulb: React.FC = () => <svg viewBox="0 0 220 230" style={{position: 'absolute', zIndex: 5, top: 255, right: 48, width: 230, height: 240}} fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="94" cy="91" r="60" fill="#ffd642"/><path d="M70 104c0-27 48-27 48 0 0 13-8 18-9 28H79c-1-10-9-15-9-28Z" fill="#fffef9"/><path d="M83 143h32M87 160h24M48 33l-18-17M140 32l18-18M28 88H7M179 88h23M52 166l-14 16"/><circle cx="83" cy="83" r="4" fill={ink} stroke="none"/><circle cx="107" cy="83" r="4" fill={ink} stroke="none"/><path d="M82 104h26"/>
</svg>;
const Footsteps: React.FC = () => <svg viewBox="0 0 260 260" style={{position: 'absolute', zIndex: 5, top: 255, right: 70, width: 210, height: 230}} fill={ink}>
  <g transform="rotate(-24 72 194)"><ellipse cx="72" cy="190" rx="25" ry="43"/><circle cx="44" cy="144" r="9"/><circle cx="59" cy="132" r="10"/><circle cx="77" cy="129" r="10"/><circle cx="95" cy="135" r="8"/><circle cx="107" cy="148" r="7"/></g>
  <g transform="rotate(24 178 90)"><ellipse cx="178" cy="88" rx="25" ry="43"/><circle cx="150" cy="42" r="9"/><circle cx="165" cy="30" r="10"/><circle cx="183" cy="27" r="10"/><circle cx="201" cy="33" r="8"/><circle cx="213" cy="46" r="7"/></g>
  <g transform="rotate(-24 119 147)"><ellipse cx="119" cy="145" rx="24" ry="40"/><circle cx="92" cy="103" r="8"/><circle cx="106" cy="91" r="9"/><circle cx="123" cy="88" r="9"/><circle cx="139" cy="94" r="7"/><circle cx="150" cy="106" r="6"/></g>
</svg>;
const Checklist: React.FC = () => <svg viewBox="0 0 260 300" style={{position: 'absolute', zIndex: 5, top: 235, right: 55, width: 275, height: 315}} fill="none" stroke="#332d29" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round">
  <rect x="30" y="18" width="200" height="260" rx="24" fill="#b8e5dd"/><rect x="50" y="38" width="160" height="220" rx="12" fill="#fffaf0"/>
  <rect x="68" y="64" width="37" height="37" rx="4" fill="#e86a6e"/><path d="m76 81 10 10 18-22M121 81h68"/><rect x="68" y="119" width="37" height="37" rx="4" fill="#7fc59a"/><path d="m76 136 10 10 18-22M121 136h68"/><rect x="68" y="174" width="37" height="37" rx="4" fill="#7fa8df"/><path d="m76 191 10 10 18-22M121 191h68"/>
</svg>;
const FoamRoller: React.FC = () => <svg viewBox="0 0 390 180" style={{position:'absolute',zIndex:5,top:1400,right:70,width:380,height:190}} fill="none" stroke="#087e77" strokeWidth="5" strokeLinejoin="round"><path d="M34 55 285 22l66 28-258 38Z" fill="#0da69b"/><path d="m93 99 258-49v58L93 156Z" fill="#13b3a7"/><path d="M34 55v60l59 41V99Z" fill="#087e77"/><path d="m113 88 42 44m-3-51 42 43m-2-51 42 43m-2-51 42 43" stroke="#6be0d2" strokeWidth="5"/></svg>;
const AppCTA: React.FC = () => <>
  <div style={{position:'absolute',zIndex:6,top:1375,left:420,width:240,height:240,borderRadius:48,background:'#fffdf8',border:'2px solid rgba(35,31,28,.08)',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:170,height:200,objectFit:'contain'}} /></div>
  <Copy top={1635} left={40} width={1000} size={39} line={1.05} align="center">DOWNLOAD<br/><span style={{fontSize:62,color:red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Pic name="feet-towel.png" top={255} left={24} width={322} height={395}/>
  <Pic name="gua-sha.png" top={220} left={340} width={378} height={415}/>
  <Pic name="fascia-man-front.png" top={195} left={800} width={235} height={440}/>
  <Pic name="walking-feet.png" top={1280} left={32} width={310} height={365}/>
  <Pic name="tennis-ball.png" top={1370} left={365} width={245} height={260}/>
  <Pic name="foam-rolling.png" top={1315} left={620} width={430} height={310}/>
  <Title top={655} left={55} width={970} size={96} align="center" line={1.18}>THE ULTIMATE<br/><span style={{color:red}}>FASCIA</span><br/>GUIDE</Title>
  <Swipe/><Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/><Title top={260} size={79} width={760}>QUICK INSIGHT</Title><div style={{position:'absolute',zIndex:8,top:355,left:72,width:680,height:5,background:ink}}/><Bulb/>
  <Copy top={480} width={580} size={37}>MOST PEOPLE TRAIN MUSCLES<br/>BUT IGNORE FASCIA</Copy>
  <Copy top={690} width={620} size={34}>FASCIA IS THE CONNECTIVE TISSUE NETWORK THAT SURROUNDS:</Copy>
  <Copy top={955} width={400} size={36}>MUSCLES<br/>ORGANS<br/>NERVES<br/>AND JOINTS</Copy>
  <Pic name="fascia-close.png" top={875} left={500} width={500} height={385}/>
  <Copy top={1300} width={800} size={37}>THINK OF IT LIKE THE BODY’S TENSION SUIT</Copy>
  <Pic name="fascia-man-front.png" top={1285} left={780} width={230} height={390}/>
  <Copy top={1455} width={700} size={34}>WHEN IT BECOMES RESTRICTED<br/>MOVEMENT AND POSTURE CHANGE</Copy>
  <Swipe/><Footer/>
</Paper>;

const WhyFascia: React.FC = () => <Paper><Header/><Title top={255} width={895} size={80} line={1.12}>WHY FASCIA<br/>MATTERS FOR<br/>LOOKSMAXXING</Title>
  <Pic name="fascia-man-back.png" top={590} left={690} width={330} height={950}/>
  <Copy top={625} width={585} size={37}>FASCIA INFLUENCES APPEARANCE</Copy>
  <Copy top={810} width={585} size={37}>TENSION PATTERNS CAN AFFECT:</Copy>
  <Copy top={1015} width={585} size={36}>POSTURE<br/>SHOULDER POSITION<br/>HEAD POSITION<br/>AND FACIAL TENSION</Copy>
  <Copy top={1330} width={585} size={36}>THIS IS WHY SOME PEOPLE LOOK STIFF</Copy>
  <Copy top={1485} width={585} size={36}>EVEN WHEN THEY’RE LEAN</Copy>
  <Swipe/><Footer/>
</Paper>;

const ConnectionFace: React.FC = () => <Paper><Header/><Title top={270} width={850} size={82}>THE CONNECTION<br/>TO THE FACE</Title>
  <Pic name="face-muscles.png" top={650} left={675} width={365} height={700}/>
  <Copy top={600} width={600} size={36}>FACIAL MUSCLES ARE CONNECTED</Copy>
  <Copy top={760} width={600} size={36}>TO LARGER FASCIAL CHAINS THROUGHOUT THE BODY</Copy>
  <Copy top={960} width={600} size={36}>CHRONIC TENSION CAN CONTRIBUTE TO:</Copy>
  <Copy top={1150} width={600} size={35}>JAW CLENCHING<br/>TIGHT MASSETERS<br/>FOREHEAD TENSION<br/>AND TIRED-LOOKING EYES</Copy>
  <Copy top={1480} width={900} size={36}>MANY PEOPLE CARRY STRESS<br/>DIRECTLY IN THEIR FACE<br/>WITHOUT REALISING IT</Copy>
  <Swipe/><Footer/>
</Paper>;

const ModernTight: React.FC = () => <Paper><Header/><Title top={260} width={900} size={79} line={1.08}>WHY MODERN<br/>PEOPLE ARE<br/>SO TIGHT</Title>
  <Pic name="office-worker.png" top={600} left={630} width={405} height={365}/>
  <Pic name="seated-man.png" top={1115} left={705} width={330} height={470}/>
  <Copy top={640} width={595} size={35}>HUMANS EVOLVED MOVING CONSTANTLY</Copy>
  <Copy top={845} width={560} size={35}>MODERN LIFESTYLES INVOLVE:</Copy>
  <Copy top={1010} width={560} size={35}>CHAIRS<br/>CARS<br/>DESKS<br/>AND SCREENS</Copy>
  <Copy top={1350} width={600} size={34}>LONG PERIODS IN FIXED POSITIONS CAUSE FASCIA TO ADAPT</Copy>
  <Copy top={1535} width={600} size={34}>MAKING MOVEMENT LESS EFFICIENT OVER TIME</Copy>
  <Swipe/><Footer/>
</Paper>;

const FoamRolling: React.FC = () => <Paper><Header/><Title top={260} width={930} size={77} line={1.12}>FASCIA RELEASE -<br/>FOAM ROLLING</Title>
  <Pic name="foam-rolling.png" top={540} left={635} width={400} height={310}/>
  <Copy top={565} width={500} size={36}>ONE OF THE SIMPLEST METHODS</Copy>
  <Copy top={755} width={500} size={36}>IS FOAM ROLLING</Copy>
  <Copy top={930} width={500} size={36}>THIS MAY HELP:</Copy>
  <Copy top={1080} width={936} size={34}>TEMPORARILY REDUCE TENSION<br/>IMPROVE RANGE OF MOTION<br/>AND INCREASE BODY AWARENESS</Copy>
  <Copy top={1270} width={580} size={34}>THE EFFECT ISN’T PERMANENT</Copy>
  <Copy top={1420} width={530} size={34}>BUT IT CAN IMPROVE MOVEMENT QUALITY</Copy>
  <FoamRoller/><Swipe/><Footer/>
</Paper>;

const LoadedStretching: React.FC = () => <Paper><Header/><Title top={265} width={760} size={83}>LOADED<br/>STRETCHING</Title>
  <Pic name="loaded-pushup.png" top={280} left={760} width={285} height={260}/>
  <Pic name="weighted-stretch.png" top={940} left={680} width={340} height={610}/>
  <Copy top={585} width={600} size={35}>A MORE POWERFUL METHOD</Copy>
  <Copy top={740} width={600} size={35}>IS LOADED STRETCHING</Copy>
  <Copy top={900} width={595} size={34}>THIS INVOLVES STRENGTHENING MUSCLES WHILE THEY’RE LENGTHENED</Copy>
  <Copy top={1180} width={585} size={34}>MANY COACHES BELIEVE THIS CREATES</Copy>
  <Copy top={1350} width={585} size={34}>BETTER LONG-TERM TISSUE ADAPTATION</Copy>
  <Copy top={1530} width={585} size={34}>THAN PASSIVE STRETCHING ALONE</Copy>
  <Swipe/><Footer/>
</Paper>;

const Hanging: React.FC = () => <Paper><Header/><Title top={275} size={90}>HANGING</Title>
  <Pic name="hanging-bw.png" top={650} left={690} width={350} height={920}/>
  <Copy top={555} width={590} size={36}>ONE UNDERRATED EXERCISE</Copy>
  <Copy top={700} width={590} size={36}>IS SIMPLY HANGING FROM A BAR</Copy>
  <Copy top={875} width={590} size={35}>HANGING CAN HELP RESTORE MOVEMENT THROUGH:</Copy>
  <Copy top={1085} width={590} size={35}>THE SHOULDERS<br/>SPINE<br/>RIBCAGE<br/>AND UPPER BODY FASCIA</Copy>
  <Copy top={1420} width={600} size={35}>MOST PEOPLE FEEL IMMEDIATE RELIEF</Copy>
  <Copy top={1545} width={590} size={34}>BECAUSE MODERN LIFE RARELY PLACES US OVERHEAD</Copy>
  <Swipe/><Footer/>
</Paper>;

const Walking: React.FC = () => <Paper><Header/><Title top={270} size={88}>WALKING</Title><Footsteps/>
  <Pic name="walking-feet.png" top={730} left={610} width={425} height={560}/>
  <Copy top={535} width={590} size={36}>THE BEST FASCIA EXERCISE</Copy>
  <Copy top={685} width={590} size={36}>MIGHT BE WALKING</Copy>
  <Copy top={880} width={580} size={35}>WALKING CREATES RHYTHMIC LOADING THROUGH:</Copy>
  <Copy top={1085} width={575} size={35}>FEET<br/>HIPS<br/>SPINE<br/>AND SHOULDERS</Copy>
  <Copy top={1375} width={600} size={34}>WHICH CONTINUOUSLY TRAINS FASCIAL ELASTICITY</Copy>
  <Copy top={1540} width={600} size={35}>THE BODY WAS DESIGNED FOR THIS</Copy>
  <Swipe/><Footer/>
</Paper>;

const Hydration: React.FC = () => <Paper><Header/><Title top={270} size={88}>HYDRATION</Title>
  <Pic name="water-glass.png" top={630} left={720} width={270} height={420}/>
  <Pic name="drinking-man.png" top={1130} left={650} width={390} height={560}/>
  <Copy top={570} width={620} size={36}>FASCIA CONTAINS A HUGE AMOUNT OF WATER</Copy>
  <Copy top={790} width={600} size={35}>POOR HYDRATION CAN MAKE TISSUE</Copy>
  <Copy top={965} width={600} size={35}>FEEL STIFFER AND LESS ELASTIC</Copy>
  <Copy top={1150} width={600} size={35}>THIS IS ONE REASON</Copy>
  <Copy top={1305} width={600} size={35}>HYDRATION AFFECTS MOVEMENT QUALITY</Copy>
  <Copy top={1500} width={600} size={35}>MORE THAN PEOPLE REALISE</Copy>
  <Swipe/><Footer/>
</Paper>;

const Summary: React.FC = () => <Paper><Header/><Title top={280} size={90}>SUMMARY</Title><Checklist/>
  <Title top={595} width={700} size={58}>WHAT TO DO:</Title>
  <Copy top={820} width={915} size={43} line={1.55}>• &nbsp; WALK DAILY<br/>• &nbsp; HANG REGULARLY<br/>• &nbsp; FOAM ROLL TIGHT AREAS<br/>• &nbsp; USE LOADED STRETCHING<br/>• &nbsp; STAY HYDRATED<br/>• &nbsp; MOVE MORE THROUGHOUT<br/>&nbsp;&nbsp;&nbsp;&nbsp; THE DAY</Copy>
  <Swipe/><Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Copy top={580} left={90} width={900} size={55} align="center" line={1.35}>MOST PEOPLE DON’T<br/>NEED MORE EXERCISE</Copy>
  <Copy top={880} left={90} width={900} size={55} align="center" line={1.35}>THEY NEED BETTER<br/>MOVEMENT</Copy>
  <Copy top={1180} left={90} width={900} size={55} align="center" line={1.35}>THAT’S WHERE FASCIA<br/>COMES IN</Copy>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIFasciaGuideCarousel78: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <QuickInsight key="2"/>, <WhyFascia key="3"/>, <ConnectionFace key="4"/>, <ModernTight key="5"/>, <FoamRolling key="6"/>, <LoadedStretching key="7"/>, <Hanging key="8"/>, <Walking key="9"/>, <Hydration key="10"/>, <Summary key="11"/>, <Closing key="12"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
