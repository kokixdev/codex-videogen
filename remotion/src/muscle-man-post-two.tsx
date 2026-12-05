import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import captions from './post-two-captions.json';

const W = 1080;
const H = 1920;
const FPS = 30;
const INK = '#0b1530';
const ICE = '#8be3ff';
const GOLD = '#ffcf71';
const WHITE = '#f6f7ff';
const font = 'Arial, sans-serif';
const cues: Array<[number,string]> = [
  [0,'hook'],[3.59,'rep'],[9.16,'slip'],[11.17,'palms'],[13.13,'present'],
  [21.35,'rewind'],[23.75,'grip'],[25.80,'release'],[33.22,'slip'],
  [36.01,'compare'],[52.93,'compareEnd'],[60.33,'present'],[63.62,'two'],
  [71.65,'hangTitle'],[75.88,'assist'],[77.89,'grip'],[80.65,'assist'],
  [85.06,'hang'],[90.28,'strain'],[92.68,'assist'],[97.19,'hangClock'],
  [100.87,'assist'],[106.09,'clockFace'],[111.97,'carryTitle'],[114.44,'hold'],
  [117.93,'carry'],[122.02,'hold'],[125.19,'carryClock'],[127.94,'hold'],
  [137.16,'carry'],[142.85,'log'],[149.41,'present'],[152.45,'retest'],
  [157.51,'grip'],[159.78,'retest'],[166.63,'compareEnd'],[170.98,'palms'],
  [174.25,'recap'],[179.88,'cta'],
];
const clamp = (x:number) => Math.max(0,Math.min(1,x));
const ease = (x:number) => 1-Math.pow(1-clamp(x),3);
const mix = (a:number,b:number,x:number) => a+(b-a)*x;
const fit = { extrapolateLeft:'clamp', extrapolateRight:'clamp' } as const;
const uri = (name:string) => staticFile('mascots/'+name+'.png');
const shadow = 'drop-shadow(0px 32px 45px rgba(0,0,0,.32))';

function Sprite({name,x,y,w,h,dx=0,dy=0,s=1,angle=0,opacity=1,origin='50% 50%',glow=false,flip=false}:{
 name:string;x:number;y:number;w:number;h:number;dx?:number;dy?:number;s?:number;angle?:number;opacity?:number;origin?:string;glow?:boolean;flip?:boolean;
}) {
  if(opacity<=0.001) return null;
  return <Img src={uri(name)} style={{position:'absolute',left:x,top:y,width:w,height:h,objectFit:'contain',
    transform:'translate('+dx+'px,'+dy+'px) scale('+s+') rotate('+angle+'deg) scaleX('+(flip?-1:1)+')',transformOrigin:origin,opacity,
    filter:glow?'drop-shadow(0px 0px 27px #3ba4ff77) '+shadow:shadow}} />;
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
  const perimeter=2*Math.PI*Math.sqrt((rx*rx+ry*ry)/2);
  return <svg width={W} height={H} style={{position:'absolute',left:0,top:0,pointerEvents:'none'}}>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={'rotate(-13 '+x+' '+y+')'} fill="none" stroke={color}
      strokeWidth={9} strokeLinecap="round" strokeDasharray={perimeter} strokeDashoffset={perimeter*(1-clamp(progress))}/>
    {progress>.95&&<circle cx={x+rx*.92} cy={y-ry*.48} r={7} fill={color}/>}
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
  const step=String(Math.round(clamp(p)*24)).padStart(2,'0');
  if(drop>0)return <>
    <Sprite name="rig-bar" x={x} y={y} w={w} h={h}/>
    <Sprite name="rig-drop" x={x} y={y} w={w} h={h} dy={drop*408} angle={drop*12} opacity={1-drop} glow/>
  </>;
  return <Sprite name={'rig-'+step} x={x} y={y} w={w} h={h} dx={shift} opacity={opacity} glow/>;
}
function Carry({age,hold=false,y=425,x=124,w=832,h=1180}:{age:number;hold?:boolean;y?:number;x?:number;w?:number;h?:number}){
  const phase=((age*.71)%1+1)%1;
  const asset=hold?'hold':phase<.5?'carry':'carryAlt';
  return <Sprite name={asset} x={x} y={y} w={w} h={h} dx={hold?2*Math.sin(age*3):22*Math.sin(age*.7)}
    dy={(1-ease(age/.38))*125-(hold?0:11*Math.abs(Math.sin(phase*2*Math.PI)))} s={hold?1: .91+.09*clamp(age/2.2)}
    angle={hold?.25*Math.sin(age*2.7):.55*Math.sin(phase*2*Math.PI)} flip={!hold&&phase>=.5} origin="50% 91%" glow/>;
}
function WorkCard({age}:{age:number}) {
 return <div style={{position:'absolute',top:460,left:104,right:104,display:'grid',gap:18,fontFamily:font,transform:'translateY('+((1-ease(age/.45))*82)+'px)'}}>
   {[['01','DEAD HANG','2 × 10–20 SEC','Box assist if needed'],['02',"FARMER’S CARRY",'2 × ~20 SEC','Or hold in place']].map(([num,name,dose,alt],i)=>
     <div key={num} style={{display:'grid',gridTemplateColumns:'96px 1fr',gap:18,padding:28,borderRadius:16,background:'#152b52ec',
       border:'2px solid '+(i?ICE:GOLD),color:WHITE,opacity:ease((age-.12*i)/.3)}}>
       <div style={{fontSize:43,fontWeight:900,color:i?ICE:GOLD}}>{num}</div>
       <div><div style={{fontSize:43,fontWeight:900,letterSpacing:-1}}>{name}</div>
       <div style={{fontSize:29,fontWeight:800,color:i?ICE:GOLD,margin:'11px 0 4px'}}>{dose}</div>
       <div style={{fontSize:25,color:'#b6c7e3'}}>{alt}</div></div>
     </div>)}
 </div>;
}

function Scene(){
  const frame=useCurrentFrame();
  const t=frame/FPS;
  const index=cues.findLastIndex(([start])=>start<=t);
  const [start,key]=cues[Math.max(index,0)];
  const a=t-start;
  const entrance=ease(a/.34);
  const drift=3*Math.sin(t*2.7);
  const body={x:95,y:408,w:890,h:1150};
  const col=(i:number)=>i?ICE:GOLD;
  const caption=captions.find(c=>c.start<=t&&c.end>=t);
  const color=t<71.65?'#13315f':t<111.97?'#11466a':t<149.41?'#163660':'#1b3463';
  const fullRep=(seconds:number)=>.5-.5*Math.cos(2*Math.PI*clamp(seconds));
  let art:React.ReactNode=null;
  if(key==='hook') {
    art=<><Title title="BACK DAY?" accent="WATCH THE LAST REP" y={150}/><Pull {...body} p={.46+.5*clamp(a/2.55)}/>
      <div style={{position:'absolute',top:1480,left:100,right:100,textAlign:'center',letterSpacing:3,font:'900 41px Arial',color:GOLD,opacity:ease((a-1.2)/.25)}}>WATCH HIS HANDS</div></>;
  } else if(key==='rep'||key==='rewind'||key==='retest') {
    const p=key==='rewind'?fullRep(1-(a%4)/4):key==='retest'?fullRep((a%6)/6):fullRep((a%5)/5);
    art=<><Title title={key==='rewind'?'WATCH IT AGAIN':key==='retest'?'SAME ANGLE':'THE LAST REP'} y={170}/>
      <Pull {...body} p={p} shift={key==='rewind'?(1-entrance)*840:0}/>
      {(key==='retest'||key==='rewind')&&<Target x={387} y={632} rx={76} ry={61} progress={ease((a-.7)/.6)}/>}
      {key==='retest'&&<Target x={721} y={p>.7?795:752} rx={88} ry={94} progress={ease((a-1.3)/.6)} color={ICE}/>}</>;
  } else if(key==='slip'||key==='grip'||key==='release'||key==='strain'||key==='clockFace') {
    const isHand=key==='grip'||key==='release';
    const isClock=key==='clockFace';
    const name=isHand?key:isClock||key==='strain'?'hangFace':'slip';
    art=<><Title title={key==='release'?'THE SLIP':isHand?'LOOK HERE':isClock?'TEN SECONDS':key==='strain'?'START TO SLIP?':'STILL PULLING'} y={195}/>
      <Sprite name={name} x={64} y={isHand?575:445} w={952} h={isHand?691:1110}
        dy={key==='slip'?ease((a-1.25)/.39)*((t<12)?850:0):drift}
        s={.94+.065*entrance+.04*clamp(a/4)} angle={isHand?0:.55*Math.sin(t*2.2)} glow/>
      {isHand&&<Target x={545} y={856} rx={237} ry={207} progress={ease((a-.07)/.63)} color={key==='release'?GOLD:ICE}/>}
      {!isHand&&<Sweat x={671} y={825} t={a} phase={.8}/>}
      {isClock&&<Tags text={'00:'+String(Math.max(0,10-Math.floor(a*2.05))).padStart(2,'0')} x={428} y={1380} color={GOLD}/>}</>;
  } else if(key==='palms'||key==='present'||key==='two') {
    const name=key==='palms'?'palms':key==='two'?'master':'present';
    art=<><Title title={key==='two'?'TWO GRIP DRILLS':key==='palms'?'WELL.':'CHECK THE REPLAY'} y={205}/>
      <Sprite name={name} x={77} y={469} w={926} h={1040} dy={(1-entrance)*(key==='palms'?70:780)+drift}
        angle={.7*Math.sin(t*2.4)} glow/>
      {key==='two'&&<><Tags text="BAR HANG" x={151} color={GOLD}/><Tags text="FARMER’S CARRY" x={572}/></>}</>;
  } else if(key==='compare'||key==='compareEnd') {
    const left=key==='compareEnd'?.23:mix(.43,.9,ease((a-2.2)/3.4));
    const right=key==='compareEnd'?.48:mix(.24,.55,ease((a-5.1)/2.2));
    const closeup=key==='compare'&&a>=5.15;
    art=<><Title title="TWO LAST REPS" y={166}/>
      {[0,1].map(i=>{const dx=(1-ease((a-.09*i)/.36))*(i?545:-545);return <div key={i} style={{position:'absolute',inset:0,transform:'translateX('+dx+'px)'}}>
        <Panel x={55+493*i} y={516} w={477} h={805} ink={col(i)}/>
        {i===0&&closeup?
          <Sprite name="release" x={74} y={663} w={439} h={447} s={.9+.1*ease((a-5.15)/.4)}
            opacity={ease((a-5.15)/.31)} glow/>:
          <Pull x={72+493*i} y={548} w={442} h={675} p={i?right:left}
            drop={!i&&key==='compare'&&a>4.42?ease((a-4.42)/.52):0}/>}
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
        angle={.23*Math.sin(t*2)} origin="50% 9%" glow/>:
        <Pull x={110} y={512} w={860} h={1005} p={0}/>}
      {assist&&<Target x={550} y={1373} rx={146} ry={66} progress={ease((a-.75)/.6)}/>}
      {clock?<Tags text="2 × 10–20 SEC" x={365} y={1438} color={GOLD}/>:
        <Tags text={assist?'TOES ON THE BOX':'ARMS LONG · SECURE GRIP'} x={assist?340:238} y={1473} color={assist?GOLD:ICE}/>}</>;
  } else if(['carryTitle','carry','hold','carryClock','log'].includes(key)) {
    const hold=key==='hold'||key==='log';
    const timed=key==='carryClock';
    art=<><Title title={key==='log'?'LOG THE SET':hold?'FARMER’S HOLD':'FARMER’S CARRY'} accent="GRIP DRILL 02" y={164}/>
      {timed&&<Timer seconds={20} age={a} y={352}/>}
      <Carry age={a} hold={hold} y={419} h={1089} />
      {key==='log'?<><Tags text="WEIGHT" x={203} y={1430} color={GOLD}/><Tags text="SECONDS" x={630} y={1430}/></>:
      <Tags text={timed?'2 × ~20 SEC':hold?'STAND IN PLACE':'WALK TALL · SLOW STEPS'} x={timed?382:hold?356:235} y={1430} color={timed?GOLD:ICE}/>}</>;
  } else if(key==='recap'||key==='cta') {
    art=<><Title title={key==='recap'?'NEXT BACK DAY':'WHAT QUITS FIRST?'} y={182}/>
      {key==='recap'?<><WorkCard age={a}/><Sprite name="sideeye" x={241} y={973} w={598} h={545} dy={(1-entrance)*180+drift}/></>:
        <><Sprite name="sideeye" x={87} y={445} w={906} h={920} dy={(1-entrance)*140+drift} angle={.7*Math.sin(t*2.7)} glow/>
          <div style={{position:'absolute',top:1424,left:132,right:132,display:'flex',justifyContent:'space-between',fontFamily:font,fontSize:65,fontWeight:950}}>
            {['GRIP','BACK'].map((word,i)=><div key={word} style={{background:col(i),color:INK,padding:'21px 42px',borderRadius:12,
              transform:'translateX('+((1-entrance)*(i?580:-580))+'px)'}}>{word}</div>)}</div></>}</>;
  }
  const shimmer=interpolate(a,[0,.12,.24],[.15,.02,0],fit);
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 49%, '+color+' 0%, #0b1b3c 49%, #070e23 100%)',
    fontFamily:font,overflow:'hidden',color:WHITE}}>
    <Audio src={staticFile('mix.wav')}/>
    <AbsoluteFill style={{opacity:.22,backgroundImage:'radial-gradient(#75a5dc55 1px, transparent 1px)',backgroundSize:'26px 26px'}}/>
    <div style={{position:'absolute',top:81,left:76,right:76,display:'flex',justifyContent:'space-between',borderBottom:'2px solid #81aced46',
      paddingBottom:17,fontSize:24,fontWeight:800,letterSpacing:3,color:'#bfcdec'}}><span>MUSCLEMAXX</span><span>POST 02</span></div>
    {art}
    {['rewind','compare','hangTitle','carryTitle','retest'].includes(key)&&shimmer>0&&
      <AbsoluteFill style={{background:'linear-gradient(180deg,transparent,#b1e6ff,transparent)',opacity:shimmer,transform:'translateY('+(a*6200-750)+'px)'}}/>}
    {caption&&<div style={{position:'absolute',left:70,right:70,bottom:156,display:'flex',justifyContent:'center'}}>
      <span style={{color:WHITE,background:'#091327e8',fontSize:43,fontWeight:800,textAlign:'center',padding:'12px 22px',
        borderRadius:10,letterSpacing:-.8,lineHeight:1.12,maxWidth:930,boxShadow:'0px 7px 25px #0005'}}>{caption.text}</span>
    </div>}
    <div style={{position:'absolute',bottom:104,left:98,right:98,height:4,borderRadius:4,background:'#7c9bc452',overflow:'hidden'}}>
      <div style={{height:4,width:(100*t/184)+'%',background:ICE}}/></div>
  </AbsoluteFill>;
}
function Root(){return <Composition id="MuscleManPostTwo" component={Scene} width={W} height={H} fps={FPS} durationInFrames={184*FPS}/>;}
registerRoot(Root);
