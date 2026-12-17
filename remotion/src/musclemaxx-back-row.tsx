import React from 'react';
import {AbsoluteFill,Audio,Composition,Img,interpolate,registerRoot,staticFile,useCurrentFrame} from 'remotion';
import words from '../../apps/musclemaxx/projects/back-row-first/production/words.json';
const scenes=[
 {start:0,end:6,art:'hook',title:'ROW FIRST',sub:'BACK DAY',dose:''},
 {start:6,end:15.22,art:'row',title:'Chest-supported\nmachine row',sub:'CHEST ON PAD',dose:'3 × 8–10'},
 {start:15.22,end:24.16,art:'cable',title:'Wide-grip\nseated cable row',sub:'ELBOWS OUT',dose:'3 × 10–12'},
 {start:24.16,end:33.88,art:'fly',title:'Cable\nreverse fly',sub:'SOFT ELBOWS',dose:'2 × 12–15'},
 {start:33.88,end:38.5,art:'row',title:'YOUR BACK DAY',sub:'COMMENT MUSCLEMAXX',dose:''}
];
function Video(){
 const frame=useCurrentFrame(), time=frame/30;
 const scene=scenes.find(s=>time>=s.start&&time<s.end)??scenes[4], local=frame-scene.start*30;
 const show=interpolate(local,[0,12],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const exercise=Boolean(scene.dose);
 const repFrame=Math.max(0,local-24)%150;
 const phase=repFrame < 60 ? (1-Math.cos(Math.PI*repFrame/60))/2
   : repFrame < 75 ? 1 : (1+Math.cos(Math.PI*(repFrame-75)/75))/2;
 const art=exercise ? scene.art+'-rep-'+String(Math.round(phase*20)).padStart(2,'0')+'.jpg' : scene.art+'.png';
 const relevant=words.filter(w=>time>=w.start&&time<w.end)[0];
 return <AbsoluteFill style={{background:'#0a1528',color:'white',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <Img src={staticFile(art)} style={{position:'absolute',width:'100%',height:'100%',objectFit:'cover',transform:`scale(${exercise ? 1 : 1.01+Math.min(local,210)*.00012})`}}/>
  <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(4,12,25,.94) 0%,rgba(4,12,25,.75) 18%,transparent 38%,transparent 63%,rgba(4,12,25,.84) 88%)'}}/>
  <div style={{position:'absolute',left:68,top:95,color:'#a7cafc',fontWeight:900,fontSize:29,letterSpacing:3}}>MUSCLEMAXX</div>
  <div style={{position:'absolute',left:68,right:65,top:175,opacity:show,transform:`translateY(${25*(1-show)}px)`}}>
   <div style={{fontSize:scene.title.length>22?66:82,fontWeight:900,lineHeight:.98,whiteSpace:'pre-line',textShadow:'0 3px 12px #000'}}>{scene.title}</div>
   <div style={{display:'flex',gap:14,marginTop:22,fontWeight:900,fontSize:30}}>
    <span style={{background:'#ed4d49',padding:'10px 15px',borderRadius:7}}>{scene.sub}</span>
    {scene.dose&&<span style={{background:'#224b8d',padding:'10px 15px',borderRadius:7}}>{scene.dose}</span>}
   </div>
  </div>
  {scene.art==='hook'&&<svg style={{position:'absolute',left:69,top:270}} width="430" height="25"><path d="M 4 15 Q 180 0 420 11" fill="none" stroke="#fa514c" strokeWidth="9" strokeLinecap="round" strokeDasharray="450" strokeDashoffset={450*(1-show)}/></svg>}
  {exercise&&local>=42&&local<112&&<svg width="1080" height="1920" style={{position:'absolute',inset:0}}>
    <path d={scene.art==='row'?'M 611 745 Q 666 772 616 867 Q 570 923 544 872 Q 529 830 577 769 Q 596 742 621 748':scene.art==='cable'?'M 238 856 Q 185 883 135 912 M 135 912 L 160 916 M 135 912 L 149 890':'M 410 750 Q 292 765 202 854 M 670 750 Q 788 765 878 854'} pathLength="100" strokeDasharray="100 100" strokeDashoffset={Math.max(0,100-(local-42)*6)} stroke="#ff554b" strokeWidth="8" strokeLinecap="round" fill="none"/>
  </svg>}
  {time>=33.88&&<div style={{position:'absolute',left:70,right:70,top:470,background:'#102b5eec',borderRadius:25,padding:35,fontSize:36,lineHeight:1.8,fontWeight:800}}>01&nbsp; Chest-supported row&nbsp; 3 × 8–10<br/>02&nbsp; Wide-grip cable row&nbsp; 3 × 10–12<br/>03&nbsp; Cable reverse fly&nbsp; 2 × 12–15</div>}
  {relevant&&<div style={{position:'absolute',bottom:240,left:80,right:110,textAlign:'center',fontWeight:900,fontSize:45,textTransform:'uppercase',textShadow:'0 4px 8px #000'}}>{relevant.text}</div>}
  <Audio src={staticFile('mix.wav')}/>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="BackRowFirst" component={Video} width={1080} height={1920} fps={30} durationInFrames={1155}/>);
