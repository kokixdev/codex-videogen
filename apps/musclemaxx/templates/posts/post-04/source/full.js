import spokenCaptions from './musclemaxx-captions.json';
import * as THREE from 'three';
import { createMannequin } from './mannequin.js';
import { createStudio,createBackdrop,motionStrength,compositeMotionSample } from './studio.mjs';
import { accent } from './palette.js';
import { at,duration,W,H } from './timeline.js';

const output=document.querySelector('canvas');
const ctx=output.getContext('2d',{alpha:false});
const scene=new THREE.Scene();
const actor=createMannequin();
scene.add(actor.group);
const camera=new THREE.OrthographicCamera(-2,2,3.56,-3.56,.1,35);
const renderer=createStudio(scene,W,H);
const backdrop=createBackdrop(W,H);
const clamp=x=>Math.max(0,Math.min(x,1));
const ease=x=>1-(1-clamp(x))**3;
const white='#f7f7fc', muted='#8793a4';
const hue=new THREE.Color(accent);
const ink=.2126*hue.r+.7152*hue.g+.0722*hue.b>.179?'#070d17':white;

const stamp=Object.assign(document.createElement('canvas'),{width:96,height:96});
const sx=stamp.getContext('2d');
const gradient=sx.createRadialGradient(48,48,0,48,48,47);
gradient.addColorStop(0,'#000d');
gradient.addColorStop(.52,'#0007');
gradient.addColorStop(1,'#0000');
sx.fillStyle=gradient;
sx.fillRect(0,0,96,96);
const shadowMap=new THREE.CanvasTexture(stamp);
function shadow(x,z,width,depth){
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),new THREE.MeshBasicMaterial({
    map:shadowMap,transparent:true,depthWrite:false
  }));
  mesh.rotation.x=-Math.PI/2;
  mesh.position.set(x,.005,z);
  scene.add(mesh);
  return mesh;
}
const bodyShadow=shadow(-.30,.05,5.4,1.63);
const contact=[shadow(.81,-.41,.63,.49),shadow(.81,.41,.63,.49)];

function actorFrame(frame){
  const angle=THREE.MathUtils.degToRad(frame.angle);
  const width=frame.width*(frame.rest?.81:1);
  const target=frame.target;
  const pan=(frame.pan??0)+(frame.rest?-.50:-.30*(frame.collapse??0));
  camera.left=-width/2; camera.right=width/2;
  camera.top=width*H/(2*W); camera.bottom=-camera.top;
  camera.updateProjectionMatrix();
  camera.position.set(8*Math.sin(angle),target+frame.elevation,8*Math.cos(angle));
  camera.lookAt(Math.cos(angle)*pan,target,-Math.sin(angle)*pan);
  camera.rotateZ(THREE.MathUtils.degToRad(frame.roll??0));
  bodyShadow.visible=!frame.standing&&!frame.miniature;
  bodyShadow.material.opacity=.73+.23*(1-frame.y);
  contact.forEach((mesh,i)=>{
    mesh.visible=bodyShadow.visible&&(frame.style!=='one-arm'||i===1);
    const width=frame.style==='archer'?.98:frame.style==='one-arm'?.27:.41;
    mesh.position.z=(i?1:-1)*width;
    mesh.material.opacity=.67;
  });
  if(frame.standing)actor.stand(frame.time,frame.standing);
  else actor.pose(frame.y,frame.style,frame.shift,frame.tremor,frame.rest?1:frame.collapse);
  renderer.render(scene,camera);
}

const tiles=Array.from({length:10},(_,i)=>{
  actorFrame({angle:10,width:4.15,target:.92,elevation:2.0,
    y:.5+.47*Math.cos(i*Math.PI/5),miniature:true,time:0});
  const cell=Object.assign(document.createElement('canvas'),{width:156,height:75});
  cell.getContext('2d').drawImage(renderer.domElement,0,367,W,258,0,0,156,75);
  return cell;
});
function text(label,x,y,size,color=white,align='center'){
  ctx.font=size+'px "Lilita One", Arial, sans-serif';
  ctx.fillStyle=color;
  ctx.textAlign=align;
  ctx.textBaseline='middle';
  ctx.fillText(label,x,y);
}
function montage(frame){
  const week=frame.grid==='week';
  const start=week?6.20:frame.grid==='total'?19.10:1.93;
  const rate=week?5.9:frame.grid==='total'?119:46;
  const count=Math.min(week?7:30,Math.floor((frame.time-start)*rate)+1);
  for(let i=0;i<count;i++){
    const phase=ease((frame.time-start-i/rate)/.18);
    const row=Math.floor(i/3), col=i%3;
    const width=(week?314-i*12:100+row*1.2)*(.88+phase*.12);
    const x=week?235+i*7:W/2+(col-1)*(99+row*1.2);
    const y=week?817-i*77:312+row*43;
    const tile=tiles[(i*3+Math.floor(frame.time*16))%tiles.length];
    ctx.save();
    ctx.globalAlpha=phase;
    ctx.translate(x,y+31*(1-phase));
    ctx.drawImage(tile,-width/2,-width*.20,width,width*.45);
    text(String(i+1),week?width/2+29:0,week?4:width*.22,week?19:13,i===29?accent:muted);
    ctx.restore();
  }
}
function progression(frame){
  const t=frame.time;
  if(t<3.72||t>=28.40)return;
  const annual=t>=22.90;
  const x=195,y=177,width=222;
  const progress=clamp(annual?frame.today/365:frame.today/30);
  ctx.save();
  ctx.globalAlpha=ease((t-3.72)/.15)*(1-clamp((t-27.98)/.42));
  text(String(frame.today),66,177,34,frame.today===365?accent:white,'left');
  text('TODAY',66,198,11,muted,'left');
  text('TOTAL',x,198,11,muted,'left');
  text(frame.total.toLocaleString('en-US'),x+48,197,19,white,'left');
  ctx.fillStyle='#56637566';
  ctx.beginPath(); ctx.roundRect(x,y-1.5,width,3,1.5); ctx.fill();
  ctx.fillStyle=accent;
  if(progress>0){
    ctx.beginPath(); ctx.roundRect(x,y-1.5,width*progress,3,1.5); ctx.fill();
  }
  for(const step of annual?[progress]:[0,.205,.48,1]){
    ctx.beginPath(); ctx.arc(x+width*step,y,annual?3.0:3.8,0,Math.PI*2);
    ctx.fillStyle=step<=progress?accent:'#2c3542'; ctx.fill();
    ctx.strokeStyle=step<=progress?'#d7eaff':'#606b7c'; ctx.lineWidth=1; ctx.stroke();
  }
  if(annual)text('365 DAYS',x+width,164,10,muted,'right');
  ctx.restore();
}
function variations(frame){
  if(frame.time<26.40)return;
  ['PUSH-UP','ARCHER','ONE-ARM'].forEach((label,i)=>{
    const entered=ease((frame.time-26.40-i*.06)/.23);
    const selectedAt=[27.54,28.32,29.43][i];
    const active=frame.time>=selectedAt&&(i===2||frame.time<[28.32,29.43][i]);
    const bump=active?.06*Math.sin(Math.PI*clamp((frame.time-selectedAt)/.22)):0;
    const x=91+i*124;
    ctx.save();
    ctx.globalAlpha=entered;
    ctx.translate(x+54,325+(1-entered)*7);
    ctx.scale(1+bump,1+bump);
    ctx.beginPath();
    ctx.roundRect(-54,-15,108,30,15);
    ctx.fillStyle=active?accent:'#171c26';
    ctx.fill();
    ctx.strokeStyle=active?accent:'#637083';
    ctx.stroke();
    text(label,0,1,15,active?ink:muted);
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

  ctx.drawImage(backdrop,0,0);
  ctx.save();
  ctx.globalAlpha=frame.grid?.10:.48+.52*ease(frame.elapsed/.24);
  text(frame.title,W/2,438,frame.title.length>6?108:138,frame.rest?'#8e9cb326':'#8198b91e');
  ctx.restore();
  if(frame.grid)montage(frame);
  else{
    const old=at(Math.max(0,seconds-.033));
    if(old.shot===frame.shot&&!old.grid&&!frame.standing&&!frame.rest){
      const strength=motionStrength(frame,old);
      if(strength>.12){
        actorFrame(old);
        compositeMotionSample(ctx,renderer.domElement,strength,0);
      }
    }
    actorFrame(frame);
    ctx.drawImage(renderer.domElement,0,0);
  }
  progression(frame);
  variations(frame);
  if(frame.caption){
    const enter=ease((frame.captionAge+.015)/.105);
    ctx.save();
    ctx.translate(W/2,255+5*(1-enter));
    ctx.scale(.91+enter*.09,.91+enter*.09);
    ctx.globalAlpha=.36+.64*enter;
    ctx.shadowColor='#07090d';
    ctx.shadowBlur=3;
    ctx.shadowOffsetY=2;
    text(frame.caption,0,0,/^(465|365)$/.test(frame.caption)?83:frame.caption.length>10?53:66,frame.accented?accent:white);
    ctx.restore();
  }
}
await document.fonts.load('62px "Lilita One"');
window.renderFullAt=render;
window.getFullFrame=seconds=>{
  render(seconds);
  return output.toDataURL('image/jpeg',.95).split(',')[1];
};
render(0);
if(!new URLSearchParams(location.search).has('capture')){
  const start=performance.now();
  renderer.setAnimationLoop(now=>render(((now-start)/1000)%duration));
}
