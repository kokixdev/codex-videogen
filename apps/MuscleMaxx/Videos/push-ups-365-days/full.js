import * as THREE from 'three';
import '@fontsource/lilita-one/latin-400.css';
import {createMannequin} from './mannequin.mjs';
import {createStudio,createBackdrop,compositeMannequin,compositeMotionSample,motionStrength,motionShutter} from './studio.mjs';
import words from './words.json';
const W=540,H=960, out=document.querySelector('canvas'), ctx=out.getContext('2d',{alpha:false});
const scene=new THREE.Scene(), actor=createMannequin(), camera=new THREE.OrthographicCamera(-2,2,4,-4,.1,30);
scene.add(actor.group);
const renderer=createStudio(scene,W,H), backdrop=createBackdrop(W,H);
const coral='#ff9a7c', white='#f7f7fc', muted='#a6b0c1';
const ink='#111720', edges='#394553';
const clamp=(n)=>Math.min(1,Math.max(n,0));
const ease=n=>{const x=clamp(n);return x*x*(3-2*x);};
const lerp=THREE.MathUtils.lerp;
const shade=document.createElement('canvas'); shade.width=shade.height=128;
const s=shade.getContext('2d'), g=s.createRadialGradient(64,64,0,64,64,64);
g.addColorStop(0,'#000000cc');g.addColorStop(1,'#00000000');
s.fillStyle=g;s.fillRect(0,0,128,128);
const map=new THREE.CanvasTexture(shade);
for(const [x,z,w,d] of [[-.3,0,4.6,1.6],[-1.77,0,.6,.72],[.83,-.41,.46,.48],[.83,.41,.46,.48]]){
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  plane.rotation.x=-Math.PI/2;plane.position.set(x,.003,z);scene.add(plane);
}
const beats=[
  {start:0,end:7.38,day:1,angle:14,width:4.15,period:1.15},
  {start:7.38,end:12.4,day:30,angle:-21,width:4.08,period:.82},
  {start:12.4,end:18.78,day:100,angle:35,width:3.83,period:.86},
  {start:18.78,end:23.46,day:365,angle:9,width:4.04,period:.76},
  {start:23.46,end:28.28,day:365,angle:-14,width:4.09,period:1.14},
  {start:28.28,end:34.72,day:365,angle:22,width:4.35,period:2.3},
  {start:34.72,end:39,day:365,angle:30,width:4.26,period:2.2},
];
function poseAt(t,b){
  const local=t-b.start;
  const moving=b.start<28.28;
  const travel=b.start===0?clamp((local-.42)/b.period):Math.max(0,(local-.19)/b.period);
  const cycle=moving?travel%1:0;
  const pause=(b.start===7.38 && t>9.74)||(b.start===12.4 && t>16.35)||(b.start===23.46 && t>25.8);
  const y=pause?1:1-.5*(1-Math.cos(2*Math.PI*cycle));
  return {y,angle:b.angle,width:b.width,target:.52,style:'standard',shift:0,tremor:0};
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
function actorFrame(t,b,transform=()=>{}){
  const f=poseAt(t,b), last=poseAt(Math.max(b.start,t-motionShutter[0]),b);
  const strength=motionStrength(f,last);
  const key=b.start+":"+Math.round(f.y*45)+":"+Math.round(last.y*25);
  if(!poses.has(key)){
    layerCtx.clearRect(0,0,W,H);
    if(strength>.09){
    motionShutter.forEach((delay,index)=>{
      paintActor(poseAt(Math.max(b.start,t-delay),b));
      compositeMotionSample(layerCtx,renderer.domElement,strength,index);
    });
  }
    paintActor(f);
    compositeMannequin(layerCtx,renderer.domElement);
    const tile=document.createElement("canvas"); tile.width=W; tile.height=340;
    tile.getContext("2d").drawImage(layer,0,260,W,340,0,0,W,340);
    poses.set(key,tile);
  }
  ctx.save();
  transform();
  ctx.drawImage(poses.get(key),0,260);
  ctx.restore();
}
function rect(x,y,w,h,r,fill,stroke){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}
}
function text(label,x,y,size,color=white,align='center'){
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.font=size+'px "Lilita One", Arial';
  ctx.fillStyle=color;ctx.fillText(label,x,y);
}
function progress(x,y,w,portion){
  rect(x,y,w,5,2.5,edges);
  if(portion>0)rect(x,y,w*portion,5,2.5,coral);
}
function counter(x,y,width,day,count,tag){
  rect(x,y,width,104,16,ink,edges);
  text('DAY '+day,x+16,y+23,17,muted,'left');
  text(count.toLocaleString('en-US')+' / '+day,x+16,y+58,35,white,'left');
  if(tag)text(tag,x+width-16,y+24,16,coral,'right');
  progress(x+16,y+85,width-32,count/day);
}
const captionWords=words.map(w=>({...w,word:w.word.replace(/MuscleMax\.?/i,'MuscleMaxx.')}));
const merged=[];
for (const w of captionWords){
  const prev=merged.at(-1);
  if(prev && (/^,\d/.test(w.word) || (w.word.startsWith('-ups') && prev.word.toLowerCase()==='push'))){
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
  let size=38;
  const line=group.map(w=>w.word).join(' ');
  ctx.font=size+'px "Lilita One"';
  const measure=ctx.measureText(line).width;
  if(measure>450)size*=450/measure;
  ctx.font=size+'px "Lilita One"';
  let x=(W-ctx.measureText(line).width)/2;
  ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=8;ctx.shadowOffsetY=3;
  for(const w of group){
    text(w.word,x,704,size,t>=w.start && t<=w.end+.023?coral:white,'left');
    x+=ctx.measureText(w.word+' ').width;
  }
  ctx.restore();
}
function render(t){
  const b=beats.findLast(beat=>t>=beat.start), local=t-b.start;
  ctx.drawImage(backdrop,0,0);
  if(t>=20.2 && t<25.8){
    ctx.fillStyle='rgba(2,6,18,'+(.34*ease((t-20.2)/2.9))+')';ctx.fillRect(0,0,W,H);
  }
  text('ONE MORE PUSH-UP',36,104,22,white,'left');
  text('365 DAYS',504,104,19,coral,'right');
  rect(36,126,468,1,0,edges);
  if(t<5.24){
    const done=t>=1.57?1:0;
    counter(36,167,222,1,done,done?'DONE':'');
    counter(282,167,222,365,done,'');
    rect(269,290,1,318,0,edges);
    for(const x of [147,393]){
      if(x===147 && t>=2.5){text('COMPLETE',147,477,25,coral);continue;}
      const poseTime=x===393&&done ? .42+((t-1.57)%1.15) : t;
      actorFrame(poseTime,b,()=>{
        ctx.translate(x-270*.52,478-480*.52);
        ctx.scale(.52,.52);
      });
    }
    text('SAME FIRST REP',270,604,20,muted);
  }else{
    actorFrame(t,b);
    if(t<28.28){
      if(t>=25.8){
        text('66,795',270,227,91,coral);
        text('PUSH-UPS IN ONE YEAR',270,288,22,white);
      }else{
        const count=t<7.38?1:t<12.4?Math.min(10,7+Math.floor(local/.78)):t<18.78?Math.min(20,15+Math.floor(local/.74)):t<23.46?Math.min(364,346+Math.floor(local*3.7)):Math.min(365,363+Math.floor(local/.95));
        const tag=t>=10.35&&t<12.4?'20 TO GO':t>=16.35&&t<18.78?'SET 1 DONE':t>=20.5?'TIME LAPSE':'';
        counter(77,164,386,b.day,count,tag);
        if(t>=18.78){
          const hour=Math.floor(8+15*ease((t-18.78)/5));
          text(String(hour%12||12)+':00 '+(hour>=12?'PM':'AM'),270,601,23,muted);
        }
      }
    }else if(t<34.72){
      text(t<30.56?'+1 EVERY DAY':'SET A REP TARGET',270,205,47,white);
      text(t<30.56?'1  →  30  →  100  →  365':t<33.32?'KEEP YOUR FORM CONSISTENT':'BUILD FROM THERE',270,260,24,coral);
    }else{
      ctx.fillStyle='rgba(6,8,12,.45)';ctx.fillRect(0,0,W,H);
      rect(94,187,352,89,23,'#ff9a7c');
      text('Try MuscleMaxx',270,232,43,'#111720');
    }
  }
  caption(t);
  progress(36,802,468,t/39);
}
await document.fonts.load('38px "Lilita One"');
window.getFullFrame=t=>{render(t);return out.toDataURL('image/jpeg',.94).split(',')[1];};
window.renderFullAt=render;
render(0);
if(!new URLSearchParams(location.search).has('capture')){
  const start=performance.now();
  renderer.setAnimationLoop(now=>render(((now-start)/1000)%39));
}

