import * as THREE from 'three';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/montserrat/latin-800.css';
import { createMannequin } from './mannequin.mjs';
import { createStudio, addFloorShadows, createBackdrop, compositeMannequin } from './studio.mjs';
import { posePressArm } from './press-arm.mjs';
import words from './words.json';
import timing from './timing.json';

const W = 540, H = 960;
const canvas = document.querySelector('canvas');
const scale = 4 / 3;
canvas.width = W * scale; canvas.height = H * scale;
const ctx = canvas.getContext('2d', { alpha: false });
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-2, 2, 3.55, -3.55, .1, 40);
const actor = createMannequin();
scene.add(actor.group);
const renderer = createStudio(scene, canvas.width, canvas.height);
const backdrop = createBackdrop(canvas.width, canvas.height);
const sharp = new THREE.Color('#ec273d');
const white = '#f7f7fc', blue = '#399bff', red = '#ff5865', muted = '#a8b5c6';
const v = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const up = v(0,1);

const smooth = t => { t = THREE.MathUtils.clamp(t,0,1); return t*t*(3-2*t); };
const mix = THREE.MathUtils.lerp;

function material(color, metalness=0) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness: .47 });
}
const steel = material('#8593a3',.54), frame = material('#333e4e',.25);
const pad = material('#283243'), iron = material('#344153',.2), accent = material('#347bd2',.22);
function mesh(geometry, paint, parent=scene) {
  const object = new THREE.Mesh(geometry,paint);
  object.castShadow = true;
  parent.add(object);
  return object;
}
function box(w,h,d,paint,parent=scene) {
  return mesh(new THREE.BoxGeometry(w,h,d),paint,parent);
}
function cylinder(r,r2,h,paint,parent=scene) {
  return mesh(new THREE.CylinderGeometry(r,r2,h,32),paint,parent);
}
function crossbar(length,r,paint,parent) {
  const tube = cylinder(r,r,length,paint,parent);
  tube.rotation.x = Math.PI/2;
  return tube;
}
const benchPivot = new THREE.Group();
scene.add(benchPivot);
benchPivot.position.set(-.62,.77,0);
box(1.90,.15,.73,pad,benchPivot).position.x=.92;
const benchSeat=box(.78,.15,.73,pad); benchSeat.position.set(-.96,.77,0);
const benchRail=box(1.72,.105,.30,frame,benchPivot); benchRail.position.set(.89,-.105,0);
const feet = [];
const benchSupport = box(.13,1,.14,frame);
benchSupport.position.x = .76;
for (const x of [-1.02,.76]) {
  if (x < 0) { const post=box(.13,.69,.14,frame); post.position.set(x,.38,0); feet.push(post); }
  const foot=box(.22,.10,1.20,frame); foot.position.set(x,.055,0); feet.push(foot);
}
const rack = new THREE.Group();
scene.add(rack);
for (const sign of [-1,1]) {
  box(.11,1.69,.12,frame,rack).position.set(.87,.87,sign*1.35);
  box(1.24,.10,.15,frame,rack).position.set(.65,.06,sign*1.35);
  box(.33,.08,.15,steel,rack).position.set(.76,1.13,sign*1.35);
  box(.20,.08,.20,steel,rack).position.set(.80,1.71,sign*1.35);
}
const bar = new THREE.Group();
scene.add(bar);
crossbar(3.02,.028,steel,bar);
const heavyPlates=[], prPlates=[];
for (const sign of [-1,1]) {
  for(const [offset,radius,paint] of [[1.12,.332,iron],[1.21,.294,accent],[1.29,.192,iron]]) {
    crossbar(.085,radius,paint,bar).position.z=offset*sign;
  }
  const add=crossbar(.15,.298,accent,bar);
  add.position.z=1.40*sign;
  heavyPlates.push(add);
  const inside=crossbar(.14,.322,iron,bar);
  inside.position.z=sign*.99; prPlates.push(inside);
}
const dumbbells=[-1,1].map(()=>{
  const group=new THREE.Group();
  scene.add(group);
  crossbar(.37,.041,steel,group);
  for(const sign of [-1,1]){
    crossbar(.11,.143,iron,group).position.z=sign*.20;
    crossbar(.025,.081,accent,group).position.z=sign*.264;
  }
  return group;
});


const phone = new THREE.Group();
scene.add(phone);
const phoneBody = box(.405,.74,.052,material('#182737',.36),phone);
phoneBody.castShadow = false;
const screenCanvas = document.createElement('canvas');
screenCanvas.width=360; screenCanvas.height=680;
const screenCtx=screenCanvas.getContext('2d');
const screenTexture=new THREE.CanvasTexture(screenCanvas);
screenTexture.colorSpace=THREE.SRGBColorSpace;
const phoneScreen = mesh(new THREE.PlaneGeometry(.365,.69),
  new THREE.MeshBasicMaterial({map:screenTexture,toneMapped:false}),phone);
phoneScreen.position.z=.028;
phoneScreen.castShadow=false;
phone.visible=false;
let lastPhoneView;
function drawPhone(view) {
  if(view===lastPhoneView)return;
  lastPhoneView=view;
  const screen=screenCtx;
  const write=(value,x,y,size,color='#f0f6ff',weight=700)=>{
    screen.font=weight+' '+size+'px Montserrat';
    screen.fillStyle=color;
    screen.fillText(value,x,y);
  };
  screen.fillStyle='#111c2a'; screen.fillRect(0,0,360,680);
  screen.fillStyle='#27384c'; screen.fillRect(32,130,296,2);
  write('MuscleMaxx',32,95,40,'#77baff',800);
  write(view===0?'WORKOUT PLAN':view===1?'RECOVERY':'WORKOUT LOG',32,189,26);
  if(view===0){
    write('Upper body',32,276,34);
    write('Bench press',32,355,27);
    write('Incline press',32,412,27);
  }else if(view===1){
    write('Chest',32,276,34);
    write('Recovery day',32,355,27);
    write('Next session',32,412,27);
  }else{
    write('Bench press',32,276,34);
    write('Last set',32,355,27);
    write('70 kg × 5',32,412,38,'#77baff',800);
  }
  screen.fillStyle='#399bff'; screen.fillRect(32,458,296,64);
  write(view===0?'View workout':view===1?'View plan':'Log set',52,501,27,'#071421',800);
  screenTexture.needsUpdate=true;
}

const chest = actor.parts.torso;
const positions = chest.geometry.getAttribute('position');
const colors = [];
const heat = [];
const paint = new THREE.Color('#ff2639');
const base = new THREE.Color('#ffffff');
const color = new THREE.Color();
for (let i = 0; i < positions.count; i++) {
  const x = (positions.getX(i) - .14) / .32;
  const z = (Math.abs(positions.getZ(i)) - .13) / .14;
  const shape = 1 - THREE.MathUtils.smoothstep(x*x + z*z, .50, 1.13);
  const front = THREE.MathUtils.smoothstep(positions.getY(i), .085, .19);
  const mask = shape * front;
  heat.push(mask);
  color.copy(base).lerp(paint, mask * .57);
  colors.push(color.r, color.g, color.b);
}
chest.geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
chest.material = chest.material.clone();
chest.material.vertexColors = true;
chest.geometry.setAttribute('heat',new THREE.Float32BufferAttribute(heat,1));
chest.material.emissive.set('#000000');
chest.material.onBeforeCompile = shader => {
  shader.vertexShader = 'attribute float heat; varying float chestHeat;\n' + shader.vertexShader
    .replace('#include <begin_vertex>','#include <begin_vertex>\nchestHeat = heat;');
  shader.fragmentShader = 'varying float chestHeat;\n' + shader.fragmentShader
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance += chestHeat * vec3(.26,.004,.009);');
};
for (const arm of actor.parts.limbs) arm.socket.material = arm.socket.material.clone();
addFloorShadows(scene,renderer,actor.group);
for(const object of [rack,bar,benchPivot,...dumbbells]) object.traverse(o=>{if(o.isMesh)o.castShadow=true;});

function segment(object,a,b) {
  const delta=b.clone().sub(a);
  object.position.copy(a).lerp(b,.5);
  object.quaternion.setFromUnitVectors(up,delta.normalize());
}
function pin(joint,point,sign) {
  joint.ring.position.copy(point).add(v(0,0,sign*.101));
  joint.center.position.copy(point).add(v(0,0,sign*.110));
  joint.ring.quaternion.setFromUnitVectors(v(0,0,1),v(0,0,sign));
  joint.center.quaternion.setFromUnitVectors(up,v(0,0,sign));
}

function pose(mode, height, tilt, effort, time, rackMix) {
  const spine = v(Math.cos(tilt), Math.sin(tilt));
  const front = v(-Math.sin(tilt), Math.cos(tilt));
  const hipBase = v(-.70, .94);
  const point = (x, y = 0, z = 0) => hipBase.clone()
    .addScaledVector(spine, x).addScaledVector(front, y).add(v(0, 0, z));
  const { torso, hips, neck, head, limbs } = actor.parts;
  for (const [part,x,y] of [[hips,.04,0],[torso,.72,.06],[neck,1.11,.08],[head,1.37,.085]]) {
    part.position.copy(point(x,y));
    part.rotation.z = tilt + (part === head ? -.035 * Math.sin(time * 1.6) : 0);
  }
  benchPivot.rotation.z = tilt;
  const supportHeight = .69 + 1.38 * Math.tan(tilt);
  benchSupport.scale.y = supportHeight;
  benchSupport.position.y = .045 + supportHeight / 2;
  const dumbbell = mode === 'incline' || mode === 'fly';
  const resting = mode === 'rest';
  const barCenter = v(
    mix(mix(.23, .31, height), .81, rackMix),
    mix(mix(1.35, 2.22, height), (mode === 'hundred' ? 1.79 : 1.77), rackMix), 0
  );
  bar.position.copy(barCenter);
  bar.rotation.x = mode === 'fail' ? Math.sin(time * 15) * .019 * effort * (1 - rackMix) : 0;
  rack.scale.z = mode === 'hundred' ? .60 : 1;
  bar.visible = rack.visible = !dumbbell;
  heavyPlates.forEach(plate => { plate.visible = mode === 'fail' || mode === 'hundred'; });
  prPlates.forEach(plate => { plate.visible = mode === 'hundred'; });
  torso.material.color.set('#ffffff');
  torso.material.emissiveIntensity = resting ? 0 : .11 * effort;

  for (const [i, arm] of limbs.entries()) {
    const { sign } = arm;
    const shoulder = point(.97, .03, sign * .35);
    const wrist = shoulder.clone();
    if (mode === 'incline') {
      wrist.add(v(mix(-.13, -.035, height), mix(.43, 1.275, height), sign * mix(.53, .095, height)));
    } else if (mode === 'fly') {
      const opening = mix(1.20, -.16, height);
      wrist.add(v(-.135, Math.cos(opening) * 1.275, sign * Math.sin(opening) * 1.275));
    } else if (resting) {
      wrist.copy(point(.36, .085, sign * .55));
    } else {
      wrist.copy(barCenter).add(v(0, -.63 * sign * Math.sin(bar.rotation.x), .63 * sign * Math.cos(bar.rotation.x)));
    }
    const bendDirection = mode === 'fly' ? v(-.65, -.38, sign * .31) : v(-.40, -.28, sign);
    posePressArm(arm, shoulder, wrist, bendDirection);
    arm.hand.rotation.z = .20;
    arm.socket.material.color.set('#e9eff7').lerp(sharp, effort * .32);
    const hip = point(0, 0, sign * .18), knee = v(-1.17, .64, sign * .48), ankle = v(-1.42, .135, sign * .49);
    segment(arm.thigh, hip, knee);
    segment(arm.shin, ankle, knee);
    pin(arm.hipPin, hip, sign);
    pin(arm.kneePin, knee, sign);
    arm.foot.position.copy(ankle).add(v(-.08, -.018));
    arm.foot.rotation.z = Math.PI / 2;
    dumbbells[i].visible = dumbbell;
    dumbbells[i].position.copy(wrist);
    dumbbells[i].rotation.y = sign * mix(.28, .13, height);
  }
}


function reactionPose(mode, t) {
  const usingPhone = mode === 'phone';
  const seated = mode === 'sore' || mode === 'slump' || usingPhone;
  const slump = mode === 'slump';
  const time = t - (usingPhone ? marks.app : slump ? marks.slump : seated ? marks.shoulder : marks.celebrate);
  const rise = seated ? 0 : smooth(time / .48);
  const local = Math.max(0, time - .52) % 1.16;
  const jump = seated || time < .52 || time > 2.80 ? 0 : .37 * Math.max(0, Math.sin(Math.PI * Math.min(1, local / .63)));
  const crouch = seated ? 0 : .15 * Math.sin(Math.PI * smooth(time / .57));
  const { torso,hips,neck,head,limbs } = actor.parts;
  const hip = seated ? v(-.90,.99,0) : v(.09,1.48+jump-crouch,0);
  const sway = .05 * Math.sin(time * 4.6);
  const tilt = Math.PI/2 + (slump ? mix(.18,.41,smooth(time/.56)) : seated ? .13 + sway : -.08 * Math.cos(time * 5));
  const spine = v(Math.cos(tilt), Math.sin(tilt));
  for (const [part,lift] of [[hips,0],[torso,.71],[neck,1.08],[head,1.39]]) {
    part.position.copy(hip).addScaledVector(spine, lift);
    part.rotation.set(0, 0, tilt + (part === head ? (usingPhone ? .35 : slump ? .46 : seated ? .21 : -.16) : 0));
  }
  bar.visible = rack.visible = false;
  benchPivot.rotation.z = 0;
  benchSupport.scale.y = .69;
  benchSupport.position.y = .39;
  torso.material.emissiveIntensity = seated ? .12 : .21;

  if (usingPhone) {
    const tap = Math.max(0, 1-Math.abs(time-3.12)/.24, 1-Math.abs(time-6.40)/.24);
    phone.position.set(-1.63,1.97+.018*Math.sin(time*1.8),.52);
    phone.rotation.set(-.18,1.30,-.05+.025*Math.sin(time*1.5));
    phone.updateMatrixWorld(true);
    drawPhone(time<3.12?0:time<6.40?1:2);
    phone.userData.tap=tap;
  }

  for (const [i,arm] of limbs.entries()) {
    const { sign } = arm;
    const outside = v(0,0,sign);
    const shoulder = hip.clone().addScaledVector(spine,.94).addScaledVector(outside,.35);
    const armRaise = .48 + .48 * rise + .14 * Math.sin(9*time+sign) - .53 * smooth((time-2.66)/.72);
    const reach = smooth(time/.48);
    const farShoulder = hip.clone().addScaledVector(spine,.94).add(v(0,0,-.324));
    const rubbingPalm = farShoulder.add(v(-.271,.018+.036*Math.sin(time*10),-.035+.02*Math.cos(time*10)));
    const restingPalm = shoulder.clone().add(v(-.36,-.52,.13));
    const wrist = usingPhone
      ? phone.localToWorld(sign>0?v(.22,-.22,-.045):v(-.145,-.153,.22-.171*phone.userData.tap))
      : slump ? hip.clone().add(v(-.57,.10,sign*.41))

      : seated
      ? (sign > 0 ? restingPalm.lerp(rubbingPalm,reach)
        : hip.clone().add(v(-.51,.12,-.43)))
      : shoulder.clone().add(v(-.17,armRaise,sign*(.48+.10*Math.sin(time*7))));
    posePressArm(arm,shoulder,wrist,usingPhone ? v(.11,-1,sign*.20) : seated ? v(-1,-.62,sign*.14) : v(-.21,-.40,sign));
    arm.hand.rotation.set(0,usingPhone?1.05:0,mode==='sore'&&sign>0 ? 1.32 : seated ? 1.04 : .18);
    arm.socket.material.color.set('#e9eff7');
    if (mode === 'sore' && sign === -1) arm.socket.material.color.lerp(sharp,.48+.18*Math.sin(8*time));
    const hipJoint = hip.clone().addScaledVector(outside,.18);
    const ankle = seated ? v(-1.72,.15,sign*.42) : v(.03,.14+jump,sign*.37);
    const knee = seated ? v(-1.49,.80,sign*.40) : v(-.24-.70*crouch,.79+jump,sign*.32);
    segment(arm.thigh,hipJoint,knee);
    segment(arm.shin,knee,ankle);
    pin(arm.hipPin,hipJoint,sign);
    pin(arm.kneePin,knee,sign);
    arm.foot.position.copy(ankle).add(v(-.10,0));
    arm.foot.rotation.z = Math.PI/2;
    dumbbells[i].visible = false;
  }
}

const normalize = word => word.toLowerCase().replace(/[^a-z0-9]/g,'');
function cue(phrase,fallback,after=0){
  const pattern=phrase.split(' ').map(normalize);
  const i=words.findIndex((word,index)=>word.start>=after &&
    pattern.every((part,offset)=>part===normalize(words[index+offset]?.word??'')));
  return i<0 ? timing.duration*fallback : words[i].start;
}
const marks={
  grid:2.04,
  shoulder:19.68,
  slump:41.12,
  phoneClose:56.45,
  hundred:63.24,
  hundredRep:66.25,
  celebrate:25.82,
  unrack:cue('you unwrack',.50),
  lower:cue('bring it down',.51),
  day1:cue('day one',.07),
  bench:cue('flat bench',.13),
  fly:cue('chest flies',.105),
  day2:cue('day two',.172,11.7),
  day5:cue('by day five',.28),
  day10:cue('but on day 10',.316),
  pr:cue('six',.36,22.16),
  fail:cue('the next week',.48),
  push:cue('push',.53),
  zero:cue('zero reps',.66),
  day30:cue('day 30',.612,40),
  five:cue('five',.69,47),
  reveal:cue('30 straight chest days',.705),
  app:cue('thats why i built',.88),
  cta:cue('try musclemax',.948,20),
};
const shots=[
  {start:0,mode:'preview',day:'',orbit:[19.5,3.5],zoom:[3.85,3.58]},
  {start:marks.grid,mode:'grid'},
  {start:marks.day1,mode:'incline',day:'DAY 1',orbit:[18,37],zoom:[4.35,3.68],label:'INCLINE DUMBBELL PRESS'},
  {start:marks.bench,mode:'bench',day:'DAY 1',orbit:[37,14],zoom:[3.68,4.11],label:'FLAT BENCH'},
  {start:marks.fly,mode:'fly',day:'DAY 1',orbit:[-59,-32],zoom:[4.49,4.61],label:'CHEST FLYES'},
  {start:marks.day2,mode:'incline',day:'DAY 2',orbit:[-34,-10],zoom:[3.96,3.83],label:'SAME DUMBBELLS'},
  {start:marks.day5,mode:'incline',day:'DAY 5',orbit:[-19,-39],zoom:[3.82,3.37],label:'STILL SORE'},
  {start:marks.shoulder,mode:'sore',day:'DAY 5',label:'SHOULDERS SORE',orbit:[-56,-78],zoom:[3.0,2.72]},
  {start:marks.day10,mode:'pr',day:'DAY 10',orbit:[29,29],zoom:[4.15,4.15],label:'70 KG'},
  {start:marks.celebrate,mode:'celebrate',day:'NEW PR',label:'70 KG × 6',orbit:[-60,-36],zoom:[3.55,3.05]},
  {start:marks.fail,mode:'fail',day:'THE NEXT WEEK',orbit:[-35,-5],zoom:[4.18,3.57],label:'76 KG'},
  {start:marks.slump,mode:'slump',day:'THE NEXT WEEK',label:'76 KG',orbit:[-69,-45],zoom:[3.23,3.08]},
  {start:marks.day30,mode:'final',day:'DAY 30',orbit:[29,29],zoom:[4.15,4.15],label:'70 KG'},
  {start:marks.reveal,mode:'result',day:'BEST BENCH',orbit:[29,29],zoom:[4.15,4.15]},
  {start:marks.app,mode:'phone',day:'',orbit:[-43,-30],zoom:[3.34,3.09]},
  {start:marks.phoneClose,mode:'phone',close:true,day:'',orbit:[78,86],zoom:[1.13,1.03]},
  {start:marks.hundred,mode:'hundred',day:'LATER',label:'100 KG',orbit:[-27,-6],zoom:[4.53,4.10]},
];
for(const [index,shot] of shots.entries()) shot.end=shots[index+1]?.start??timing.duration;

const groups=[];
for (const word of words) {
  const group=groups.at(-1);
  if(!group||group.length>=4||/[.!?]$/.test(group.at(-1).word)||word.start-group.at(-1).end>.28) groups.push([word]);
  else group.push(word);
}
function text(s,x,y,size,color=white,weight=800){
  ctx.font=weight+' '+size+'px Montserrat';
  ctx.fillStyle=color;
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(s,x,y);
}
function captions(t,y=736) {
  const group=groups.find((g,i)=>t>=g[0].start&&t<Math.min(groups[i+1]?.[0].start??Infinity,g.at(-1).end+.15));
  if(!group)return;
  const display = ({word,start}) => {
    if (start === 11.14) return 'too.';
    return word.replace(/\bmusclemaxx?\b/i,'MuscleMaxx')
      .replace(/\bunwrack\b/i,'unrack')
      .replace(/\bflies\b/i,'flyes');
  };
  let size=33;
  ctx.font='700 '+size+'px Montserrat';
  const width=ctx.measureText(group.map(w=>display(w)).join(' ')).width;
  size*=Math.min(1,458/width);
  ctx.font='700 '+size+'px Montserrat';
  let x=(W-ctx.measureText(group.map(w=>display(w)).join(' ')).width)/2;
  ctx.save();
  ctx.shadowColor='#000';
  ctx.shadowBlur=7;
  for(const word of group){
    const value=display(word), w=ctx.measureText(value).width;
    text(value,x+w/2,y,size,t>=word.start&&t<=word.end+.035?blue:white,700);
    x+=ctx.measureText(value+' ').width;
  }
  ctx.restore();
}
function countFlip(old,next,t,at,x=270){
  const p=THREE.MathUtils.clamp((t-at)/.24,0,1);
  const y=235, size=61;
  if(p===0||p===1){text(String(p===0?old:next),x,y,size);return;}
  const close=p<.46, scale=Math.max(.025,Math.sin(Math.PI/2*(close?1-p/.46:(p-.46)/.54)));
  const face=(value,top,bottom,stretch,color)=>{
    ctx.save();
    ctx.beginPath();
    ctx.rect(x-45,y+top,90,bottom-top);
    ctx.clip();
    ctx.translate(x,y);
    ctx.scale(1,stretch);
    text(String(value),0,-2,size,color);
    ctx.restore();
  };
  const edge=34*scale;
  face(next,-35,close?-edge:0,1,white);
  face(old,close?0:edge,35,1,white);
  face(close?old:next,close?-edge:0,close?0:edge,scale,close?muted:blue);
}
const rep=(t,period)=>.5+.5*Math.cos(t*2*Math.PI/period);
function setCamera(width,degrees,y,target) {
  const az = THREE.MathUtils.degToRad(degrees);
  camera.left=-width/2; camera.right=width/2;
  camera.top=width*H/W/2; camera.bottom=-camera.top;
  camera.position.set(Math.sin(az)*7,y,Math.cos(az)*7);
  camera.lookAt(target);
  camera.updateProjectionMatrix();
}

let benchTiles;
function getBenchTiles() {
  if (benchTiles) return benchTiles;
  const oldCamera = camera.clone();
  benchTiles = Array.from({length:20}, (_,i) => {
    pose('bench',rep(i/20,1),0,.22,i,0);
    setCamera(4.44,28,4.65,v(-.09,1.12,0));
    renderer.render(scene,camera);
    const tile = document.createElement('canvas');
    tile.width = 90; tile.height = 67;
    tile.getContext('2d').drawImage(renderer.domElement,0,354,720,536,0,0,90,67);
    return tile;
  });
  camera.copy(oldCamera);
  return benchTiles;
}

function drawBenchGrid(t) {
  const tiles = getBenchTiles();
  ctx.save();
  ctx.scale(scale,scale);
  text('30 DAYS',270,142,57,blue);
  for(let day=0;day<30;day++){
    const x=26+(day%5)*99, y=216+Math.floor(day/5)*83;
    const elapsed=t-marks.grid-day*.034;
    if(elapsed<0)break;
    const reveal=smooth(elapsed/.095);
    ctx.globalAlpha=reveal;
    const frame=Math.floor(elapsed*30)%tiles.length;
    ctx.drawImage(tiles[frame],x+1,y+2+4*(1-reveal));
    text(String(day+1),x+46,y+73,13,day===29?blue:'#96aabd');
  }
  ctx.globalAlpha=1;
  captions(t);
  ctx.restore();
}

function render(t){
  const shot=shots.findLast(s=>t>=s.start)??shots[0];
  if (shot.mode === 'grid') {
    ctx.drawImage(backdrop,0,0);
    drawBenchGrid(t);
    return;
  }
  const reaction = ['sore','slump','celebrate','phone'].includes(shot.mode);
  const p=smooth((t-shot.start)/(shot.end-shot.start));
  let mode=shot.mode, height=rep(t-shot.start,1.63), incline=0, effort=0, rackMix=0;
  if(mode==='incline'){
    incline=.43;
    height=rep(t-shot.start,shot.day==='DAY 1'?1.6:2.08);
    if(shot.day==='DAY 5')effort=1;
  }
  if(mode==='fly')height=rep(t-shot.start,1.87);
  if(mode==='preview'){
    mode='incline';
    height=rep(t+.37,2.43);
    incline=.49;
  }
  if(mode==='pr'){
    mode='bench';
    height=t>=marks.pr ? 1 : 1-.86*Math.sin(Math.PI*smooth((t-shot.start)/(marks.pr-shot.start)));
    effort=.84;
  }
  if(mode==='fail'){
    rackMix=1-smooth((t-marks.unrack)/.78);
    const down=smooth((t-marks.lower)/(marks.push-marks.lower));
    const grind=smooth((t-marks.push)/.65)*(1-smooth((t-marks.push-.65)/.72));
    height=Math.max(.055,1-.95*down+.22*grind);
    effort=.94;
  }
  if(mode==='final'){
    mode='bench';
    const start=marks.five;
    height=t<start ? rep(t-shot.start,1.55) : 1-.86*smooth((t-start)/.46)+.37*smooth((t-start-.46)/.58)-.43*smooth((t-start-1.04)/.49);
    effort=1;
  }
  if(mode==='result'){mode='rest';height=.39;effort=0;rackMix=1;}
  if(mode==='hundred'){
    const down=smooth((t-marks.hundred-.20)/1.21);
    const up=smooth((t-marks.hundred-1.41)/(marks.hundredRep-marks.hundred-1.41));
    height=1-.94*down+.94*up;
    rackMix=smooth((t-67.94)/1.05);
    effort=.64;
  }
  phone.visible=shot.mode==='phone';
  const standing = shot.mode === 'celebrate';
  for (const piece of [benchPivot,benchSupport,benchSeat,...feet]) piece.visible = !standing;
  if(reaction) reactionPose(shot.mode,t);
  else pose(mode,height,incline,effort,t,rackMix);
  const width=mix(...shot.zoom,p)*(reaction?1.09:1), az=mix(...shot.orbit,p);
  const target=shot.mode==='preview'?v(-.14,1.40,0)
    : shot.close?v(-1.58,1.95,.53)
    : shot.mode==='phone'?v(-1.14,1.49,.14)
    : reaction&&!standing?v(-1.02,1.34,0)
    : standing?v(.06,1.55+.10*p,0)
    : shot.mode==='fly'?v(-.12,1.13,0)
    : v(-.12,1.23,0);
  const elevation=shot.mode==='preview'?5.9
    : shot.mode==='fly'?6.8-.7*p
    : shot.close?3.18-.25*p
    : reaction?2.75+1.1*p
    : shot.mode==='fail'?3.8-1.0*p
    : 4.5;
  setCamera(width,az,elevation,target);
  renderer.render(scene,camera);
  ctx.drawImage(backdrop,0,0);
  compositeMannequin(ctx,renderer.domElement);
  ctx.save();
  ctx.scale(scale, scale);
  if(shot.mode==='preview'){
    text('CHEST EVERY DAY',270,157,40);
    text('FOR 30 DAYS?',270,207,44,blue);
  }
  if(shot.day)text(shot.day,270,standing?112:146,28,blue);
  if(shot.label)text(shot.label,270,standing?143:183,21,muted);
  if(shot.mode==='pr')countFlip(5,6,t,marks.pr);
  if((shot.mode==='fail'&&t>=marks.zero)||shot.mode==='slump')text('0',270,235,61,red);
  if(shot.mode==='final')countFlip(4,5,t,marks.five);
  if(shot.mode==='result'){
    text('DAY 10',166,195,18,muted);text('DAY 30',374,195,18,muted);
    text('6',166,246,75,blue);text('5',374,246,75,white);
  }
  if(shot.mode==='phone'&&!shot.close) text('MuscleMaxx',270,139,46,blue);
  if(shot.mode==='hundred'){
    if(t>=marks.hundredRep)text('NEW PR',270,224,48,blue);
    if(t>=marks.cta)text('Try MuscleMaxx',270,766,44,blue);
  }
  captions(t,reaction?885:shot.mode==='hundred'&&t>=marks.cta?843:736);
  ctx.restore();
}

await Promise.all([document.fonts.load('700 33px Montserrat'),document.fonts.load('800 61px Montserrat')]);
window.getFullFrame=t=>{render(t);return canvas.toDataURL('image/jpeg',.94).split(',')[1];};
window.checkpoints=[.2,marks.day1+.6,marks.grid+.16,marks.grid+.53,marks.grid+.92,marks.grid+1.24,marks.grid+1.59,marks.bench+.35,marks.fly+.08,marks.fly+.47,marks.fly+.9,marks.fly+1.4,marks.day2+.7,marks.day5+.9,marks.shoulder+.12,marks.shoulder+.32,marks.shoulder+.55,marks.shoulder+.84,marks.shoulder+1.13,marks.shoulder+1.49,marks.shoulder+2.12,marks.day10+.45,marks.pr-.12,marks.pr+.15,marks.celebrate+.15,marks.celebrate+.8,marks.celebrate+1.2,marks.celebrate+2.1,marks.fail+.6,marks.unrack+.4,marks.lower+.25,marks.push+.33,marks.push+.9,marks.zero+.3,marks.slump+.52,marks.day30+.8,marks.five+.16,marks.five+1,marks.reveal+.5,marks.app+.45,marks.phoneClose+.3,marks.app+3.12,marks.app+6.4,marks.app+7.2,marks.hundred+.15,marks.hundred+1.4,marks.hundredRep-.4,marks.hundredRep+.25,marks.cta+.65].filter(t=>t>=0&&t<timing.duration);
window.episodeMarks=marks;
render(0);
if(!new URLSearchParams(location.search).has('capture')){
  const start=performance.now();
  renderer.setAnimationLoop(now=>render(((now-start)/1000)%timing.duration));
}
