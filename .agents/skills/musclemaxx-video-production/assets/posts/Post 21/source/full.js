import spokenCaptions from './musclemaxx-captions.json';
import framing from './framing.json';
import * as THREE from 'three';
import { createMannequin } from './mannequin.js';
import { createStudio, createBackdrop, compositeMotionSample } from './studio.mjs';
import { accent } from './palette.js';
import { at,duration,W,H,config } from './timeline.js';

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
const torsoPaint=actor.parts.torso.material.color.clone();
if(config.shirt)for(const limb of actor.parts.limbs)limb.socket.material=limb.socket.material.clone();
const selectedText=.2126*accentColor.r+.7152*accentColor.g+.0722*accentColor.b>.179?'#070b12':white;
const props=new THREE.Group();scene.add(props);
const mat=new THREE.MeshStandardMaterial({color:0x566374,roughness:.66});
function box(parent,x,y,z,w,h,d){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
 mesh.position.set(x,y,z);parent.add(mesh);return mesh;
}
function prop(name,build){
 const group=new THREE.Group();group.name=name;props.add(group);build(group);
}
prop('door',g=>{
 for(const z of [-.70,.70])box(g,-.40,1.75,z,.14,3.5,.10);
 box(g,-.40,3.52,0,.14,.12,1.49);
});
prop('chair',g=>{
 box(g,.70,.63,0,.83,.11,.82);box(g,1.06,1.20,0,.10,.96,.81);
 for(const x of [.36,1.02])for(const z of [-.34,.34])box(g,x,.31,z,.07,.62,.07);
});
prop('wall',g=>{box(g,.72,2.17,0,.14,4.34,3.4).material=new THREE.MeshStandardMaterial({color:0x151b27,roughness:.85});});
prop('dip',g=>{
 for(const z of [-.43,.43]){
   box(g,.08,1.38,z,1.55,.073,.073);
   for(const x of [-.60,.70])box(g,x,.68,z,.065,1.38,.065);
 }
});
prop('bags',g=>{
 for(let i=0;i<2;i++)box(g,0,0,0,.46,.47,.36);
});
prop('rings',g=>{
 for(const side of [-1,1]){
  box(g,-.22,2.80,side*.43,.022,2.54,.028);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.14,.026,14,38),mat);
  ring.rotation.y=Math.PI/2;ring.position.set(-.22,1.39,side*.43);g.add(ring);
 }
});
prop('case',g=>{box(g,0,0,0,.36,.31,1.06);});
prop('stool',g=>{
 box(g,.33,.71,0,.54,.095,.58);
 for(const x of [.10,.55])for(const z of [-.23,.23])box(g,x,.34,z,.055,.68,.055);
});
prop('desk',g=>{box(g,-.78,1.42,0,1.12,.08,1.3);for(const x of [-1.24,-.32])for(const z of [-.55,.55])box(g,x,.70,z,.058,1.4,.058);box(g,-.91,1.64,.12,.30,.33,.45);box(g,.43,.53,0,.72,.08,.71);box(g,.77,.91,0,.09,.81,.68);for(const x of [.15,.70])for(const z of [-.29,.29])box(g,x,.25,z,.05,.50,.05);});
prop('bed',g=>{
 const linen=new THREE.MeshStandardMaterial({color:0x8d9bae,roughness:.86});
 box(g,0,.52,0,3.7,.38,1.36);
 box(g,0,.77,0,3.63,.17,1.30).material=linen;
 box(g,1.8,.83,0,.12,.85,1.36);
 box(g,1.36,.89,0,.62,.13,.73).material=linen;
});
prop('stairs',g=>{for(let i=0;i<3;i++)box(g,.16+i*.42,.09*(i+1),0,.43,.18*(i+1),1.12);});
if(config.legAccent||config.legHighlights)for(const limb of actor.parts.limbs){
 for(const mesh of [limb.thigh,limb.shin]){mesh.material=mesh.material.clone();mesh.material.color.set(accent);}
}
prop('box',g=>{box(g,.62,.39,0,.92,.78,.90);});
const shadeCanvas=Object.assign(document.createElement('canvas'),{width:96,height:96});
const ss=shadeCanvas.getContext('2d'),gradient=ss.createRadialGradient(48,48,0,48,48,47);
gradient.addColorStop(0,'#000a');gradient.addColorStop(1,'#0000');ss.fillStyle=gradient;ss.fillRect(0,0,96,96);
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(4.5,2.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadeCanvas),transparent:true,depthWrite:false}));
shadow.rotation.x=-Math.PI/2;scene.add(shadow);
function actorFrame(frame,draw=true){
 actor.group.position.set(0,0,0);
 for(const limb of actor.parts.limbs)for(const bone of [limb.upper,limb.lower,limb.thigh,limb.shin])bone.scale.y=1;
 const {width}=frame,angle=THREE.MathUtils.degToRad(frame.angle);
  const phase=frame.mode==='muscle'?frame.amount*1.75:['raise','knee','l-hang'].includes(frame.mode)?0:frame.amount;
 const headCeiling=3.01+1.10*Math.min(1,phase)+1.75*Math.max(phase-1,0);
 const showComparison=config.comparison&&frame.time>=config.comparison[0]&&frame.time<config.comparison[1];
 const showSteps=frame.time>=(config.steps?.[0]?.[0]??Infinity);
 const showPanel=(config.panels??[]).some(([a,b])=>a<=frame.time&&frame.time<b);
 const clearanceY=showSteps||showPanel?365:showComparison?372:302;
 const protectedHeight=showSteps||showPanel?Math.max(headCeiling,3.55):headCeiling;
 const inverseLimit=frame.mode==='handstand'&&showSteps?3.49-.24*frame.amount-(480-362)*width/W:-Infinity;
 const dipLimit=frame.mode==='dip'?3.37-.49*frame.amount-(480-(showComparison?376:302))*width/W:-Infinity;
 const target=frame.isBar?Math.max(frame.target,protectedHeight-(480-clearanceY)*width/W):Math.max(frame.target,inverseLimit,dipLimit);
 camera.left=-width/2;camera.right=width/2;camera.top=width*H/(2*W);camera.bottom=-camera.top;
 camera.updateProjectionMatrix();
 const low=['push','archer','one-floor','plank','tuck','planche','burpee-floor'].includes(frame.mode);
 camera.position.set(Math.sin(angle)*8,target+(frame.elevation??(low?2.3:.30)),Math.cos(angle)*8);
 camera.lookAt(Math.cos(angle)*frame.pan,target,-Math.sin(angle)*frame.pan);
 camera.rotateZ(THREE.MathUtils.degToRad(frame.roll));
 bar.visible=frame.isBar||frame.prop==='bar';
 shadow.visible=!frame.isBar;
 props.children.forEach(g=>g.visible=g.name===frame.prop||(frame.prop==='dip-stool'&&['dip','stool'].includes(g.name)));
 const stool=props.getObjectByName('stool');
 stool.position.x=frame.prop==='dip-stool'?.44:0;
 if(frame.isBar){
   const style=['one-arm','one-hang'].includes(frame.mode)?'one-arm':frame.mode==='muscle'?'muscle':'pull';
   const amount=frame.mode==='muscle'?frame.amount*1.75:['raise','knee','l-hang'].includes(frame.mode)?0:frame.amount;
   actor.hang(amount,.067*Math.sin(frame.time*4),style,frame.time);
   if(['raise','knee','l-hang'].includes(frame.mode))actor.legRaise(frame.mode,frame.amount,frame.time);
 } else if(frame.mode==='clasp') actor.stand(frame.time,'clasp');
 else if(frame.mode==='carry'){
   actor.stand(frame.time,'neutral');
   const bags=props.getObjectByName('bags');
   actor.parts.limbs.forEach((limb,i)=>{
     const p=limb.hand.position;
     bags.children[i].position.set(p.x,p.y-.34,p.z);
     bags.children[i].rotation.z=.1*Math.sin(frame.time*5+i*3);
     limb.foot.position.x=.13*Math.sin(frame.time*6+i*Math.PI);
   });
 } else actor.exercise(frame.mode,frame.amount,frame.time);
  if(config.legHighlights){
   const hit=config.legHighlights.some(([a,b])=>a<=frame.time&&frame.time<b);
   for(const limb of actor.parts.limbs)for(const mesh of [limb.thigh,limb.shin])mesh.material.color.set(hit?accent:0xe9eff7);
 }
 if(frame.prop==='case'){
   const a=actor.parts.limbs[0].hand.position;
   props.getObjectByName('case').position.set(a.x,a.y+.23,0);
 }
 if(config.shirt){
   const visible=frame.time>=config.shirt[0]&&frame.time<config.shirt[1];
   actor.parts.torso.material.color.copy(torsoPaint);
   if(visible)actor.parts.torso.material.color.set(accent);
   actor.parts.torso.scale.z=visible?1.31:1.21;
   for(const limb of actor.parts.limbs){limb.socket.material.color.set(visible?accent:0xe9eff7);limb.socket.scale.set(.157,visible?.20:.149,.104);}
 }
 const correction = correctHeadFraming(frame);
 if(draw)renderer.render(scene,camera);
 return correction;
}
const grids=new Map();
function gridAsset(frame,mode,index){
 const barPose=mode==='pull';
 actorFrame({...frame,mode,isBar:barPose,prop:mode==='dip'?'dip':'',amount:.5-.46*Math.cos(index*Math.PI/5),
   width:4.8,target:barPose?2.28:mode==='push'||mode==='plank'?1.1:2.1,pan:0,roll:0,elevation:undefined});
 const source=renderer.domElement;
 const cell=Object.assign(document.createElement('canvas'),{width:W,height:H});
 const context=cell.getContext('2d',{willReadFrequently:true});
 context.drawImage(source,0,0);
 const {data}=context.getImageData(0,0,W,H);
 let left=W,right=0,top=H,bottom=0;
 for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){
   const i=(y*W+x)*4;
   if(data[i+3]<100||Math.max(data[i],data[i+1],data[i+2])<169)continue;
   left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
 }
 if(right<=left||bottom<=top)return cell;
 const image=Object.assign(document.createElement('canvas'),{width:right-left+7,height:bottom-top+7});
 image.getContext('2d').drawImage(cell,-left+3,-top+3);
 return image;
}
function montage(frame){
 const mode=config.gridPose??'squat';
 if(!grids.has(mode))grids.set(mode,Array.from({length:10},(_,i)=>gridAsset(frame,mode,i)));
 const tiles=grids.get(mode);
 const weekly=frame.prop==='week';
 const horizontal=['push','plank'].includes(mode);
 const count=weekly?7:30, cols=horizontal?3:6;
 for(let i=0;i<count;i++){
   const u=ease((frame.elapsed-i*(weekly?.087:.024))/.23);
   if(u<=0)continue;
   const asset=tiles[(i*7+Math.floor(frame.elapsed*14))%tiles.length];
   const row=Math.floor(i/cols),column=i%cols;
   const w=weekly?257-i*11:horizontal?91+row*1.3:53+row*4;
   const h=w*asset.height/asset.width;
   const x=weekly?236+i*9:270+(column-(cols-1)/2)*(horizontal?103:60+row*2);
   const y=weekly?806-i*69:horizontal?350+row*42:375+row*71+column*4;
   ctx.save();ctx.globalAlpha=u;
   ctx.drawImage(asset,x-w/2,y-h/2+27*(1-u),w,h);
   if(weekly)text(String(i+1),441,y+8,16,muted);
   ctx.restore();
 }
}
function phone(frame){
 const reveal=ease(frame.elapsed/.36);
 const isPlan=frame.elapsed>(config.phoneReveal??1.03);
 ctx.save();
 ctx.translate(W/2,620+90*(1-reveal));
  ctx.rotate(-.14+.10*ease((frame.elapsed-.7)/.5));
 ctx.scale(.91+.13*reveal,.91+.13*reveal);
 ctx.fillStyle=accent;
 ctx.beginPath();ctx.ellipse(105,156,52,82,-.45,0,Math.PI*2);ctx.fill();
 for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(-112,9+i*36,23,12,-.20,0,Math.PI*2);ctx.fill();}
 ctx.beginPath();ctx.roundRect(-117,-212,234,424,28);ctx.fillStyle='#101925';ctx.fill();
 ctx.beginPath();ctx.roundRect(-107,-203,214,406,22);ctx.fillStyle=isPlan?'#eff4ff':'#14377d';ctx.fill();
 ctx.beginPath();ctx.roundRect(-29,-196,58,13,7);ctx.fillStyle='#101925';ctx.fill();
 if(isPlan){
   text(config.phoneTitle??'Squat practice',0,-143,23,'#172235');
   text('FORM CHECK',0,-103,14,'#3676c9');
   (config.phoneItems??['Foot placement','Knee tracking','Controlled depth']).forEach((label,i)=>{
     ctx.beginPath();ctx.roundRect(-90,-68+57*i,180,43,8);ctx.fillStyle='#dce8f8';ctx.fill();
     text(label,0,-47+57*i,17,'#1c3354');
   });
 } else text('MuscleMaxx',0,0,30,'#e8f3ff');
 ctx.restore();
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
 if(frame.count!==null&&t<(config.countEnd??Infinity)){
   const secs=frame.count;
   const current=config.timer?Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'):String(secs);
   text(current,65,174,33,white,'left');
   if(config.secondary!==undefined)text(t>=(config.secondaryAt??Infinity)?'1':'0',141,174,28,accent,'left');
   const x=config.lowerRail?88:210,y=config.lowerRail?682:173,w=config.lowerRail?335:220;
   line([[x,y],[x+w,y]],'#59677869',2.5);
   const start=config.counts[0][0],end=config.counts.at(-1)[0];
   const progress=clamp((t-start)/Math.max(.001,end-start));
   if(progress>0)line([[x,y],[x+w*progress,y]],accent,2.5);
   for(const i of [0,.30,.65,1])dot(x+w*i,y,3.4,i<=progress?accent:'#495668');
 }
 if(config.graph&&t>=config.graph[0]&&t<config.graph[1]){
   const age=ease((t-config.graph[0])/.84);
   line([[131,287],[131,362],[403,362]],'#59677859',1.4);
   line(Array.from({length:28},(_,i)=>{const x=i/27*age;return [131+265*x,362-68*(1-Math.exp(-5*x))];}),accent,2.7);
 }
 const sets=(config.dots??[]).find(([a,b])=>a<=t&&t<b);
 if(sets){
   const count=sets[2], f=clamp((t-sets[0])/(sets[1]-sets[0]));
   for(let i=0;i<count;i++)dot(210+i*16,194,3.5,i<=Math.floor(f*count)?accent:'#495668');
 }
 if(config.comparison&&t>=config.comparison[0]&&t<config.comparison[1]){
   const appear=ease((t-config.comparison[0])/.38);
   ctx.fillStyle=accent;ctx.fillRect(202,352-44*appear,49,44*appear);
   ctx.fillStyle='#7f8a9a';ctx.fillRect(286,352-23*appear,49,23*appear);
   text('STRENGTH',227,369,11,muted);text('SIZE',311,369,11,muted);
 }
 const pulse=(config.pulse??[]).find(([a,b])=>a<=t&&t<b);
 if(pulse){
   const age=clamp((t-pulse[0])/.7);
   text('♥',137,328,26,accent);
   const points=Array.from({length:50},(_,i)=>{
     const x=i/49, p=(x*4-t*2.2+100)%1;
     const wave=Math.max(0,1-Math.abs(p-.62)*23)*17-Math.max(0,1-Math.abs(p-.68)*32)*6;
     return [163+x*230*age,328-wave];
   });
   line(points,accent,2);
 }
 const panel=(config.panels??[]).find(([start,end])=>start<=t&&t<end);
 if(panel){
   const [start,end,...items]=panel;
   items.forEach((item,i)=>{
     const enter=ease((t-start-i*.05)/.25);
     const x=W/2+(i-(items.length-1)/2)*111;
     ctx.save();ctx.globalAlpha=enter*(1-clamp((t-end+.10)/.10));
     ctx.translate(x,322+(1-enter)*9);
     ctx.beginPath();ctx.roundRect(-51,-18,102,36,10);
     ctx.fillStyle=i===items.length-1?accent:'#26303e';ctx.fill();
     text(item,0,0,item.length>12?11:15,i===items.length-1?selectedText:white);
     ctx.restore();
   });
 }
 if(config.callout&&t>=config.callout[0]&&t<config.callout[1]){
  ctx.save();ctx.globalAlpha=ease((t-config.callout[0])/.24);
  line([[125,527],[195,527],[218,548]],accent,2.3);dot(218,548,4,accent);
  text(config.callout[2],150,511,13,accent);ctx.restore();
 }
 if(config.arc&&t>=config.arc[0]&&t<config.arc[1]){
   const f=ease((t-config.arc[0])/.72);
   ctx.save();ctx.globalAlpha=.76;ctx.setLineDash([5,5]);
   ctx.beginPath();ctx.ellipse(264,548,64,82,-.3,2.42,2.42+2.5*f);
   ctx.strokeStyle=accent;ctx.lineWidth=2.4;ctx.stroke();ctx.restore();
 }
 if(!config.steps||t>=(config.stepsEnd??Infinity))return;
 config.steps.forEach(([time,label],i)=>{
   const first=config.steps[0][0];
   if(t<first)return;
   const active=t>=time&&(t<(config.steps[i+1]?.[0]??Infinity)||config.persistentSteps?.includes(i));
   const enter=ease((t-first-i*.06)/.24),x=W/2+(i-(config.steps.length-1)/2)*120;
   ctx.save();ctx.globalAlpha=enter;
   ctx.translate(x,325+(1-enter)*7);
   ctx.beginPath();ctx.roundRect(-55,-14,110,28,14);
   ctx.fillStyle=active?accent:'#171c25';ctx.fill();
   ctx.strokeStyle=active?accent:'#546072';ctx.stroke();
   text(label,0,0,label.length>13?11:14,active?selectedText:muted);
   ctx.restore();
 });
}

function actorTransform(frame){
 const similar=framing.filter(row=>Math.abs(row[4]-frame.shot)<.32);
 const a=similar.findLast(row=>row[0]<=frame.time),b=similar.find(row=>row[0]>frame.time);
 const left=a??b,right=b??a;
 const tracked=left&&right&&Math.min(Math.abs(frame.time-left[0]),Math.abs(frame.time-right[0]))<.43;
 const u=tracked&&left!==right?clamp((frame.time-left[0])/(right[0]-left[0])):0;
 const value=(i,base)=>tracked?left[i]+(right[i]-left[i])*u:base;
 const zoom=value(1,1),x=value(2,0);
 const y=(frame.isBar||frame.mode==="dip"||frame.mode==="handstand")?Math.max(0,value(3,0)):value(3,0);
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
  const frame=at(Math.min(seconds,41.066666667));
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
  const delta=Math.abs(frame.amount-old.amount)+Math.abs(frame.angle-old.angle)*.02;
  if(old.shot===frame.shot&&delta>.095){
    actorFrame(old);
    drawActor(old,Math.min(.15,delta*.39));
  }
  if(frame.mode==='phone')phone(frame);
  else if(frame.mode==='grid')montage(frame);
  else {actorFrame(frame);drawActor(frame);}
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
  const frame=at(seconds);
  if(!frame.isBar)return 10;
  actorFrame(frame,false);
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
