import * as THREE from 'three';
import '@fontsource/lilita-one/latin-400.css';
import words from './words.json';
import timing from './timing.json';
import { createMannequin } from './mannequin.mjs';
import { createStudio, createBackdrop, compositeMannequin, compositeMotionSample, motionStrength, motionShutter } from './studio.mjs';

const W = 540, H = 960;
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const scene = new THREE.Scene();
const actor = createMannequin();
scene.add(actor.group);
const renderer = createStudio(scene, W, H);
const camera = new THREE.OrthographicCamera(-2, 2, 3.56, -3.56, .1, 30);
const backdrop = createBackdrop(W, H);
const coral = '#ff997b';
const ease = t => THREE.MathUtils.smoothstep(t, 0, 1);
const mix = THREE.MathUtils.lerp;
const vector = (x,y,z) => new THREE.Vector3(x,y,z);
const up = vector(0,1,0);
const wall = new THREE.Mesh(new THREE.BoxGeometry(.19, 3.65, 2.25),
  new THREE.MeshStandardMaterial({ color: 0x303944, roughness: .85 }));
wall.position.set(-.63, 1.825, 0);
scene.add(wall);
const edges = new THREE.LineSegments(new THREE.EdgesGeometry(wall.geometry),
  new THREE.LineBasicMaterial({ color: 0x586577, transparent:true, opacity:.46 }));
wall.add(edges);
const shadow = new THREE.CanvasTexture(makeShadow());
const contact = new THREE.Mesh(new THREE.PlaneGeometry(3.15,2.25),
  new THREE.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}));
contact.rotation.x = -Math.PI/2;
contact.position.set(.19,.002,0);
scene.add(contact);
for (const limb of actor.parts.limbs) {
  limb.thigh.material = limb.thigh.material.clone();
  limb.thigh.material.color.setHex(0xed473a);
  limb.thigh.material.emissive.setHex(0x39100f);
}

function makeShadow() {
  const map = document.createElement('canvas');
  map.width = map.height = 128;
  const c = map.getContext('2d');
  const grad = c.createRadialGradient(64,64,0,64,64,64);
  grad.addColorStop(0,'#06070bdd');
  grad.addColorStop(1,'#06070b00');
  c.fillStyle = grad;
  c.fillRect(0,0,128,128);
  return map;
}

function span(mesh,a,b) {
  mesh.position.copy(a).lerp(b,.5);
  mesh.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
}
function pin(hinge, point, sign, offset) {
  hinge.ring.position.copy(point).add(vector(0,0,sign*offset));
  hinge.ring.rotation.set(0,sign === 1 ? 0 : Math.PI,0);
  hinge.center.position.copy(hinge.ring.position).add(vector(0,0,-sign*.005));
  hinge.center.rotation.set(sign*Math.PI/2,0,0);
}
function pose(y,t,shake) {
  const { torso, hips, neck, head, limbs } = actor.parts;
  const spineX = -.25;
  hips.position.set(spineX,y,0);
  torso.position.set(spineX,y+.55,0);
  torso.rotation.z = Math.PI/2;
  neck.position.set(spineX,y+1.03,0);
  head.position.set(spineX+.025,y+1.35,0);
  head.rotation.z = Math.PI/2;
  for (const limb of limbs) {
    const { sign } = limb;
    const hip = vector(spineX,y,sign*.21);
    const ankle = vector(.50,.14,sign*.27);
    const axis = ankle.clone().sub(hip);
    const d = axis.length();
    axis.normalize();
    const bend = vector(-axis.y,axis.x,0).normalize();
    const knee = hip.clone().addScaledVector(axis,d*.5)
      .addScaledVector(bend,Math.sqrt(Math.max(0,.75**2-(d*.5)**2)));
    knee.x += Math.sin(t*57+sign)*shake;
    knee.y += Math.sin(t*49+sign)*shake*.65;
    knee.z += Math.cos(t*54+sign)*shake*.88;
    span(limb.thigh,hip,knee);
    span(limb.shin,knee,ankle);
    pin(limb.hipPin,hip,sign,.115);
    pin(limb.kneePin,knee,sign,.132);
    limb.foot.scale.set(.225,.116,.13);
    limb.foot.position.set(.60,.116,ankle.z);
    limb.foot.rotation.set(0,0,0);

    const shoulder = vector(spineX,y+.79,sign*.355);
    const elbow = vector(spineX+.06,y+.185,sign*.44);
    const wrist = vector(spineX+.59,y+.14,sign*.43);
    limb.socket.position.copy(shoulder);
    span(limb.upper,shoulder,elbow);
    span(limb.lower,elbow,wrist);
    pin(limb.shoulderPin,shoulder,sign,.116);
    pin(limb.elbowPin,elbow,sign,.107);
    limb.hand.position.copy(wrist);
    limb.hand.rotation.z = -.17;
  }
}

const {grid,day1,start,fail,day7,twenty,shorter,rest,day14,thirty,day30,count,minute,cta,duration} = timing;
function frame(t) {
  let style = 'opening', angle = 90, width = 2.85, target = 1.35;
  let y = mix(1.43,.90,ease(t/.95)), shake = .003;
  if (t >= day1 && t < day7) {
    style = 'day1';
    const slide = ease((t-day1)/Math.max(.5,start-day1));
    const drop = ease((t-fail)/.47);
    y = mix(1.43,.90,slide) - .49*drop;
    angle = mix(89,36,ease((t-day1)/(day7-day1)));
    shake = .024*ease((t-start)/(fail-start))*(1-drop);
  } else if (t >= day7 && t < day14) {
    style = 'day7';
    angle = mix(76,28,ease((t-day7)/(day14-day7)));
    shake = mix(.009,.04,ease((t-day7)/2));
    if (t >= shorter) {
      const lift = ease((t-rest)/.8);
      y = .90 + .46 * lift;
      shake = .012*(1-lift);
    }
  } else if (t >= day14 && t < day30) {
    style = 'day14';
    width = mix(2.8,2.47,ease((t-day14)/(day30-day14)));
    angle = 57;
    shake = .013;
  } else if (t >= day30) {
    style = 'day30';
    width = 2.59;
    angle = mix(64,39,ease((t-day30)/(minute-day30)));
    shake = .022 + .014*ease((t-day30)/(minute-day30));
  }
  return {t,style,angle,width,target,y,shake,grid:t>=grid && t<day1};
}
function renderStage(f) {
  const half = f.width/2;
  camera.left = -half;
  camera.right = half;
  camera.top = half*H/W;
  camera.bottom = -camera.top;
  camera.updateProjectionMatrix();
  const a = THREE.MathUtils.degToRad(f.angle);
  camera.position.set(.14+8*Math.cos(a),2.12,8*Math.sin(a));
  camera.lookAt(.14,f.target,0);
  pose(f.y,f.t,f.shake);
  renderer.render(scene,camera);
}
function text(value,x,y,size,color='#f5f5fa',align='center') {
  ctx.font = size+'px "Lilita One",sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = align;
  ctx.fillStyle = color;
  ctx.fillText(value,x,y);
}
function pill(x,y,w,h,fill,line) {
  ctx.beginPath();
  ctx.roundRect(x,y,w,h,12);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = line;
  ctx.stroke();
}
const sprite = document.createElement('canvas');
sprite.width = 72;
sprite.height = 84;
function makeSprite() {
  renderStage({...frame(0),angle:65,y:.90});
  sprite.getContext('2d').drawImage(renderer.domElement,12,37,516,834,2,0,68,84);
}
function montage(t) {
  const progress = (t-grid)/(day1-grid);
  text('30 DAYS',270,239,30,coral);
  text('EXAMPLE PROGRESSION',270,268,13,'#b9c2cf');
  for (let i=0;i<30;i++) {
    const row = Math.floor(i/6);
    const x = 71+(i%6)*79.6;
    const drop = i===29 ? 0 : ease((progress-.16-(row*.124))/ .15);
    if (drop >= 1) continue;
    const y = 289+101*row+21*drop;
    ctx.globalAlpha = 1-drop;
    ctx.drawImage(sprite,x-36,y);
    text(String(i+1),x,y+88,16,i===29 ? coral : '#d6dce5');
  }
  ctx.globalAlpha = 1;
}
function captions(t) {
  const i = words.findLastIndex(word => word.start <= t);
  if (i<0 || t>words[i].end+.19) return;
  const value = words[i].word.replace(/[,.!?]/g,'').replace(/^Muscles*Maxx$/i,'MuscleMaxx');
  ctx.save();
  ctx.shadowBlur=6;
  ctx.shadowColor='#050609';
  ctx.shadowOffsetY=3;
  const emphasized = /^(one-minute|12|20|30|57|58|59|twelve|twenty|thirty|shaking|recover|minute|fifty-.*|MuscleMaxx)$/i.test(value);
  const size = value.length>10 ? 45 : 59;
  text(value,270,120-mix(5,0,ease((t-words[i].start)/.1)),size,emphasized ? coral : '#f5f5fa');
  ctx.restore();
}
function timer(t) {
  if(t<day1) return;
  let day = 1;
  let seconds = Math.floor(12*THREE.MathUtils.clamp((t-start)/(fail-start),0,1));
  let finished = t >= fail;
  if(t>=day7) {
    day = 7;
    seconds = t<shorter
      ? Math.min(20,Math.floor(20*(t-day7)/(twenty-day7)))
      : Math.min(8,Math.floor(8*(t-shorter)/(rest-shorter)));
    finished = t>=rest;
  }
  if(t>=day14) {
    day = 14;
    seconds = Math.min(30,Math.floor(30*(t-day14)/(thirty-day14)));
    finished = t>=thirty;
  }
  if(t>=day30) {
    day = 30;
    seconds = t>=minute ? 60 : t>=count[2] ? 59 : t>=count[1] ? 58 : t>=count[0] ? 57 :
      Math.min(56,Math.floor(mix(46,57,(t-day30)/(count[0]-day30))));
    finished = t>=minute;
  }
  pill(53,220,99,75,'#080c12c9',finished ? '#cf816b' : '#445161');
  text('DAY '+day,102.5,238,14,'#b9c2cf');
  const value = seconds>=60 ? '1:00' : '0:'+String(seconds).padStart(2,'0');
  text(value,102.5,269,34,finished ? coral : '#f5f5fa');
  if (day===7 && t>=shorter) text(t<rest ? 'SHORTER HOLD' : 'RECOVERY',270,807,19,coral);
}
function render(t) {
  const f = frame(t);
  ctx.drawImage(backdrop,0,0);
  if(f.grid) {
    montage(t);
  } else {
    const prev = frame(Math.max(0,t-motionShutter[0]));
    const strength = motionStrength(f,prev);
    if(strength>.03) for(const [i,offset] of motionShutter.entries()) {
      renderStage(frame(Math.max(0,t-offset)));
      compositeMotionSample(ctx,renderer.domElement,strength,i);
    }
    renderStage(f);
    compositeMannequin(ctx,renderer.domElement);
  }
  if(t<cta) {
    if(!f.grid) timer(t);
    captions(t);
  } else {
    ctx.fillStyle='rgba(5,8,13,.73)';
    ctx.fillRect(0,0,W,H);
    text('Try',270,417,42);
    text('MuscleMaxx',270,485,70,coral);
  }
}
await document.fonts.load('59px "Lilita One"');
makeSprite();
window.getFullFrame = t => { render(t); return canvas.toDataURL('image/jpeg',.95).split(',')[1]; };
render(0);
if (!new URLSearchParams(location.search).has('capture')) {
  const begin=performance.now();
  renderer.setAnimationLoop(now => render((now-begin)/1000 % duration));
}


