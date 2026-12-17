import spokenCaptions from './musclemaxx-captions.json';
import framing from './framing.json';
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
  const minimum = frame.time>=25.1 ? 369 : frame.time>=19.02&&frame.time<20.72 ? 376 : frame.time>=8.40&&frame.time<9.66 ? 356 : 298;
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
 const correction = correctHeadFraming(frame);
 if(draw)renderer.render(scene,camera);
 return correction;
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
    const secs=frame.reps;
    const pad=n=>String(n).padStart(2,'0');
    const display=secs>=3600?Math.floor(secs/3600)+':'+pad(Math.floor(secs/60)%60)+':'+pad(secs%60):Math.floor(secs/60)+':'+pad(secs%60);
    text(display,62,175,secs>=3600?28:34,secs===300||secs===120?accent:white,'left');
    const p=clamp(secs/(t>=21.3?3650:300));
    line([[189,175],[418,175]],'#59677869',3);
    if(p>0)line([[189,175],[189+229*p,175]],accent,3);
    for(const f of t>=21.3?[p]:[0,.23,.4,1])dot(189+229*f,175,3.8,f<=p?accent:'#495668');
  }
  if(t>=26.54&&t<27.73){
    const f=ease((t-26.54)/.20);
    ctx.save();ctx.globalAlpha=f;
    line([[148,539],[195,539],[217,563]],accent,2);
    dot(217,563,4,accent);
    text('PULL DOWN',145,522,14,accent);ctx.restore();
  }
  if(t<25.1)return;
  const current=t>=27.73?2:t>=26.3?1:0;
  ['DEAD HANG','SHOULDERS DOWN','PULL-UP'].forEach((label,i)=>{
    const enter=ease((t-25.1-i*.06)/.22);
    ctx.save();ctx.globalAlpha=enter;
    ctx.translate(145+124*i,325+(1-enter)*6);
    ctx.beginPath();ctx.roundRect(-55,-14,110,28,14);
    ctx.fillStyle=i===current?accent:'#171c25';ctx.fill();
    ctx.strokeStyle=i===current?accent:'#546072';ctx.stroke();
    text(label,0,0,label.length>12?11:13,i===current?selectedText:muted);
    ctx.restore();
  });
}
const config={cueEffects:[[12.88,14.20,'shake']]};
function actorTransform(frame){
 const similar=framing.filter(row=>row[4]===-1);
 const a=similar.findLast(row=>row[0]<=frame.time),b=similar.find(row=>row[0]>frame.time);
 const left=a??b,right=b??a;
 const tracked=left&&right&&Math.min(Math.abs(frame.time-left[0]),Math.abs(frame.time-right[0]))<.43;
 const u=tracked&&left!==right?clamp((frame.time-left[0])/(right[0]-left[0])):0;
 const value=(i,base)=>tracked?left[i]+(right[i]-left[i])*u:base;
 const zoom=value(1,1),x=value(2,0);
 const y=!frame.idle?Math.max(0,value(3,0)):value(3,0);
 const shake=(config.cueEffects??[]).some(([a,b,name])=>name==='shake'&&a<=frame.time&&frame.time<b);
 return {zoom,x:x+(shake?1.7*Math.sin(frame.time*121):0),y,roll:shake?.0027*Math.sin(frame.time*94):0};
}
// The head is a capsule. Project its center segment and conservatively bound
// the rounded ends so a crop cannot remove any part of the rendered mesh.
const headStart = new THREE.Vector3();
const headEnd = new THREE.Vector3();
const headRadius = .246 * 1.04;

function headBounds() {
  camera.updateMatrixWorld(true);
  const { head } = actor.parts;
  headStart.set(-.114,0,0);
  headEnd.set(.114,0,0);
  head.localToWorld(headStart).project(camera);
  head.localToWorld(headEnd).project(camera);
  const rx = 2 * headRadius / (camera.right-camera.left);
  const ry = 2 * headRadius / (camera.top-camera.bottom);
  return [
    (1+Math.min(headStart.x,headEnd.x)-rx)*W/2,
    (1-Math.max(headStart.y,headEnd.y)-ry)*H/2,
    (1+Math.max(headStart.x,headEnd.x)+rx)*W/2,
    (1-Math.min(headStart.y,headEnd.y)+ry)*H/2
  ];
}

function correctHeadFraming(frame) {
  const bounds = headBounds();
  const { zoom, x, y } = actorTransform(frame);
  const padding = 22;
  function offset(lo,hi,size,shift) {
    const center = size/2;
    const safeLo = Math.max(padding,center+(padding-center-shift)/zoom);
    const safeHi = Math.min(size-padding,center+(size-padding-center-shift)/zoom);
    const minimum = safeLo-lo, maximum = safeHi-hi;
    return minimum<=maximum?Math.min(maximum,Math.max(minimum,0)):(minimum+maximum)/2;
  }
  const dx = offset(bounds[0],bounds[2],W,x);
  const dy = offset(bounds[1],bounds[3],H,y);
  camera.projectionMatrix.elements[12] += dx*2/W;
  camera.projectionMatrix.elements[13] -= dy*2/H;
  return Math.hypot(dx,dy);
}

function headFrameCheck(frame) {
  const bounds = headBounds();
  const { zoom, x, y, roll } = actorTransform(frame);
  let margin = Math.min(bounds[0],bounds[1],W-bounds[2],H-bounds[3]);
  const cos = Math.cos(roll), sin = Math.sin(roll);
  for (const u of [bounds[0],bounds[2]]) for (const v of [bounds[1],bounds[3]]) {
    const sx = (u-W/2)*zoom, sy = (v-H/2)*zoom;
    const px = W/2+x+cos*sx-sin*sy, py = H/2+y+sin*sx+cos*sy;
    margin = Math.min(margin,px,py,W-px,H-py);
  }
  return margin;
}


function drawActor(frame,alpha=1){
 const {zoom,x,y,roll}=actorTransform(frame);
 ctx.save();
 ctx.globalAlpha=alpha;
 if(alpha<1)ctx.filter='blur(2px)';
 ctx.translate(W/2+x,H/2+y);
 ctx.rotate(roll);
 ctx.scale(zoom,zoom);
 ctx.drawImage(renderer.domElement,-W/2,-H/2);
 ctx.restore();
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
    drawActor(old,Math.min(.15,delta*.39));
  }
  actorFrame(frame);
  drawActor(frame);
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
window.inspectHeadFrame=seconds=>{
  const frame=at(seconds);
  if(frame.mode==='grid'||frame.mode==='phone')return null;
  const shift=actorFrame(frame,false);
  return {shift,margin:headFrameCheck(frame)};
};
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
