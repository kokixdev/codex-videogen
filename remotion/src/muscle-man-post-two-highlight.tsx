import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import captions from './post-two-highlight-captions.json';

const W = 1080;
const H = 1920;
const FPS = 30;
const PACE = 1.16;
const FRAMES = Math.round(184*FPS/PACE);
const INK = '#0b1530';
const ICE = '#8be3ff';
const GOLD = '#ffcf71';
const WHITE = '#f6f7ff';
const font = 'Arial, sans-serif';
const cues: Array<[number,string]> = [
  [0,'hook'],[1.44,'hookHand'],[2.22,'hookReaction'],[3.59,'rep'],[5.06,'chin'],[7.75,'rep'],[9.16,'slip'],[11.17,'palms'],[13.13,'present'],[14.92,'chin'],[18.79,'rep'],
  [21.35,'rewind'],[23.75,'grip'],[25.80,'release'],[28.36,'regrip'],[33.22,'slip'],
  [36.01,'compare'],[52.93,'compareEnd'],[56.68,'regrip'],[60.33,'present'],[63.62,'two'],[66.18,'recap'],
  [71.65,'hangTitle'],[75.88,'assist'],[77.89,'grip'],[80.65,'assist'],
  [85.06,'hang'],[90.28,'strain'],[92.68,'assist'],[97.19,'hangClock'],
  [100.87,'assist'],[106.09,'clockFace'],[111.97,'carryTitle'],[114.44,'hold'],
  [117.93,'carry'],[122.02,'hold'],[125.19,'carryClock'],[127.94,'hold'],[133.86,'carryGrip'],
  [137.16,'carry'],[142.85,'log'],[149.41,'present'],[152.45,'retest'],
  [157.51,'grip'],[159.78,'retest'],[166.63,'compareEnd'],[170.98,'palms'],
  [174.25,'recap'],[179.88,'cta'],
];
const clamp = (x:number) => Math.max(0,Math.min(1,x));
const ease = (x:number) => 1-Math.pow(1-clamp(x),3);
const snap = (age:number) => age<1/FPS?0:age<2/FPS?.52:1;
const mix = (a:number,b:number,x:number) => a+(b-a)*x;
const uri = (name:string) => staticFile('mascots/'+name+'.png');
const shadow = 'drop-shadow(0px 32px 45px rgba(0,0,0,.32))';

function Sprite({name,x,y,w,h,dx=0,dy=0,s=1,angle=0,opacity=1,origin='50% 50%',flip=false,clipTop=0}:{
 name:string;x:number;y:number;w:number;h:number;dx?:number;dy?:number;s?:number;angle?:number;opacity?:number;origin?:string;flip?:boolean;clipTop?:number;
}) {
  if(opacity<=0.001) return null;
  return <Img src={uri(name)} style={{position:'absolute',left:x,top:y,width:w,height:h,objectFit:'contain',
    transform:'translate('+dx+'px,'+dy+'px) scale('+s+') rotate('+angle+'deg) scaleX('+(flip?-1:1)+')',transformOrigin:origin,opacity,
    clipPath:clipTop?'inset('+clipTop+'px 0 0 0)':undefined,
    filter:shadow}} />;
}
function MarkerCaption({caption,t}:{caption:(typeof captions)[number];t:number}){
  return <div style={{position:'absolute',left:70,right:70,bottom:156,display:'flex',
    justifyContent:'center',flexWrap:'wrap',gap:'8px 11px',fontFamily:'Arial Black, Arial, sans-serif',
    fontSize:43,fontWeight:900,lineHeight:1.16,color:WHITE}}>
    {caption.words.map(({text,start,end},i)=>{
      const p=clamp((t-start)/Math.max(.04,Math.min(.13,(end-start)*.62)));
      const active=t>=start&&t<end&&p>0;
      const clip='inset(0 '+(100*(1-p))+'% 0 0)';
      return <span key={i} style={{position:'relative',padding:'5px 3px',whiteSpace:'nowrap',textShadow:'0 2px 7px #000e'}}>
        {text}
        {active&&<><svg width="100%" height="100%" viewBox="0 0 100 48" preserveAspectRatio="none"
          style={{position:'absolute',inset:0,clipPath:clip}} aria-hidden="true">
          <path d="M1 9 9 7 17 5 67 6 97 4 99 10 98 36 94 43 72 42 15 44 1 40 3 29 1 25Z" fill="#a6f6ce"/>
        </svg><span style={{position:'absolute',inset:0,padding:'5px 3px',clipPath:clip,color:'#102926',textShadow:'none'}}
          aria-hidden="true">{text}</span></>}
      </span>;
    })}
  </div>;
}

function Title({title,accent,y=245,scale=1}:{title:string;accent?:string;y?:number;scale?:number}) {
  return <div style={{position:'absolute',left:75,right:75,top:y,textAlign:'center',fontFamily:font,lineHeight:.91,fontWeight:900,letterSpacing:-6,
    transform:'scale('+scale+')'}}>
    {accent&&<div style={{fontSize:27,letterSpacing:6,lineHeight:1.4,color:GOLD,marginBottom:14}}>{accent}</div>}
    <div style={{fontSize:title.length>18?90:117,color:WHITE,textShadow:'0px 9px 32px #04091b'}}> {title} </div>
  </div>;
}

function Tags({text,x=130,y=1420,color=ICE}:{text:string;x?:number;y?:number;color?:string}) {
  return <div style={{position:'absolute',left:x,top:y,padding:'16px 23px',borderRadius:10,
    color,background:'#0a1630e8',border:'2px solid '+color,fontFamily:font,fontSize:30,fontWeight:850,letterSpacing:2,
    boxShadow:'0px 9px 35px #04081499'}}>{text}</div>;
}
function Target({x,y,rx,ry,progress,color=GOLD}:{x:number;y:number;rx:number;ry:number;progress:number;color?:string}) {
  const ring='M 88 6 C 49 -12 7 11 4 43 C -2 74 27 103 58 99 C 91 96 108 70 101 44 C 98 25 88 15 76 10';
  return <svg width={W} height={H} style={{position:'absolute',left:0,top:0,pointerEvents:'none'}}>
    <svg x={x-rx} y={y-ry} width={rx*2} height={ry*2} viewBox="-4 -5 114 112" preserveAspectRatio="none" overflow="visible">
      <path d={ring} pathLength="100" fill="none" stroke={color} strokeWidth="5" vectorEffect="non-scaling-stroke"
        strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100*(1-clamp(progress))}/>
    </svg>
  </svg>;
}
function Arrow({x,y,dx,dy,progress,color=GOLD}:{x:number;y:number;dx:number;dy:number;progress:number;color?:string}) {
  const endX=x+dx,endY=y+dy;
  const len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
  return <svg width={W} height={H} style={{position:'absolute',inset:0,pointerEvents:'none'}}>
    <path d={`M ${x} ${y} Q ${x+dx*.58+dy*.19} ${y+dy*.58-dx*.19} ${endX} ${endY}`}
      fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" pathLength="100"
      strokeDasharray="100" strokeDashoffset={100*(1-clamp(progress))}/>
    {progress>=.95&&<path d={`M ${endX-ux*25-uy*17} ${endY-uy*25+ux*17} L ${endX} ${endY} L ${endX-ux*25+uy*17} ${endY-uy*25-ux*17}`}
      fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"/>}
  </svg>;
}
function Sweat({x,y,t,phase=0}:{x:number;y:number;t:number;phase?:number}){
  const v=((t+phase)%2.3+2.3)%2.3;
  if(v>1.15)return null;
  return <svg width="34" height="50" viewBox="0 0 34 50" style={{position:'absolute',left:x-v*2,top:y+v*v*40,opacity:clamp(v*8)*clamp((1.15-v)*4),filter:'drop-shadow(0 0 9px #8be3ffaa)'}}>
    <path d="M18 3 C18 3 30 24 30 32 A13 13 0 1 1 4 32 C4 23 18 3 18 3Z" fill="#9be7ff" stroke="#ddf7ff" strokeWidth="2"/>
    <path d="M8 33 Q8 39 15 41" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
  </svg>;
}
function Timer({seconds,age,y=444}:{seconds:number;age:number;y?:number}) {
  const value=Math.max(0,seconds-Math.floor(age));
  const pct=clamp(age/seconds);
  return <div style={{position:'absolute',left:105,right:105,top:y,textAlign:'center',color:WHITE,fontFamily:font}}>
    <div style={{fontSize:250,fontWeight:950,letterSpacing:-20,lineHeight:1,opacity:.25,fontVariantNumeric:'tabular-nums'}}>{String(value).padStart(2,'0')}</div>
    <div style={{height:8,background:'#7c9bc438',borderRadius:8,margin:'-18px 170px 0',overflow:'hidden'}}>
      <div style={{width:(100*(1-pct))+'%',height:'100%',background:GOLD}}/>
    </div>
  </div>;
}
function Panel({x,y,w,h,ink}:{x:number;y:number;w:number;h:number;ink:string}){
 return <div style={{position:'absolute',left:x,top:y,width:w,height:h,border:'2px solid '+ink+'65',borderRadius:22,background:'#14274c99',boxShadow:'0px 16px 60px #030b1e77'}}/>;
}

function Pull({x,y,w,h,p,shift=0,opacity=1,drop=0}:{x:number;y:number;w:number;h:number;p:number;shift?:number;opacity?:number;drop?:number}){
  const step=p<.63?'00':'24';
  if(drop>0)return <>
    <Sprite name="rig-bar" x={x} y={y} w={w} h={h}/>
    <Sprite name="rig-drop" x={x} y={y} w={w} h={h} dy={drop*486} opacity={drop<1?1:0}/>
  </>;
  return <Sprite name={'rig-'+step} x={x} y={y} w={w} h={h} dx={shift} opacity={opacity}/>;
}
function Carry({age,hold=false,y=425,x=124,w=832,h=1180}:{age:number;hold?:boolean;y?:number;x?:number;w?:number;h?:number}){
  const phase=((age*.71)%1+1)%1;
  const asset=hold?'hold':phase<.5?'carry':'carryAlt';
  return <Sprite name={asset} x={x} y={y} w={w} h={h} dx={hold?2*Math.sin(age*3):22*Math.sin(age*.7)}
    dy={(1-snap(age))*125-(hold?0:phase<.5?4:11)} s={hold?1:.97}
    angle={hold?.25*Math.sin(age*2.7):phase<.5?-.4:.4} flip={!hold&&phase>=.5} origin="50% 91%"/>;
}
function WorkCard({age}:{age:number}) {
 return <div style={{position:'absolute',top:460,left:104,right:104,display:'grid',gap:18,fontFamily:font,transform:'translateY('+((1-snap(age))*82)+'px)'}}>
   {[['01','DEAD HANG','2 × 10–20 SEC','Box assist if needed'],['02',"FARMER’S CARRY",'2 × ~20 SEC','Or hold in place']].map(([num,name,dose,alt],i)=>
     <div key={num} style={{display:'grid',gridTemplateColumns:'96px 1fr',gap:18,padding:28,borderRadius:16,background:'#152b52ec',
       border:'2px solid '+(i?ICE:GOLD),color:WHITE,opacity:snap(age-.12*i)}}>
       <div style={{fontSize:43,fontWeight:900,color:i?ICE:GOLD}}>{num}</div>
       <div><div style={{fontSize:43,fontWeight:900,letterSpacing:-1}}>{name}</div>
       <div style={{fontSize:29,fontWeight:800,color:i?ICE:GOLD,margin:'11px 0 4px'}}>{dose}</div>
       <div style={{fontSize:25,color:'#b6c7e3'}}>{alt}</div></div>
     </div>)}
 </div>;
}

function Scene(){
  const frame=useCurrentFrame();
  const t=frame*PACE/FPS;
  const index=cues.findLastIndex(([start])=>start<=t);
  const [start,key]=cues[Math.max(index,0)];
  const a=t-start;
  const entrance=snap(a);
  const drift=3*Math.sin(t*2.7);
  const body={x:95,y:408,w:890,h:1150};
  const col=(i:number)=>i?ICE:GOLD;
  const caption=captions.find(c=>c.start<=t&&c.end>=t);
  const color=t<71.65?'#13315f':t<111.97?'#11466a':t<149.41?'#163660':'#1b3463';
  const fullRep=(seconds:number)=>seconds<.31||seconds>=.76?0:1;
  let art:React.ReactNode=null;
  if(key==='hook') {
    art=<><Title title="BACK DAY ENDED EARLY?" y={170}/><Pull {...body} p={a<.19?0:1}/></>;
  } else if(key==='hookHand'||key==='hookReaction'||key==='chin'||key==='regrip'||key==='carryGrip'){
    const hand=key==='hookHand'||key==='regrip';
    const chinUp=a>=.48;
    const name=hand?(key==='regrip'&&a<.42?'grip':'release'):key==='carryGrip'?'hold':
      key==='chin'?(chinUp?'rig-24':'rig-00'):'slip';
    art=<><Title title={key==='hookHand'?'WATCH THE GRIP':key==='chin'?'WATCH THE CHIN':key==='carryGrip'?'HOLD STEADY':key==='regrip'?'LOOK AGAIN':'THAT WAS THE REP'} y={173}/>
      <Sprite name={name} x={20} y={hand?605:key==='chin'?360:435} w={1040} h={hand?665:1110}
        s={key==='carryGrip'?1.22:key==='chin'?1.38:1.03} dy={key==='chin'?0:drift} origin={key==='chin'?'50% 20%':'50% 50%'} />
      {hand&&<><Target x={545} y={850} rx={212} ry={173} progress={ease(a/.21)}/>
        <Arrow x={906} y={633} dx={-193} dy={142} progress={ease((a-.17)/.23)}/></>}
      {key==='chin'&&<Target x={540} y={chinUp?557:746} rx={92} ry={61} progress={snap(a)} color={ICE}/>}</>;
  } else if(key==='rep'||key==='rewind'||key==='retest') {
    const p=key==='rewind'?fullRep(1-(a%4)/4):key==='retest'?fullRep((a%6)/6):fullRep((a%2.8)/2.8);
    art=<><Title title={key==='rewind'?'WATCH IT AGAIN':key==='retest'?'SAME ANGLE':'THE LAST REP'} y={170}/>
      <Pull {...body} p={p} shift={key==='rewind'?(1-entrance)*840:0}/>
      {(key==='retest'||key==='rewind')&&<Target x={425} y={632} rx={66} ry={61} progress={ease((a-.7)/.6)}/>}
      {key==='retest'&&<Target x={680} y={p>.7?745:752} rx={78} ry={85} progress={ease((a-1.3)/.6)} color={ICE}/>}</>;
  } else if(key==='slip'||key==='grip'||key==='release'||key==='strain'||key==='clockFace') {
    const isHand=key==='grip'||key==='release';
    const isClock=key==='clockFace';
    const name=isHand?key:isClock||key==='strain'?'hangFace':'slip';
    const exit=key==='slip'&&t<12?snap(a-1.25):0;
    art=<><Title title={key==='release'?'THE SLIP':isHand?'LOOK HERE':isClock?'TEN SECONDS':key==='strain'?'START TO SLIP?':'STILL PULLING'} y={195}/>
      {exit>0&&<div style={{position:'absolute',left:69,top:630,width:942,height:13,borderRadius:6,
        background:'linear-gradient(#182536,#8c9db1 39%,#42516a 51%,#121c2e)',boxShadow:'0 5px 12px #040917'}}/>}
      <Sprite name={name} x={64} y={isHand?575:445} w={952} h={isHand?691:1110}
        dy={exit>0?exit*1150:drift} opacity={exit===1?0:1} clipTop={exit>0?264:0}
        s={.98+.025*entrance} angle={isHand?0:.55*Math.sin(t*2.2)} />
      {isHand&&<><Target x={545} y={856} rx={237} ry={207} progress={ease((a-.07)/.32)} color={key==='release'?GOLD:ICE}/>
        <Arrow x={896} y={647} dx={-175} dy={114} progress={ease((a-.46)/.28)} color={key==='release'?GOLD:ICE}/></>}
      {!isHand&&exit===0&&<Sweat x={671} y={825} t={a} phase={.8}/>}
      {isClock&&<Tags text={'00:'+String(Math.max(0,10-Math.floor(a*2.05))).padStart(2,'0')} x={428} y={1380} color={GOLD}/>}</>;
  } else if(key==='palms'||key==='present'||key==='two') {
    const name=key==='palms'?'palms':key==='two'?'master':'present';
    art=<><Title title={key==='two'?'TWO GRIP DRILLS':key==='palms'?'WELL.':'CHECK THE REPLAY'} y={205}/>
      <Sprite name={name} x={77} y={469} w={926} h={1040} dy={(1-entrance)*(key==='palms'?70:780)+drift}
        angle={.7*Math.sin(t*2.4)}/>
      {key==='two'&&<><Tags text="BAR HANG" x={151} color={GOLD}/><Tags text="FARMER’S CARRY" x={572}/></>}</>;
  } else if(key==='compare'||key==='compareEnd') {
    const left=key==='compareEnd'?.23:mix(.43,.9,ease((a-2.2)/3.4));
    const right=key==='compareEnd'?.48:mix(.24,.55,ease((a-5.1)/2.2));
    const closeup=key==='compare'&&a>=5.15;
    art=<><Title title="TWO LAST REPS" y={166}/>
      {[0,1].map(i=>{const dx=(1-snap(a-.07*i))*(i?545:-545);return <div key={i} style={{position:'absolute',inset:0,transform:'translateX('+dx+'px)'}}>
        <Panel x={55+493*i} y={516} w={477} h={805} ink={col(i)}/>
        {i===0&&closeup?
          <Sprite name="release" x={74} y={663} w={439} h={447} s={.9+.1*snap(a-5.15)}
            opacity={snap(a-5.15)} />:
          <Pull x={72+493*i} y={548} w={442} h={675} p={i?right:left}
            drop={!i&&key==='compare'&&a>4.42?Math.max(.04,snap(a-4.42)):0}/>}
        <Tags text={i?'PULL STALLS':'GRIP SLIPS'} x={101+493*i} y={1220} color={col(i)}/>
        <Target x={i?709:closeup?294:235} y={i?759:closeup?799:669}
          rx={i===0&&closeup?118:58} ry={i===0&&closeup?89:53}
          progress={ease((a-(i?6:closeup?5.47:3))/.65)} color={col(i)}/>
      </div>})}</>;
  } else if(['hangTitle','hang','assist','hangClock'].includes(key)) {
    const assist=key==='assist';
    const clock=key==='hangClock';
    art=<><Title title={assist?'BOX-ASSISTED':'DEAD HANG'} accent="GRIP DRILL 01" y={160}/>
      {clock&&<Timer seconds={20} age={a} y={365}/>}
      {assist?<Sprite name={(start===75.88||start===100.87)&&a>.48?'stepup':'assist'} x={95} y={443} w={890} h={1040} dx={(1-entrance)*-310}
        angle={.23*Math.sin(t*2)} origin="50% 9%"/>:
        <Pull x={110} y={512} w={860} h={1005} p={0}/>}
      {assist&&<Target x={550} y={1373} rx={146} ry={66} progress={ease((a-.75)/.6)}/>}
      {assist&&<Arrow x={835} y={1225} dx={-168} dy={111} progress={ease((a-1.04)/.42)}/>}
      {clock?<Tags text="2 × 10–20 SEC" x={365} y={1438} color={GOLD}/>:
        <Tags text={assist?'TOES ON THE BOX':'ARMS LONG · SECURE GRIP'} x={assist?340:238} y={1473} color={assist?GOLD:ICE}/>}</>;
  } else if(['carryTitle','carry','hold','carryClock','log'].includes(key)) {
    const hold=key==='hold'||key==='log';
    const timed=key==='carryClock';
    art=<><Title title={key==='log'?'LOG THE SET':hold?'FARMER’S HOLD':'FARMER’S CARRY'} accent="GRIP DRILL 02" y={164}/>
      {timed&&<Timer seconds={20} age={a} y={352}/>}
      <Carry age={a} hold={hold} y={419} h={1089} />
      {hold&&key!=='log'&&a>1.5&&<><Target x={301} y={1070} rx={89} ry={68} progress={ease((a-1.5)/.38)} color={ICE}/>
        <Arrow x={161} y={899} dx={98} dy={118} progress={ease((a-1.72)/.34)} color={ICE}/></>}
      {key==='log'?<><Tags text="WEIGHT" x={203} y={1430} color={GOLD}/><Tags text="SECONDS" x={630} y={1430}/></>:
      <Tags text={timed?'2 × ~20 SEC':hold?'STAND IN PLACE':'WALK TALL · SLOW STEPS'} x={timed?382:hold?356:235} y={1430} color={timed?GOLD:ICE}/>}</>;
  } else if(key==='recap'||key==='cta') {
    art=<><Title title={key==='recap'?'NEXT BACK DAY':'WHAT QUITS FIRST?'} y={182}/>
      {key==='recap'?<><WorkCard age={a}/><Sprite name="sideeye" x={241} y={973} w={598} h={545} dy={(1-entrance)*180+drift}/></>:
        <><Sprite name="sideeye" x={87} y={445} w={906} h={920} dy={(1-entrance)*140+drift} angle={.7*Math.sin(t*2.7)}/>
          <div style={{position:'absolute',top:1424,left:132,right:132,display:'flex',justifyContent:'space-between',fontFamily:font,fontSize:65,fontWeight:950}}>
            {['GRIP','BACK'].map((word,i)=><div key={word} style={{background:col(i),color:INK,padding:'21px 42px',borderRadius:12,
              transform:'translateX('+((1-entrance)*(i?580:-580))+'px)'}}>{word}</div>)}</div></>}</>;
  }
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 49%, '+color+' 0%, #0b1b3c 49%, #070e23 100%)',
    fontFamily:font,overflow:'hidden',color:WHITE}}>
    <Audio src={staticFile('pace-mix.wav')}/>
    <AbsoluteFill style={{opacity:.22,backgroundImage:'radial-gradient(#75a5dc55 1px, transparent 1px)',backgroundSize:'26px 26px'}}/>
    <div style={{position:'absolute',top:81,left:76,paddingBottom:17,fontSize:24,fontWeight:800,letterSpacing:3,color:'#bfcdec'}}>MUSCLEMAXX</div>
    {art}
    {caption&&<MarkerCaption caption={caption} t={t}/>}
  </AbsoluteFill>;
}
function Root(){return <Composition id="MuscleManPostTwo" component={Scene} width={W} height={H} fps={FPS} durationInFrames={FRAMES}/>;}
registerRoot(Root);
