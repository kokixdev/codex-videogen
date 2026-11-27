import * as THREE from 'three';
import { CharacterRig, vector, rod, material, mesh, box, segment } from './rig.js';
import { FPS, frameCount, CURL_FINISH, frontDoubleBiceps, EXERCISES, CUES, PULLEY, PUSH_PULLEY, timeline, exercisePose } from './motion.js';

const steel = material(0xb8bac4,{metalness:.36,roughness:.36});
const metal = material(0x767c89,{metalness:.45,roughness:.4});
const pad = material(0x22242c,{roughness:.94});
const frameSteel = material(0x5c626e);
const rubber = material(0x333946,{roughness:.86});
const blue = material(0x4682f5,{emissive:0x102b72,emissiveIntensity:.4});
const gold = material(0xf3b046,{emissive:0x52300a,emissiveIntensity:.65});
const cableSurface = new THREE.MeshBasicMaterial({ color:0xb5bbca });
const sparkSurface = new THREE.MeshBasicMaterial({color:0xffdf98,transparent:true,depthWrite:false});
const sphere = new THREE.SphereGeometry(1,12,8);

function cylinder(parent,surface,a,b,radius) {
  const piece = mesh(parent,rod,surface);
  segment(piece,vector(...a),vector(...b),radius);
  return piece;
}
const floors = new THREE.MeshStandardMaterial({ color:0x17181e, roughness:.92 });
function createMachine(scene,id) {
  const lat = id === 'lat-pulldown';
  const [px,py,pz] = lat ? PULLEY : PUSH_PULLEY;
  const group = new THREE.Group();
  scene.add(group);
  const towerX = -.99;
  box(group,frameSteel,towerX,.045,pz,.43,.085,.76);
  box(group,frameSteel,towerX,1.12,pz-.17,.085,2.22,.085);
  box(group,frameSteel,towerX,1.12,pz+.17,.085,2.22,.085);
  box(group,frameSteel,towerX/2,py+.055,pz,1.15,.085,.125);
  box(group,pad,towerX,.07,pz,.37,.09,.34);
  for (const s of [-1,1]) {
    cylinder(group,metal,[towerX+s*.115,.095,pz],[towerX+s*.115,1.98,pz],.015);
  }
  cylinder(group,steel,[px-.068,py,pz],[px+.068,py,pz],.043);
  if (lat) {
    box(group,pad,0,.515,-.17,.43,.081,.38);
    box(group,frameSteel,0,.275,-.17,.079,.48,.09);
    box(group,frameSteel,0,.044,-.16,.63,.083,.32);
    box(group,frameSteel,-.31,.32,.22,.061,.57,.07);
    cylinder(group,pad,[-.28,.626,.25],[.28,.626,.25],.074);
    cylinder(group,steel,[-.33,.626,.25],[-.27,.626,.25],.030);
  }
  const plates = Array.from({length:12},(_,i) => box(group,rubber,towerX,.13+i*.048,pz,.325,.043,.26));
  const pin = cylinder(group,gold,[0,0,-.01],[0,0,.083],.018);
  const pinHead = mesh(pin,sphere,gold);
  pinHead.scale.set(1.42,.16,1.42);
  pinHead.position.y = .47;
  const tool = new THREE.Group();
  group.add(tool);
  const grip = lat ? .41 : .207;
  cylinder(tool,steel,[-grip,0,0],[grip,0,0],.016);
  for (const s of [-1,1]) {
    cylinder(tool,blue,[s*(grip-.056),0,0],[s*(grip+.055),lat?-.029:0,0],.024);
  }
  cylinder(tool,steel,[0,0,0],[0,.046,0],.012);
  const cable = mesh(group,rod,cableSurface);
  const stackCable = mesh(group,rod,cableSurface);
  return {group,plates,pin,tool,cable,stackCable,towerX,pz};
}

function createDumbbells(scene) {
  return [-1,1].map(() => {
    const group = new THREE.Group();
    scene.add(group);
    cylinder(group,steel,[-.05,0,0],[.05,0,0],.016);
    const plates = [-1,1].map(sign => {
      const head = mesh(group,new THREE.CylinderGeometry(1,1,1,6),blue);
      head.rotation.z = Math.PI/2;
      head.position.x = sign*.074;
      return head;
    });
    return {group,plates};
  });
}

function createShot(upper) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0e0e14);
  scene.fog = new THREE.Fog(0x0e0e14,5.2,10);
  scene.add(new THREE.HemisphereLight(0xe9f2ff,0x72717b,1.65));
  const main = new THREE.DirectionalLight(0xfff0dd,1.8);
  main.position.set(2,4,3);
  scene.add(main);
  box(scene,floors,0,-.065,0,22,.12,22);
  const lifter = new CharacterRig(scene,0xf5f6fa,upper?0xffffff:0x9da5b3);
  const camera = new THREE.OrthographicCamera(-1.73,1.73,1.23,-1.23,.1,20);
  const flash = new THREE.Group();
  scene.add(flash);
  for (let i=0;i<8;i++) {
    const fleck = mesh(flash,sphere,sparkSurface.clone());
    fleck.userData.angle = i*2.4;
  }
  return {scene,lifter,camera,flash,machine:null,dumbbells:null};
}

const film = document.querySelector('#film');
const renderer = new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});
renderer.setSize(720,1280,false);
renderer.setScissorTest(true);
film.prepend(renderer.domElement);
const shots = [createShot(true),createShot(false)];
const menu = document.querySelector('#exercise');
const seek = document.querySelector('#seek');
const play = document.querySelector('#play');
const title = document.querySelector('#title');
const subtitle = document.querySelector('#subtitle');
const top = document.querySelector('#top');
const bottom = document.querySelector('#bottom');
const foot = document.querySelector('#form');
const params = new URLSearchParams(location.search);
const exporting = params.has('export');
document.body.classList.toggle('export',exporting);

let id;
function select(exercise) {
  if (id === exercise) return;
  id = exercise;
  menu.value = id;
  seek.max = (frameCount(id)-1)/FPS;
  for (const shot of shots) {
    if (shot.machine) shot.scene.remove(shot.machine.group);
    if (shot.dumbbells) for (const dumbbell of shot.dumbbells) shot.scene.remove(dumbbell.group);
    const curl = exercise === 'dumbbell-curl';
    shot.machine = curl ? null : createMachine(shot.scene,id);
    shot.dumbbells = curl ? createDumbbells(shot.scene) : null;
  }
}

function animateShot(shot,frame,state,upper) {
  const {lifter,flash,machine,dumbbells,camera} = shot;
  const month = upper ? state.month : 0;
  const geometry = exercisePose(id,state.progress);
  const flex = id === 'dumbbell-curl' && frame >= CURL_FINISH;
  const lat = id === 'lat-pulldown';
  const curl = id === 'dumbbell-curl';
  const transition = upper ? CUES.find(cue => frame >= cue.approachFrame && frame < cue.contactFrame+8) : undefined;
  const impactTime = transition ? (frame-transition.contactFrame)/FPS : -1;
  const pulse = impactTime >= 0 ? Math.exp(-12*impactTime) : 0;
  const growth = month/6;
  if (flex) {
    const lift=THREE.MathUtils.smoothstep(frame,CURL_FINISH,CURL_FINISH+25);
    lifter.setPose(frontDoubleBiceps(lift),upper?.86+.56*lift:.05+.12*lift);
  } else {
    lifter.setPose(geometry.pose,.82*growth);
  }
  lifter.setGlow(upper ? .32+.41*growth+.2*pulse : 0);

  if (machine) {
    const {anchor,pulley,stack} = geometry;
    const [x,y,z] = anchor;
    machine.tool.position.set(x,y,z);
    segment(machine.cable,vector(x,y+.047,z),vector(...pulley),.0055);
    const count = (lat?6:3)+month;
    const firstRaised = machine.plates.length-count;
    machine.plates.forEach((plate,index) => {
      plate.position.y = .13+index*.048+(index>=firstRaised?stack:0);
      plate.material = index>=firstRaised ? blue : rubber;
    });
    const pinHeight = machine.plates[firstRaised].position.y;
    const withdrawal = transition && frame < transition.contactFrame
      ? Math.sin(Math.PI*.5*(frame-transition.approachFrame)/(transition.contactFrame-transition.approachFrame))*.13 : 0;
    const pinAnchor = vector(machine.towerX,pinHeight,machine.pz+.13+withdrawal);
    segment(machine.pin,pinAnchor,pinAnchor.clone().add(vector(0,0,.074)),.017);
    segment(machine.stackCable,vector(machine.towerX, machine.plates.at(-1).position.y+.023,machine.pz),
      vector(machine.towerX,2.14,machine.pz),.0048);
    flash.position.copy(pinAnchor).add(vector(0,0,.075));
  } else {
    dumbbells.forEach(({group,plates},index) => {
      group.visible = !flex;
      group.position.fromArray(geometry.pose[index === 0 ? 'rightHand' : 'leftHand']);
      const radius = .057+month*.004;
      plates.forEach(plate => plate.scale.set(radius,.061+month*.003,radius));
    });
    flash.position.copy(dumbbells[1].group.position).add(vector(.08,0,.015));
  }
  flash.visible = impactTime >= 0 && impactTime < .235;
  if (flash.visible) {
    for (const fleck of flash.children) {
      const a = fleck.userData.angle;
      const distance = .034+.65*impactTime;
      fleck.position.set(Math.cos(a)*distance,Math.sin(a)*distance-.7*impactTime**2,.022+impactTime*.19);
      fleck.scale.setScalar(.012*(1-impactTime/.24)+.003);
      fleck.material.opacity = 1-impactTime/.24;
    }
  }
  const x = flex ? 0 : lat ? 2.85 : curl ? 2.38 : 3.53;
  camera.position.set(x,flex?1.42:2.17,4.9);
  camera.lookAt(curl ? 0 : -.31,flex?1.30:1.105,.10);
  camera.zoom = flex ? 1.39 : curl ? 1.21 : 1.08;
  camera.updateProjectionMatrix();
}

function renderFrame(frame, exercise=id) {
  select(exercise);
  const f = Math.max(0,Math.min(frameCount(id)-1,frame));
  const state = timeline(f);
  const config = EXERCISES[id];
  title.textContent = state.finish ? 'SAME EXERCISE.' : 'MONTH '+(state.month+1)+(state.month>0?'  ››':'');
  const flex = id==='dumbbell-curl' && f>=CURL_FINISH;
  if (flex) title.textContent='FRONT DOUBLE BICEPS';
  subtitle.textContent = flex ? 'MONTH 7 COMPARISON' : state.finish ? 'DIFFERENT LOAD.' : config.title;
  const increase = CUES.some(cue => f >= cue.contactFrame && f < cue.contactFrame+12);
  top.querySelector('span').textContent = increase ? '+'+config.step+' KG' : '';
  const unit = id === 'dumbbell-curl' ? ' KG EACH' : ' KG';
  const current = config.start+state.month*config.step;
  top.querySelector('b').textContent = current+unit;
  top.querySelector('small').textContent = state.month ? config.start+' → '+current+' KG' : 'STARTING LOAD';
  top.dataset.month=state.month;
  bottom.querySelector('b').textContent = config.start+unit;
  bottom.querySelector('small').textContent = 'SAME LOAD';
  foot.textContent = flex ? '' : config.form;
  renderer.setClearColor(0x060608);
  renderer.setViewport(0,0,720,1280);
  renderer.setScissor(0,0,720,1280);
  renderer.clear();
  shots.forEach((shot,index)=>{
    animateShot(shot,f,state,index===0);
    const y = index===0?573:44;
    renderer.setViewport(0,y,720,513);
    renderer.setScissor(0,y,720,513);
    renderer.render(shot.scene,shot.camera);
  });
  seek.value = f/FPS;
}

let playing = false;
let frame = 0;
let startedAt = 0;
let previous = -1;
const audio = Object.fromEntries(['approach','contact'].map(name => {
  const sound = new Audio(document.querySelector('meta[name="'+name+'"]')?.content || './effects/plate-'+name+'.wav');
  sound.preload = 'auto';
  return [name,sound];
}));
function stop() {
  playing=false;
  play.textContent='Play';
  Object.values(audio).forEach(sound=>sound.pause());
}
play.addEventListener('click',()=>{
  if (playing) { stop(); return; }
  if (frame >= frameCount(id)-1) frame=0;
  previous=frame-1;
  startedAt=performance.now()-frame/FPS*1000;
  playing=true;
  play.textContent='Pause';
});
seek.addEventListener('input',()=>{
  stop();
  frame=Math.round(+seek.value*FPS);
  renderFrame(frame);
});
menu.addEventListener('change',()=>{
  stop();
  frame=0;
  renderFrame(frame,menu.value);
});
function tick(now) {
  if (playing) {
    frame=Math.min(frameCount(id)-1,Math.floor((now-startedAt)*FPS/1000));
    if (frame !== previous) {
      for (const cue of CUES) for (const name of ['approach','contact']) {
        const cueFrame=cue[name+'Frame'];
        if (cueFrame>previous && cueFrame<=frame) {
          const sound=audio[name];
          sound.currentTime=.012;
          sound.volume=.55;
          sound.play().catch(()=>{});
        }
      }
      renderFrame(frame);
      previous=frame;
    }
    if (frame===frameCount(id)-1) stop();
  }
  requestAnimationFrame(tick);
}
const requested=params.get('exercise');
renderFrame(0,Object.hasOwn(EXERCISES,requested)?requested:'lat-pulldown');
window.exercisePreview={ renderFrame, exercisePose, timeline, shots, frontDoubleBiceps, frameCount };
if (!exporting) requestAnimationFrame(tick);

