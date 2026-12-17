import React from 'react';
import {
  AbsoluteFill, Audio, Composition, Easing, Img, interpolate, registerRoot,
  Sequence, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import timeline from '../../apps/musclemaxx/projects/forearm-four/production/timeline.json';
import charlieTimeline from '../../apps/musclemaxx/projects/forearm-four/production/timeline-charlie.json';

type Word = {text: string; from: number; to: number};
type Scene = {
  id: string; title: string; asset: string; start: number; frames: number;
  cue?: string; detail?: string; dose?: string; number?: string; words?: Word[];
};
const canvas = '#112c68';
const blue = '#286bfb';
const pale = '#e8f0ff';
const red = '#ff534f';
const font = 'Arial, sans-serif';
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const frameCount = (scenes: Scene[]) => scenes.reduce((total, scene) => total + scene.frames, 0);
const stages = 10;

function reveal(frame: number, start: number, frames = 9) {
  return interpolate(frame, [start, start + frames], [0,1],
    {...clamp, easing:Easing.out(Easing.cubic)});
}

function when(scene: Scene, search: string, fallback: number) {
  return scene.words?.find((word) => word.text.replace(/[^a-z]/gi,'').toLowerCase()===search)?.from ?? fallback;
}

function Label({children, frame, start = 0, color = '#fff', size = 34}: {
  children: React.ReactNode; frame: number; start?: number; color?: string; size?: number;
}) {
  const p=reveal(frame,start,8);
  return <span style={{display:'inline-block', opacity:p, color, fontSize:size,
    fontWeight:900, transform:`translateY(${(1-p)*19}px) scale(${.95+.05*p})`}}>{children}</span>;
}

function Art({name, left, top, width, height, scale=1, opacity=1}: {
  name: string; left:number; top:number; width:number; height:number; scale?:number; opacity?:number;
}) {
  return <Img src={staticFile(name+'.png')} style={{position:'absolute',left,top,width,height,
    objectFit:'contain',transform:`scale(${scale})`,transformOrigin:'center 42%',opacity}}/>;
}

function markerPath(cx: number, cy: number, r: number, phase: number) {
  const points = Array.from({length:31},(_,i) => {
    const angle = -1.62 + (i/30)*(Math.PI*2+.28);
    const wobble = 1 + .037*Math.sin(angle*3+phase) + .019*Math.cos(angle*7+phase);
    return [cx+r*wobble*Math.cos(angle),cy+r*.96*wobble*Math.sin(angle)];
  });
  const commands = points.slice(1).map(([x,y],i) => {
    const [px,py]=points[i];
    return `Q ${px.toFixed(1)} ${py.toFixed(1)} ${((px+x)/2).toFixed(1)} ${((py+y)/2).toFixed(1)}`;
  });
  return `M ${points[0].join(' ')} ${commands.join(' ')}`;
}

function Rings({points, frame, start = 0, color = red, radius = 78}: {
  points: [number,number][]; frame: number; start?: number; color?: string; radius?: number;
}) {
  if (frame < start) return null;
  return <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
    {points.map(([x,y],i) => {
      const end = reveal(frame,start+i*2,15);
      const shadow = reveal(frame,start+i*2+2,16);
      return <g key={i} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
        <path d={markerPath(x+1.8,y+1,radius+2.0,i+1.4)} pathLength={100}
          strokeWidth="12" opacity=".24" strokeDasharray="100 100" strokeDashoffset={100*(1-shadow)}/>
        <path d={markerPath(x,y,radius,i+1)} pathLength={100}
          strokeWidth="7.3" opacity=".97" strokeDasharray="100 100" strokeDashoffset={100*(1-end)}/>
      </g>;
    })}
  </svg>;
}

function Hook({scene, frame}: {scene:Scene; frame:number}) {
  const cut = reveal(frame, 21, 11);
  const labels = 1-reveal(frame, 17, 11);
  const text = reveal(frame, 23, 13);
  const zoom = 1 + interpolate(frame,[22,scene.frames-1],[0,.035],clamp);
  return <>
    <Art name="long" left={104-cut*165} top={415+cut*55} width={405} height={1150} opacity={1-cut}/>
    <Art name="shirt" left={560-365*cut} top={385-78*cut} width={405+285*cut}
      height={1150+265*cut} scale={zoom}/>
    <div style={{position:'absolute',top:310,left:145,right:130,display:'flex',
      justifyContent:'space-between',opacity:labels,fontSize:38,fontWeight:800}}>
      <span style={{opacity:.63}}>Long sleeve</span>
      <span style={{background:blue,padding:'9px 17px',borderRadius:12}}>T-shirt</span>
    </div>
    <div style={{position:'absolute',left:76,top:182,fontSize:79,fontWeight:900,
      opacity:text,clipPath:`inset(0 ${(1-text)*100}% 0 0)`}}>Forearms show.</div>
    <Rings points={[[303,854],[779,854]]} frame={frame} start={Math.max(28,when(scene,'forearms',30))}/>
  </>;
}

function Thin({scene,frame}: {scene:Scene;frame:number}) {
  const p=reveal(frame,0,11);
  const flash=interpolate(frame,[0,3,10],[0,.2,0],clamp);
  return <>
    <Art name="shirt" left={195-40*p} top={307} width={690} height={1415}
      scale={1.035} opacity={1-p}/>
    <Art name="thin" left={410+70*(1-p)} top={388} width={605} height={1325}
      scale={.96+.04*p} opacity={p}/>
    <div style={{position:'absolute',left:73,top:520,display:'grid',gap:12}}>
      <Label frame={frame} start={when(scene,'thin',5)} color={red} size={108}>Thin?</Label>
      <Label frame={frame} start={when(scene,'whole',21)} size={48}>Whole build</Label>
      <Label frame={frame} start={when(scene,'smaller',52)} color={red} size={51}>= smaller</Label>
    </div>
    <AbsoluteFill style={{background:red,opacity:flash}}/>
  </>;
}

function Checklist({scene,frame}: {scene:Scene;frame:number}) {
  const p=reveal(frame,0,12);
  const rows=[
    {text:'Biceps', start:when(scene,'biceps',25), symbol:'✓', color:'#27d99c'},
    {text:'Wrists', start:when(scene,'wrist',60), symbol:'×', color:red},
    {text:'Grip', start:when(scene,'grip',76), symbol:'×', color:red},
  ];
  return <>
    <Art name="biceps" left={112} top={442+46*(1-p)} width={856} height={1530} opacity={p}
      scale={1+Math.min(frame*.00038,.04)}/>
    <div style={{position:'absolute',left:79,top:216,opacity:p}}>
      <div style={{fontSize:42,fontWeight:700,color:'#b6cbf3',marginBottom:18}}>Most arm days</div>
      <div style={{display:'flex',gap:16}}>
      {rows.map((row)=> {
        const k=reveal(frame,row.start,7);
        return <div key={row.text} style={{display:'flex',alignItems:'center',gap:12,
          padding:'11px 19px',borderRadius:11,background:'#20447d',fontSize:44,fontWeight:800}}>
          <span style={{display:'grid',placeItems:'center',height:43,width:43,borderRadius:8,
            background:k===0?'#102553':row.color,color:canvas,fontWeight:900,fontSize:36}}>
            <span style={{opacity:k}}>{row.symbol}</span>
          </span>{row.text}
        </div>;
      })}
      </div>
    </div>
    <Rings points={[[311,969]]} frame={frame} start={rows[0].start} color={rows[0].color} radius={64}/>
    <Rings points={[[802,905]]} frame={frame} start={rows[1].start} radius={58}/>
    <Rings points={[[265,840]]} frame={frame} start={rows[2].start} radius={55}/>
  </>;
}

function Direct({scene,frame}: {scene:Scene;frame:number}) {
  const p=reveal(frame,0,10);
  return <>
    <Art name="redhook" left={63} top={655-100*p} width={954} height={1050}
      opacity={p} scale={.94+.06*p+Math.min(frame*.00027,.026)}/>
    <div style={{position:'absolute',top:305,left:86,
      fontSize:103,fontWeight:900,lineHeight:.91,letterSpacing:-4}}>
      <Label frame={frame} start={when(scene,'direct',8)} size={103}>Direct</Label><br/>
      <Label frame={frame} start={when(scene,'work',16)} size={103} color={red}>work</Label>
    </div>
  </>;
}

function Setup({scene,frame}: {scene:Scene;frame:number}) {
  const p=reveal(frame,0,10);
  const p2=reveal(frame,when(scene,'twice',27),8);
  return <>
    <Art name="reverse-0" left={135} top={453+36*(1-p)} width={810} height={1330}
      opacity={p} scale={1.03}/>
    <div style={{position:'absolute',left:78,top:268,display:'grid',justifyItems:'start',gap:25}}>
      <span style={{background:blue,padding:'15px 28px',borderRadius:17,
        fontSize:70,fontWeight:900,opacity:p,transform:`rotate(-7deg) scale(${.86+.14*p})`}}>2 DUMBBELLS</span>
      <span style={{background:red,padding:'8px 16px',borderRadius:10,
        fontSize:43,fontWeight:900,opacity:p2}}>2× A WEEK</span>
    </div>
  </>;
}

function repPhase(scene: Scene, frame:number) {
  if (scene.id==='carry') return (1-Math.cos((frame+3)*Math.PI/25))/2;
  if (scene.id==='wrist') return interpolate(frame%66, [0,7,27,36,61,65], [0,0,1,1,0,0],
    {...clamp,easing:Easing.inOut(Easing.sin)});
  return interpolate(frame%100, [0,8,39,52,91,99], [0,0,1,1,0,0],
    {...clamp,easing:Easing.inOut(Easing.sin)});
}

function Exercise({scene,frame}: {scene:Scene;frame:number}) {
  const {fps}=useVideoConfig();
  const intro=reveal(frame,0,9);
  const numberIn=spring({frame,fps,config:{stiffness:180,damping:17}});
  const pose = Math.round(stages*repPhase(scene,frame));
  const field=scene.id==='wrist' ? {left:99,top:565,width:886,height:1010}
    : scene.id==='carry' ? {left:198,top:505,width:730,height:1140}
    : {left:140,top:502,width:800,height:1150};
  const cueWord:Record<string,string>={reverse:'palms',wrist:'palms',carry:'heavy',hammer:'thumbs'};
  const detailWord:Record<string,string>={reverse:'lower',wrist:'only',carry:'stand',hammer:'elbows'};
  const showCue=reveal(frame,when(scene,cueWord[scene.id],25),7);
  const showDetail=reveal(frame,when(scene,detailWord[scene.id],63),7);
  const countStart=when(scene,'forty',scene.words?.find((word) => word.text === '40')?.from ?? 72);
  const number=Math.round(interpolate(frame,[countStart,countStart+12],[0,40],clamp));
  return <>
    <Art name={scene.asset+'-m'+pose} {...field}
      scale={1} opacity={intro}/>
    <div style={{position:'absolute',left:70,top:228,right:70,display:'grid',gap:18,opacity:intro}}>
      <div style={{display:'flex',gap:23,alignItems:'center'}}>
        <span style={{display:'grid',placeItems:'center',minWidth:105,height:106,borderRadius:20,
          background:blue,color:'#fff',fontSize:76,fontWeight:900,transform:`scale(${Math.min(1.06,numberIn)})`}}>
          {scene.number}</span>
        <span style={{fontSize:78,lineHeight:1,fontWeight:900,letterSpacing:-2}}>{scene.title}</span>
      </div>
      <div style={{display:'flex',gap:16,alignItems:'center',fontWeight:900,fontSize:31}}>
        <span style={{color:'#c1d5fa'}}>{scene.dose}</span>
        <span style={{background:blue,borderRadius:10,padding:'9px 14px',opacity:showCue}}>{scene.cue}</span>
        <span style={{background:scene.id==='wrist'?red:'#245394',borderRadius:10,
          padding:'9px 14px',opacity:showDetail}}>{scene.detail}</span>
      </div>
    </div>
    {scene.id==='carry' && frame>=countStart &&
      <div style={{position:'absolute',right:93,top:440,color:pale,fontWeight:900,fontSize:114,
        textShadow:'0 3px 0 #2553a2',opacity:reveal(frame,countStart,7)}}>{number}<span style={{fontSize:54}}> s</span></div>}
  </>;
}

const planRows=[['Reverse Curl','3 × 12'],['Wrist Curl','3 × 15'],['Farmer Carry','40 s'],['Hammer Curl','3 × 12']];
function PlanCard({frame, mini = false}: {frame:number; mini?:boolean}) {
  return <div style={{background:mini?'#eef5ff':'#183e82',borderRadius:mini?15:31,
    color:mini?'#193c7a':'white',padding:mini?'13px 14px':'27px 38px',boxShadow:'0 10px 28px #0a1c4a55'}}>
    <div style={{fontSize:mini?18:50,fontWeight:900,marginBottom:mini?8:19}}>
      {mini ? 'FOREARM PLAN' : 'Train With A Plan'}</div>
    <div style={{display:'grid',gridTemplateColumns:mini?'1fr':'1fr 1fr',columnGap:30,rowGap:mini?5:13}}>
      {planRows.map(([name,dose],i)=><div key={name} style={{fontSize:mini?12:30,fontWeight:800,
        opacity:mini?1:reveal(frame,4+i*7,9),display:'flex',gap:mini?4:10,alignItems:'center'}}>
        <span style={{color:mini?blue:'#87b9ff'}}>✓</span>{name}{mini && <strong style={{marginLeft:'auto'}}>{dose}</strong>}</div>)}
    </div>
    {mini && <div style={{marginTop:10,borderRadius:7,textAlign:'center',color:'white',background:red,
      fontWeight:900,fontSize:13,padding:4}}>2× A WEEK</div>}
  </div>;
}

function Plan({frame}: {frame:number}) {
  const p=reveal(frame,0,10);
  return <>
    <Art name="redhook" left={62} top={692+40*(1-p)} width={956} height={1034} opacity={p}/>
    <div style={{position:'absolute',left:102,right:102,top:242,opacity:p,
      transform:`translateY(${(1-p)*24}px)`}}><PlanCard frame={frame}/></div>
  </>;
}

function Outro({scene, frame}: {scene:Scene;frame:number}) {
  const p=reveal(frame,0,13);
  const form=reveal(frame,when(scene,'musclemaxx',16)+5,9);
  const shift=reveal(frame,Math.round(scene.frames*.37),15);
  return <>
    <Art name="phone" left={44-600*shift} top={566+120*shift} width={970} height={1050}
      opacity={p*(1-shift*.95)} scale={1-.08*shift}/>
    <div style={{position:'absolute',left:170-590*shift,top:802+108*shift,width:152,
      opacity:p*(1-reveal(shift,.02,.48))}}><PlanCard frame={frame} mini/></div>
    <div style={{position:'absolute',left:140,top:293,opacity:p*(1-shift),
      borderRadius:13,background:blue,padding:'11px 24px',fontSize:35,fontWeight:900}}>MUSCLEMAXX</div>
    <div style={{position:'absolute',left:116,right:112,top:373+5*shift,
      opacity:form,textAlign:'center',transform:`translateX(${(1-shift)*128}px)`}}>
      <div style={{fontSize:82,fontWeight:900,letterSpacing:-3}}>Comment</div>
      <div style={{fontSize:89,marginTop:1,lineHeight:.97,fontWeight:900,letterSpacing:1,color:red}}>MUSCLEMAXX</div>
      <div style={{background:'#f1f5ff',borderRadius:60,padding:'11px 12px 11px 27px',margin:'36px auto 0',
        width:570,display:'flex',justifyContent:'space-between',alignItems:'center',color:canvas,
        textAlign:'left',fontWeight:900,fontSize:29,opacity:shift}}>
        MUSCLEMAXX <span style={{color:'#fff',background:blue,borderRadius:42,padding:'8px 23px'}}>Post</span>
      </div>
      <div style={{textAlign:'center',fontSize:32,marginTop:36,fontWeight:600,color:'#c3d8ff',
        opacity:shift}}>and I’ll send you the full plan</div>
    </div>
  </>;
}

function Shot({scene}: {scene:Scene}) {
  const frame=useCurrentFrame();
  const edge = Math.min(1, (frame+3)/7, (scene.frames-frame+3)/7);
  const content=scene.id==='hook' ? <Hook scene={scene} frame={frame}/>
    : scene.id==='thin' ? <Thin scene={scene} frame={frame}/>
    : scene.id==='checklist' ? <Checklist scene={scene} frame={frame}/>
    : scene.id==='direct' ? <Direct scene={scene} frame={frame}/>
    : scene.id==='setup' ? <Setup scene={scene} frame={frame}/>
    : scene.id==='plan' ? <Plan frame={frame}/>
    : scene.id==='outro' ? <Outro scene={scene} frame={frame}/>
    : <Exercise scene={scene} frame={frame}/>;
  return <AbsoluteFill style={{overflow:'hidden',color:'#fff',fontFamily:font,background:canvas}}>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 50%,#153977 0%,#112c68 71%)'}}/>
    <AbsoluteFill style={{opacity:scene.id==='hook'||scene.id==='thin'?1:.69+.31*edge}}>{content}</AbsoluteFill>
  </AbsoluteFill>;
}

function ForearmFour({scenes, audio}: {scenes: Scene[]; audio: string}) {
  return <AbsoluteFill style={{background:canvas}}>
    <Audio src={staticFile(audio)}/>
    {scenes.map((scene)=><Sequence key={scene.id} from={scene.start} durationInFrames={scene.frames}
      name={scene.title}><Shot scene={scene}/></Sequence>)}
  </AbsoluteFill>;
}
const Root = () => <>
  <Composition id="MuscleMaxxForearmFour" component={ForearmFour}
    width={1080} height={1920} fps={30} durationInFrames={frameCount(timeline)}
    defaultProps={{scenes:timeline,audio:'mix.wav'}}/>
  <Composition id="MuscleMaxxForearmFourCharlie" component={ForearmFour}
    width={1080} height={1920} fps={30} durationInFrames={frameCount(charlieTimeline)}
    defaultProps={{scenes:charlieTimeline,audio:'mix-charlie.wav'}}/>
</>;
registerRoot(Root);
