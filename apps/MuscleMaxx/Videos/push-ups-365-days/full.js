import * as THREE from 'three';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/montserrat/latin-800.css';
import {createMannequin} from './mannequin.mjs';
import {createStudio,addFloorShadows,createBackdrop,compositeMannequin,compositeMotionSample,motionStrength,motionShutter} from './studio.mjs';
import words from './words.json';
const W=540,H=960, out=document.querySelector('canvas'), ctx=out.getContext('2d',{alpha:false});
const scene=new THREE.Scene(), actor=createMannequin(), camera=new THREE.OrthographicCamera(-2,2,4,-4,.1,30);
scene.add(actor.group);
const renderer=createStudio(scene,W,H), backdrop=createBackdrop(W,H);
addFloorShadows(scene, renderer, actor.group);
const blue='#399BFF', white='#f7f7fc', muted='#a6b0c1';
const edges='#394553';
const clamp=(n)=>Math.min(1,Math.max(n,0));
const ease=n=>{const x=clamp(n);return x*x*(3-2*x);};
const lerp=THREE.MathUtils.lerp;
const shade=document.createElement('canvas'); shade.width=shade.height=128;
const s=shade.getContext('2d'), g=s.createRadialGradient(64,64,0,64,64,64);
g.addColorStop(0,'#00000099');g.addColorStop(1,'#00000000');
s.fillStyle=g;s.fillRect(0,0,128,128);
const map=new THREE.CanvasTexture(shade);
for(const [x,z,w,d] of [[-1.77,-.16,.30,.32],[-1.77,.16,.30,.32],[.83,-.41,.30,.28],[.83,.41,.30,.28]]){
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  plane.rotation.x=-Math.PI/2;plane.position.set(x,.003,z);scene.add(plane);
}
const beats=[
  {start:0,day:1,repStart:.42,repEnd:1.57,reps:1},
  {start:7.38,day:30,repStart:7.57,repEnd:9.74,reps:3},
  {start:12.4,day:100,repStart:12.59,repEnd:16.35,reps:4},
  {start:18.78,day:365,repStart:18.97,repEnd:23.46,reps:6},
  {start:23.46,day:365,repStart:23.46,repEnd:25.8,reps:2},
  {start:28.28,day:365},
  {start:34.72,day:365},
];
const cameraKeys=[
  {time:0,angle:14,width:4.15,target:.52},
  {time:4.25,angle:14,width:4.15,target:.52},
  {time:6.4,angle:-7,width:3.95,target:.54},
  {time:9.65,angle:-23,width:3.98,target:.50},
  {time:14.1,angle:33,width:3.92,target:.52},
  {time:17.4,angle:28,width:3.99,target:.55},
  {time:21.1,angle:7,width:3.93,target:.53},
  {time:24.7,angle:-17,width:3.99,target:.53},
  {time:27.2,angle:-4,width:4.12,target:.52},
  {time:31.1,angle:18,width:4.32,target:.52},
  {time:38.4,angle:31,width:4.05,target:.57},
];
function cameraAt(t){
  const index=cameraKeys.findIndex(key=>key.time>t);
  if(index<0)return cameraKeys.at(-1);
  const from=cameraKeys[index-1], to=cameraKeys[index];
  const mix=ease((t-from.time)/(to.time-from.time));
  return {
    angle:lerp(from.angle,to.angle,mix),
    width:lerp(from.width,to.width,mix),
    target:lerp(from.target,to.target,mix),
  };
}
function poseAt(t,comparison=false){
  const beat=beats.findLast(item=>item.start<=t);
  const {repStart,repEnd,reps}=beat;
  const cycles=comparison
    ? Math.max(0,(Math.min(t,5.81)-.42)*5/(5.81-.42))
    : reps ? reps*clamp((t-repStart)/(repEnd-repStart)) : 0;
  const y=.5+.5*Math.cos(2*Math.PI*cycles);
  return {...cameraAt(t),y,style:'standard',shift:0,tremor:0};
}
function paintActor(f){
  const half=f.width/2, a=THREE.MathUtils.degToRad(f.angle);
  camera.left=-half;camera.right=half;camera.top=half*H/W;camera.bottom=-camera.top;
  camera.updateProjectionMatrix();
  camera.position.set(Math.sin(a)*8,f.target+2.05,Math.cos(a)*8);
  camera.lookAt(0,f.target,0);
  actor.pose(f.y,f.style,f.shift,f.tremor);
  renderer.render(scene,camera);
}
const poses=new Map();
const layer=document.createElement("canvas"); layer.width=W; layer.height=H;
const layerCtx=layer.getContext("2d");
const identity=()=>{};
function actorFrame(t,transform=identity,comparison=false){
  const f=poseAt(t,comparison);
  const samples=motionShutter.map(delay=>poseAt(Math.max(0,t-delay),comparison));
  const strength=motionStrength(f,samples[0]);
  const key=[
    Math.round(f.y*55),Math.round(f.angle*4),Math.round(f.width*100),
    Math.round(f.target*100),Math.round((f.y-samples[0].y)*45),
  ].join(':');
  if(!poses.has(key)){
    layerCtx.clearRect(0,0,W,H);
    if(strength>.09){
      samples.forEach((sample,index)=>{
        paintActor(sample);
        compositeMotionSample(layerCtx,renderer.domElement,strength,index);
      });
    }
    paintActor(f);
    compositeMannequin(layerCtx,renderer.domElement);
    const tile=document.createElement('canvas');
    tile.width=W;
    tile.height=400;
    tile.getContext('2d').drawImage(layer,0,220,W,400,0,0,W,400);
    if(poses.size>=120)poses.delete(poses.keys().next().value);
    poses.set(key,tile);
  }
  ctx.save();
  transform();
  ctx.drawImage(poses.get(key),0,220);
  ctx.restore();
}
function text(label,x,y,size,color=white,align='center',weight=800){
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.font=weight+' '+size+'px Montserrat, Arial';
  ctx.fillStyle=color;ctx.fillText(label,x,y);
}
function digitFace(digit,x,y,width,top,bottom,scale=1,color=white){
  if(bottom<=top)return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x-width/2,y+top,width,bottom-top);
  ctx.clip();
  ctx.translate(x,y);
  ctx.scale(1,scale);
  text(digit,0,-2,47,color);
  ctx.restore();
}
function flipDigit(old,next,x,y,width,phase){
  const reach=30;
  if(next===old || phase>=1){
    text(next,x,y-2,47);
    return;
  }
  const closing=phase<.45;
  const swing=closing?phase/.45:(phase-.45)/.55;
  const scale=Math.max(.015,closing?Math.cos(swing*Math.PI/2):Math.sin(swing*Math.PI/2));
  const edge=reach*scale;
  digitFace(next,x,y,width,-reach,closing?-edge:0);
  digitFace(old,x,y,width,closing?0:edge,reach);
  const tint=closing?'#b8c9dd':blue;
  digitFace(closing?old:next,x,y,width,closing?-edge:0,closing?0:edge,scale,tint);
}
function counter(x,y,day,current,time,start,countAt,tag){
  const digitWidth=33, duration=.24, sampleRate=240;
  const digits=String(current), slots=String(day).length;
  let previous=current, phase=1;
  for(let step=1;step<=Math.floor(duration*sampleRate);step++){
    const before=time-step/sampleRate;
    if(before<start)break;
    const candidate=countAt(before);
    if(candidate===current)continue;
    previous=candidate;
    phase=clamp((step-.5)/(duration*sampleRate));
    break;
  }
  text('DAY '+day,x,y,19,blue);
  const suffix='/ '+day;
  ctx.font='700 28px Montserrat, Arial';
  const suffixWidth=ctx.measureText(suffix).width;
  const left=x-(slots*digitWidth+9+suffixWidth)/2;
  const baseline=y+45;
  const padded=digits.padStart(slots,' ');
  const oldDigits=String(previous).padStart(slots,' ');
  for(let index=0;index<slots;index++){
    flipDigit(oldDigits[index],padded[index],left+(index+.5)*digitWidth,baseline,digitWidth,phase);
  }
  text(suffix,left+slots*digitWidth+9,baseline,28,muted,'left',700);
  if(tag)text(tag,x,y+85,15,muted);
}
const captionWords=words.map(w=>({...w,word:w.word.replace(/MuscleMax\.?/i,'MuscleMaxx.')}));
const merged=[];
for (const w of captionWords){
  const prev=merged.at(-1);
  if(prev && (/^,\d/.test(w.word) || (/^-ups?\b/i.test(w.word) && prev.word.toLowerCase()==='push'))){
    prev.word+=w.word;
    prev.end=w.end;
  }else merged.push(w);
}
const groups=[];
for (const w of merged){
  const last=groups.at(-1);
  if(!last || last.length>=4 || /[.!?]$/.test(last.at(-1).word) || w.start-last.at(-1).end>.36) groups.push([w]);
  else last.push(w);
}
function caption(t){
  const group=groups.find((g,i)=>t>=g[0].start && t<Math.min(groups[i+1]?.[0].start??39,g.at(-1).end+.17));
  if(!group) return;
  let size=35;
  const line=group.map(w=>w.word).join(' ');
  ctx.font='700 '+size+'px Montserrat, Arial';
  const measure=ctx.measureText(line).width;
  if(measure>450)size*=450/measure;
  ctx.font='700 '+size+'px Montserrat, Arial';
  let x=(W-ctx.measureText(line).width)/2;
  ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=8;ctx.shadowOffsetY=3;
  for(const w of group){
    text(w.word,x,704,size,t>=w.start && t<=w.end+.023?blue:white,'left',700);
    x+=ctx.measureText(w.word+' ').width;
  }
  ctx.restore();
}
function render(t){
  const b=beats.findLast(beat=>t>=beat.start);
  ctx.drawImage(backdrop,0,0);
  const takeover=ease((t-4.42)/1.39);
  if(takeover<1){
    const countAt=time=>Number(time>=1.57);
    const done=countAt(t);
    ctx.save();
    ctx.globalAlpha=1-takeover;
    text('ONE MORE PUSH-UP',270,122,34);
    counter(147,223,1,done,t,0,countAt);
    counter(393,223,365,done,t,0,countAt);
    ctx.fillStyle=edges;
    ctx.fillRect(269,216,1,336);
    if(t>=2.5)text('COMPLETE',147,477,25,blue);
    else actorFrame(t,()=>{
      ctx.translate(147-270*.52,478-480*.52);
      ctx.scale(.52,.52);
    });
    text('SAME FIRST REP',270,604,20,muted);
    ctx.restore();

    const scale=lerp(.52,1,takeover), center=lerp(393,270,takeover);
    actorFrame(t,()=>{
      ctx.translate(center-270*scale,478*(1-scale));
      ctx.scale(scale,scale);
    },true);
  }else{
    actorFrame(t);
  }
  if(takeover>0){
    ctx.save();
    ctx.globalAlpha=takeover;
    if(t<28.28){
      if(t>=25.8){
        text('66,795',270,208,80,blue);
        text('PUSH-UPS IN ONE YEAR',270,261,19,white);
      }else{
        const countAt=time=>{
          const elapsed=time-b.start;
          if(time<7.38)return 1;
          if(time<12.4)return Math.min(10,7+Math.floor(elapsed/.78));
          if(time<18.78)return Math.min(20,15+Math.floor(elapsed/.74));
          if(time<23.46)return Math.min(364,346+Math.floor(elapsed*3.7));
          return Math.min(365,363+Math.floor(elapsed/.95));
        };
        const tag=t>=10.35&&t<12.4?'20 TO GO':t>=16.35&&t<18.78?'SET 1 DONE':t>=20.5?'TIME LAPSE':'';
        counter(270,166,b.day,countAt(t),t,b.start,countAt,tag);
        if(t>=18.78){
          const hour=Math.floor(8+15*ease((t-18.78)/5));
          text(String(hour%12||12)+':00 '+(hour>=12?'PM':'AM'),270,601,23,muted);
        }
      }
    }else if(t<34.72){
      text(t<30.56?'+1 EVERY DAY':'SET A REP TARGET',270,205,47,white);
      text(t<30.56?'1  →  30  →  100  →  365':t<33.32?'KEEP YOUR FORM CONSISTENT':'BUILD FROM THERE',270,260,24,blue);
    }else{
      text('Try MuscleMaxx',270,224,46,blue);
    }
    ctx.restore();
  }
  caption(t);
}
await Promise.all([document.fonts.load('700 35px Montserrat'),document.fonts.load('800 42px Montserrat')]);
window.getFullFrame=t=>{render(t);return out.toDataURL('image/jpeg',.94).split(',')[1];};
window.renderFullAt=render;
render(0);
if(!new URLSearchParams(location.search).has('capture')){
  const start=performance.now();
  renderer.setAnimationLoop(now=>render(((now-start)/1000)%39));
}

