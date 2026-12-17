import spokenCaptions from './musclemaxx-captions.json';
import * as THREE from 'three';
import { createMannequin } from './mannequin.js';
import { createStudio, createBackdrop, motionStrength, compositeMotionSample } from './studio.mjs';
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

const shadowCanvas=Object.assign(document.createElement('canvas'),{width:96,height:96});
const shadowCtx=shadowCanvas.getContext('2d');
const gradient=shadowCtx.createRadialGradient(48,48,0,48,48,47);
gradient.addColorStop(0,'#000c');
gradient.addColorStop(1,'#0000');
shadowCtx.fillStyle=gradient;
shadowCtx.fillRect(0,0,96,96);
const shade=new THREE.Mesh(new THREE.PlaneGeometry(5,1.65),new THREE.MeshBasicMaterial({
  map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false,opacity:.82
}));
shade.rotation.x=-Math.PI/2;
shade.position.x=-.38;
scene.add(shade);

function actorFrame(frame,mode=frame.mode) {
  const hanging=mode==='bar'||mode==='barClose';
  const upright=mode==='stand';
  const split=frame.split;
  const angle=THREE.MathUtils.degToRad(hanging&&split ? -82+frame.phase*12 : frame.angle);
  const width=hanging&&split ? 4.0 : frame.width;
  const target=hanging&&split ? 1.78 : frame.target;
  camera.left=-width/2;
  camera.right=width/2;
  camera.top=width*H/(2*W);
  camera.bottom=-camera.top;
  camera.updateProjectionMatrix();
  camera.position.set(Math.sin(angle)*8,target+(hanging?.32:frame.elevation),Math.cos(angle)*8);
  const pan=frame.pan??0;
  camera.lookAt(Math.cos(angle)*pan,target,-Math.sin(angle)*pan);
  camera.rotateZ(THREE.MathUtils.degToRad(frame.roll??0));
  bar.visible=hanging;
  shade.visible=!hanging&&!upright;
  shade.material.opacity=.70+.24*(1-frame.y);
  if(hanging) actor.hang(frame.pull??0,frame.sway??0,frame.effort?ease((frame.time-(split?21.02:6.67))/.17):0,frame.time);
  else if(upright) actor.stand(frame.time,frame.standing);
  else actor.pose(frame.y,frame.style,frame.shift,frame.tremor);
  renderer.render(scene,camera);
}

function tileImages(mode,count) {
  return Array.from({length:count},(_,index)=>{
    actorFrame({
      mode,angle:mode==='bar'?-72-index*4:12,width:mode==='bar'?3.6:4.2,
      target:mode==='bar'?1.67:1.02,elevation:2.05,y:.5+.48*Math.cos(index*.84),
      pull:.12+.11*Math.sin(index),sway:.025*Math.sin(index),time:index*.12
    });
    const hanging=mode==='bar';
    const tile=Object.assign(document.createElement('canvas'),{width:120,height:hanging?170:68});
    tile.getContext('2d').drawImage(renderer.domElement,hanging?75:0,hanging?145:350,hanging?390:W,hanging?660:350,0,0,tile.width,tile.height);
    return tile;
  });
}
const floorTiles=tileImages('floor',8), barTiles=tileImages('bar',6);
const accentColor=new THREE.Color(accent);
const selectedText=.2126*accentColor.r+.7152*accentColor.g+.0722*accentColor.b>.179?'#070b12':white;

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
function montage(frame) {
  const hanging=frame.mode==='hangGrid';
  const tiles=hanging?barTiles:floorTiles;
  const columns=hanging?8:3;
  const start=hanging?2.60:2.10;
  const visible=Math.min(30,Math.floor((frame.time-start)*76)+3);
  for(let i=0;i<visible;i++){
    const col=i%columns,row=Math.floor(i/columns);
    const age=frame.time-start-Math.max(0,i-2)/76;
    const enter=ease(age/.16);
    const w=(hanging?48+row*6:104+row*2.1)*(.83+.17*enter);
    const x=W/2+(col-(columns-1)/2)*(hanging?48+row*4:103+row*1.6);
    const y=hanging?307+row*47+col*5:303+row*40;
    ctx.globalAlpha=enter*(hanging?.73+row*.08:1);
    ctx.save();
    ctx.translate(x,y+(1-enter)*37);
    ctx.rotate(hanging?(col-3.5)*.027:0);
    ctx.drawImage(tiles[(i+Math.floor(frame.time*15))%tiles.length],-w/2,0,w,w*(hanging?1.47:.54));
    ctx.restore();
  }
  ctx.globalAlpha=1;
}
function splitScreen(frame) {
  const late=frame.time>12;
  const enter=frame.splitEnter;
  const divider=late?468:485+(1-enter)*280;
  const splitShade=ctx.createLinearGradient(0,0,0,H);
  splitShade.addColorStop(0,'#697d9920');
  splitShade.addColorStop(.50,'#11162600');
  splitShade.addColorStop(1,'#697d9914');
  ctx.fillStyle=splitShade;
  ctx.fillRect(0,0,W,H);
  actorFrame(frame,'floor');
  if(enter<1){
    ctx.save();
    ctx.globalAlpha=(1-enter)*.75;
    ctx.filter='blur('+((1-enter)*4)+'px)';
    ctx.drawImage(renderer.domElement,0,0);
    ctx.restore();
  }
  ctx.drawImage(renderer.domElement,0,345,W,337,late?-8:47,(late?42:121)+(1-enter)*220,late?540:446,late?405:337);
  line([[0,divider],[W,divider]],'#8396b039',1);
  actorFrame(frame,'bar');
  ctx.save();
  ctx.beginPath();
  ctx.rect(0,divider,W,H-divider);
  ctx.clip();
  ctx.filter=enter<.97?'blur('+((1-enter)*3.8)+'px)':'none';
  ctx.drawImage(renderer.domElement,0,179,W,621,late?80:105,divider+31+(1-enter)*99,late?380:330,late?448:452);
  ctx.restore();
}
function counters(frame) {
  if(frame.reps===null)return;
  const secs=String(frame.seconds%60).padStart(2,'0');
  ctx.save();
  ctx.globalAlpha=ease((frame.time-3.86)/.18)*(1-clamp((frame.time-23.05)/.24));
  text(String(frame.reps),61,173,31,white,'left');
  text(Math.floor(frame.seconds/60)+':'+secs,145,173,29,frame.mode.startsWith('bar')?accent:white,'left');
  text('REPS',61,191,9,muted,'left');
  text('HANG',145,191,9,muted,'left');
  line([[245,172],[430,172]],'#78869c50',2);
  if(frame.progress>0)line([[245,172],[245+185*frame.progress,172]],accent,2);
  for(const fraction of [0,.23,.66,1])dot(245+185*fraction,172,3.2,fraction<=frame.progress?accent:'#596779');
  ctx.restore();
}
function overlays(frame) {
  const {time}=frame;
  if(time>=21.92&&time<23.29){
    ctx.save();
    ctx.globalAlpha=ease((time-21.92)/.15)*(1-clamp((time-23.10)/.19));
    line([[117,294],[117,365],[360,365]],'#78869c49',1.5);
    text('GAINS',117,284,12,muted,'left');
    const amount=ease((time-21.96)/.97);
    line(Array.from({length:22},(_,i)=>{
      const x=i/21*amount;
      return [117+x*238,365-69*(1-Math.exp(-5*x))];
    }),accent,2.5);
    ctx.restore();
  }
  if(time>=23.52){
    const pills=['HARDER PUSH-UPS','FIRST PULL-UP'];
    pills.forEach((label,i)=>{
      const selectAt=i===0?23.85:25.36;
      const selected=time>=selectAt;
      const entrance=ease((time-23.52-i*.055)/.24);
      const press=selected ? Math.sin(Math.PI*clamp((time-selectAt)/.23))*.075 : 0;
      const x=106+169*i;
      ctx.save();
      ctx.globalAlpha=entrance;
      ctx.translate(x+77.5,330+(1-entrance)*7);
      ctx.scale(.92+.08*entrance+press,.92+.08*entrance+press);
      ctx.translate(-(x+77.5),-330);
      ctx.beginPath();
      ctx.roundRect(x,315,155,29,14);
      ctx.fillStyle=selected?accent:'#171c25';
      ctx.fill();
      ctx.strokeStyle=selected?accent:'#566070';
      ctx.stroke();
      text(label,x+77.5,330,13,selected?selectedText:muted);
      ctx.restore();
    });
  }
}
function render(seconds) {
  const frame=at(seconds);
  const spoken = spokenCaptions.findLast(([start]) => start <= seconds);
  frame.caption = spoken && seconds <= spoken[1] + .10 ? spoken[2] : '';
  frame.captionAge = spoken ? seconds - spoken[0] : 0;
  if (/^MuscleMaxx$/i.test(frame.caption)) frame.accented = true;

  ctx.drawImage(background,0,0);
  if(frame.title){
    ctx.save();
    ctx.globalAlpha=.65+.35*ease(frame.elapsed/.22);
    text(frame.title,W/2,438,frame.title.length>6?104:136,'#8196b516');
    ctx.restore();
  }
  if(frame.grid)montage(frame);
  else if(frame.split)splitScreen(frame);
  else{
    const preceding=at(Math.max(0,seconds-.034));
    if(preceding.shot===frame.shot && frame.mode==='floor'){
      const strength=motionStrength(frame,preceding);
      if(strength>.12){
        actorFrame(preceding);
        compositeMotionSample(ctx,renderer.domElement,strength,0);
      }
    }
    actorFrame(frame);
    ctx.drawImage(renderer.domElement,0,0);
  }
  counters(frame);
  overlays(frame);
  if(frame.caption){
    ctx.save();
    ctx.shadowColor='#07090d';
    ctx.shadowBlur=3;
    ctx.shadowOffsetY=2;
    const enter=ease((frame.captionAge+.014)/.095);
    const y=frame.split?(seconds>12?475:482+(1-frame.splitEnter)*280):255;
    ctx.globalAlpha=.37+.63*enter;
    ctx.translate(W/2,y+4*(1-enter));
    ctx.scale(.92+enter*.08,.92+enter*.08);
    text(frame.caption,0,0,frame.caption.length>10?54:65,frame.accented?accent:white);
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
