import spokenCaptions from './musclemaxx-captions.json';
import * as THREE from 'three';
import { createMannequin } from './mannequin.js';
import { createStudio, createBackdrop, compositeMotionSample } from './studio.mjs';
import { accent } from './palette.js';
import { at,duration,W,H } from './timeline.js';

const output=document.querySelector('canvas');
const ctx=output.getContext('2d',{alpha:false});
const scene=new THREE.Scene();
const actor=createMannequin();
scene.add(actor.group);
const camera=new THREE.OrthographicCamera(-2,2,3.56,-3.56,.1,35);
const renderer=createStudio(scene,W,H);
const background=createBackdrop(W,H);
const white='#f7f7fc', muted='#929eaf';
const clamp = value => Math.min(1,Math.max(0,value));
const ease = value => 1-(1-clamp(value))**3;
const bar=new THREE.Group();
scene.add(bar);
const steel=new THREE.MeshStandardMaterial({color:0x657080,roughness:.58,metalness:.25});
const topSteel=new THREE.MeshStandardMaterial({color:0x8e9bab,roughness:.48,metalness:.30});

function beam(start,end,radius,material) {
  const a=new THREE.Vector3(...start), b=new THREE.Vector3(...end);
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,a.distanceTo(b),12),material);
  mesh.position.copy(a).lerp(b,.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.sub(a).normalize());
  bar.add(mesh);
}
beam([0,3.44,-1.04],[0,3.44,1.04],.036,topSteel);
for(const side of [-1,1]){
  beam([0,-.47,side*1.04],[0,3.44,side*1.04],.04,steel);
  beam([-.46,-.47,side*1.04],[.52,-.47,side*1.04],.039,steel);
}

const accentColor=new THREE.Color(accent);
const baseTorso=new THREE.Color(0xe9eff7);
const selectedText=.2126*accentColor.r+.7152*accentColor.g+.0722*accentColor.b>.179?'#070b12':white;

function actorFrame(frame,draw=true){
  const angle=THREE.MathUtils.degToRad(frame.angle);
  const width=frame.width;
  const pull = frame.style==='muscle'?frame.pull:Math.min(1,frame.pull);
  const headTop = 3.01 + 1.10*Math.min(1,Math.max(.52,pull)) + Math.max(0,pull-1)*1.75;
  const minimum = frame.time>=25.83 ? 360 : frame.time>=19.02&&frame.time<20.72 ? 376 : frame.time>=8.40&&frame.time<9.66 ? 356 : 298;
  const palmClose=frame.shot===10.54||frame.shot===11.133;
  const target=frame.idle||palmClose?frame.target:Math.max(frame.target,headTop-(480-minimum)*width/W);
  camera.left=-width/2; camera.right=width/2;
  camera.top=width*H/(2*W); camera.bottom=-camera.top;
  camera.updateProjectionMatrix();
  camera.position.set(Math.sin(angle)*8,target+.34,Math.cos(angle)*8);
  camera.lookAt(Math.cos(angle)*frame.pan,target,-Math.sin(angle)*frame.pan);
  camera.rotateZ(THREE.MathUtils.degToRad(frame.roll));
  const back=frame.side ? .75*ease(frame.elapsed/.22) : 0;
  actor.parts.torso.material.color.copy(baseTorso).lerp(accentColor,back);
  if(frame.idle){
    actor.stand(frame.time,frame.opening?'clasp':'neutral');
    actor.group.position.x=.22;
    actor.group.position.y=-.31;
  } else {
    actor.group.position.set(0,0,0);
    actor.hang(frame.style==='muscle'?frame.pull:Math.min(1,frame.pull),frame.sway,frame.style,frame.time);
  }
  if(draw)renderer.render(scene,camera);
}

function text(label,x,y,size=22,color=white,align='center') {
  ctx.font=size+'px "Lilita One", Arial, sans-serif';
  ctx.fillStyle=color;
  ctx.textAlign=align;
  ctx.textBaseline='middle';
  ctx.fillText(label,x,y);
}
function line(points,color,width=2) {
  ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.strokeStyle=color;
  ctx.lineWidth=width;
  ctx.lineCap='round';
  ctx.stroke();
}
function dot(x,y,r,color) {
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.fillStyle=color;
  ctx.fill();
}
function graphics(frame){
  const t=frame.time;
  if(frame.reps!==null){
    const annual=t>=22.05;
    const x=172,y=177,w=245;
    const value=clamp(frame.reps/(annual?365:30));
    ctx.save();
    ctx.globalAlpha=ease((t-3.72)/.15)*(1-clamp((t-25.59)/.26));
    text(String(frame.reps),66,176,35,frame.reps===365?accent:white,'left');
    line([[x,y],[x+w,y]],'#59677869',3);
    if(value>0)line([[x,y],[x+w*value,y]],accent,3);
    for(const f of annual?[value]:[0,.23,.5,1])dot(x+w*f,y,3.8,f<=value?accent:'#495668');
    ctx.restore();
  }
  if(t>=8.40&&t<9.66){
    for(let index=0;index<3;index++){
      const enter=ease((t-8.40-index*.18)/.21);
      if(enter<=0)continue;
      ctx.save();
      ctx.globalAlpha=enter;
      ctx.translate(219+50*index,321+8*(1-enter));
      ctx.beginPath();ctx.roundRect(-18,-16,36,32,14);
      ctx.fillStyle=accent;ctx.fill();
      text(String(index+1),0,1,15,selectedText);
      ctx.restore();
    }
  }
  if(t>=19.02&&t<20.72){
    ctx.save();
    ctx.globalAlpha=ease((t-19.02)/.20)*(1-clamp((t-20.42)/.30));
    const count=Math.max(1,Math.floor(30*ease((t-19.04)/.94)));
    for(let i=0;i<count;i++){
      const height=5+i*2.55;
      ctx.fillStyle=accent;
      ctx.fillRect(139+i*8.1,359-height,6.5,height);
    }
    line([[134,360],[387,360]],'#6e81945a',1.5);
    ctx.restore();
  }
  if(t<25.83)return;
  const current=t>=28.77?2:t>=27.83?1:0;
  ['PULL-UP','MUSCLE-UP','ONE-ARM'].forEach((label,i)=>{
    const enter=ease((t-25.83-i*.06)/.22);
    const active=i===current;
    const activeAt=[25.83,27.83,28.77][i];
    const bump=active?.06*Math.sin(Math.PI*clamp((t-activeAt)/.24)):0;
    const x=91+124*i;
    ctx.save();
    ctx.globalAlpha=enter;
    ctx.translate(x+54,325+(1-enter)*7);
    ctx.scale(1+bump,1+bump);
    ctx.beginPath();ctx.roundRect(-54,-15,108,30,15);
    ctx.fillStyle=active?accent:'#171c25';ctx.fill();
    ctx.strokeStyle=active?accent:'#546072';ctx.stroke();
    text(label,0,1,15,active?selectedText:muted);
    if(i<2)text('▸',62,0,15,muted);
    ctx.restore();
  });
}
function render(seconds){
  const frame=at(seconds);
  const spoken = spokenCaptions.findLast(([start]) => start <= seconds);
  frame.caption = spoken && seconds <= spoken[1] + .10 ? spoken[2] : '';
  frame.captionAge = spoken ? seconds - spoken[0] : 0;
  if (/^MuscleMaxx$/i.test(frame.caption)) frame.accented = true;

  ctx.drawImage(background,0,0);
  if(frame.title){
    ctx.save();
    ctx.globalAlpha=.55+.45*ease(frame.elapsed/.23);
    text(frame.title,W/2,468,frame.title.length>6?104:133,'#8196b516');
    ctx.restore();
  }
  const old=at(Math.max(0,seconds-.033));
  const delta=Math.abs(frame.pull-old.pull);
  if(old.shot===frame.shot&&!old.idle&&!frame.idle&&delta>.095){
    actorFrame(old);
    compositeMotionSample(ctx,renderer.domElement,Math.min(1,delta*2.8),0);
  }
  actorFrame(frame);
  ctx.drawImage(renderer.domElement,0,0);
  graphics(frame);
  if(frame.caption){
    const enter=ease((frame.captionAge+.014)/.105);
    ctx.save();
    ctx.translate(W/2,255+5*(1-enter));
    ctx.scale(.92+.08*enter,.92+.08*enter);
    ctx.globalAlpha=.38+.62*enter;
    ctx.shadowColor='#07090d';
    ctx.shadowBlur=3;
    ctx.shadowOffsetY=2;
    const size=/^(365|465)$/.test(frame.caption)?83:frame.caption.length>10?53:65;
    text(frame.caption,0,0,size,frame.accented?accent:white);
    ctx.restore();
  }
}
await document.fonts.load('62px "Lilita One"');
window.renderFullAt=render;
window.inspectBarClearance=seconds=>{
  actorFrame(at(seconds),false);
  scene.updateMatrixWorld(true);
  const {head}=actor.parts;
  const a=head.localToWorld(new THREE.Vector3(-.114,0,0));
  const b=head.localToWorld(new THREE.Vector3(.114,0,0));
  const dx=b.x-a.x,dy=b.y-a.y;
  const position=clamp((-a.x*dx+(3.44-a.y)*dy)/(dx*dx+dy*dy));
  // The crossbar spans the full head width. Bound the scaled capsule by its largest radius.
  return Math.hypot(a.x+position*dx,a.y+position*dy-3.44)-.246*1.04-.036;
};
window.getFullFrame=seconds=>{
  render(seconds);
  return output.toDataURL('image/jpeg',.95).split(',')[1];
};
render(0);
if(!new URLSearchParams(location.search).has('capture')){
  const start=performance.now();
  renderer.setAnimationLoop(now=>render(((now-start)/1000)%duration));
}
