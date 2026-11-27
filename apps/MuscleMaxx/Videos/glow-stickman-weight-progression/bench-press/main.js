import * as THREE from 'three';
import { CharacterRig, benchPose, standingPose, vector, rod, material, mesh, box, segment } from './rig.js';
import weightCues from './weight-cues.json';

const steel = material(0xbab9b4, { metalness: 0.22, roughness: 0.48 });
const pad = material(0x262628);
const hook = material(0x963126);
const plateMaterials = [0x437bf5, 0xdc4b43, 0xf2ab35, 0x4bb977, 0xc65de3, 0xf0e4d5, 0xe28faa].map(color => material(color));
function gym(parent) {
  const group = new THREE.Group();
  parent.add(group);
  box(group, pad, 0,.76,.13,.42,.105,1.93);
  box(group, steel, 0,.43,.83,.10,.65,.11);
  box(group, steel, 0,.09,.83,.69,.075,.17);
  box(group, steel, 0,.12,-.63,1.57,.085,.11);
  for (const x of [-.73,.73]) {
    box(group, steel,x,.94,-.67,.09,1.8,.10);
    box(group, steel,x,.09,-.58,.16,.09,.65);
    box(group, hook,x,1.53,-.59,.12,.065,.16);
  }
  return group;
}

function barbell(parent) {
  const group = new THREE.Group();
  parent.add(group);
  const shaft = mesh(group, rod, steel);
  segment(shaft,vector(-1.29,0,0),vector(1.29,0,0),.025);
  const plates = [1,-1].flatMap(sign => plateMaterials.map((surface, index) => {
    const thickness = index === 0 ? .09 : .041;
    const p = mesh(group, rod, surface);
    const x = sign*(.88 + (index ? .064 + (index-1)*.043 : 0));
    segment(p,vector(x-thickness/2,0,0),vector(x+thickness/2,0,0),index ? .175+index*.008 : .235);
    p.userData.index = index;
    p.userData.side = sign;
    p.userData.rest = x;
    const collar = mesh(p, rod, steel);
    collar.scale.set(.29,1.47,.29);
    return p;
  }));
  const sparks = new THREE.Group();
  group.add(sparks);
  const spark = new THREE.MeshBasicMaterial({ color: 0xffecd0, transparent: true, depthWrite: false });
  for (let i = 0; i < 8; i++) {
    const fleck = mesh(sparks, new THREE.SphereGeometry(1,8,6), spark.clone());
    fleck.userData.angle = i * 2.4;
  }
  return { group, plates, sparks };
}

function createShot(upper) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x09090d);
  scene.fog = new THREE.Fog(0x09090d, 6, 11);
  scene.add(new THREE.HemisphereLight(0xffffff,0x84848f,1.25));
  const key = new THREE.DirectionalLight(0xf3f5ff,1.45);
  key.position.set(3,6,4);
  scene.add(key);
  const floor = box(scene, material(0x121216),0,-.07,0,30,.12,30);
  const equipment = gym(scene);
  const bar = barbell(scene);
  const mirror = new THREE.Group();
  scene.add(mirror);
  const frame = material(0x5c5c62);
  const edge = material(0xb2b2b7);
  box(mirror,material(0x101015),.23,1.25,-.61,2.04,2.5,.06);
  box(mirror,frame,-1.31,1.25,-.60,.75,2.5,.10);
  box(mirror,frame,1.30,1.25,-.60,.70,2.5,.10);
  for (const x of [-.94,.96]) box(mirror,edge,x,1.25,-.53,.037,2.5,.045);
  const lifter = new CharacterRig(scene,0xf8f8fa,upper ? 0xfafaff : 0xa3aab3);
  const companion = new CharacterRig(scene,0xf8f8fa,upper ? 0xffffff : 0xa3aab3);
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,.1,30);
  return { scene, equipment, bar, lifter, companion, camera, floor, mirror };
}

const film = document.querySelector('#film');
const renderer = new THREE.WebGLRenderer({ antialias:true, preserveDrawingBuffer:true,stencil:true });
renderer.setPixelRatio(1);
renderer.setSize(720,1280,false);
renderer.setScissorTest(true);
film.prepend(renderer.domElement);
const shots = [createShot(true), createShot(false)];
const fps = weightCues.fps;
const loadEvents = weightCues.events.map(cue => ({
  approach: cue.approachFrame/fps,
  contact: cue.contactFrame/fps,
  end: cue.contactFrame/fps+.33
}));
const starts = [0,...loadEvents.map(event => event.contact),10.48];
const repStarts = [0,...loadEvents.map(event => event.end)];
const smooth = (a,b,value) => THREE.MathUtils.smoothstep(value,a,b);
const audio = document.querySelector('#soundtrack');
const duration = 13.8;
const topLabel = document.querySelector('#top');
const bottomLabel = document.querySelector('#bottom');
const title = document.querySelector('#title');
const subtitle = document.querySelector('#subtitle');
const seek = document.querySelector('#seek');
const play = document.querySelector('#play');

function updateShot(shot, t, month, local, upper, finale, demo) {
  const { equipment, bar, lifter, companion, camera, mirror } = shot;
  const growth = upper ? Math.pow(month / 6, 1.4) : 0;
  equipment.visible = bar.group.visible = !finale && !demo;
  companion.root.visible = mirror.visible = finale && !demo;
  lifter.root.position.set(0,0,0);
  lifter.root.rotation.y = 0;
  lifter.setGlow(0);

  if (finale || demo) {
    const elapsed = Math.max(0,t-starts[7]);
    const turn = .74 * (smooth(.08,.65,elapsed) - smooth(1.90,2.43,elapsed))
       - .78 * smooth(2.52,3.22,elapsed);
    const flex = .62 * (smooth(.18,.68,elapsed) - smooth(2.30,2.87,elapsed));
    const step = demo ? Math.sin(t * 5) : .12*Math.sin(elapsed*3);
    const pose = standingPose(step);
    const reflected = standingPose(-step);
    for (const [side, sign] of [['left',1],['right',-1]]) {
      pose[side+'Elbow'][0] += sign*flex*.13;
      pose[side+'Hand'][0] += sign*flex*.17;
      pose[side+'Hand'][1] += flex*.10;
      reflected[side+'Elbow'][0] += sign*flex*.13;
      reflected[side+'Hand'][0] += sign*flex*.17;
      reflected[side+'Hand'][1] += flex*.10;
    }
    lifter.root.position.set(demo ? .20*Math.sin(t*2) : -.65,0,.32);
    lifter.root.rotation.y = demo ? .58*Math.sin(t*2) : turn;
    lifter.setPose(pose, demo ? .65 : growth*1.65);
    lifter.setGlow(upper ? .97 : 0);
    companion.root.position.set(.38,.12,-.34);
    companion.root.scale.setScalar(.80);
    companion.root.rotation.y = -turn;
    companion.setPose(reflected,growth*1.53);
    companion.setGlow(upper ? .91 : 0);
    camera.position.set(0,1.38,5);
    camera.lookAt(demo ? 0 : -.10,1.14,0);
    camera.zoom = demo ? .93 : 1.02 + .19*smooth(.58,2.30,elapsed);
  } else {
    const loadingIndex = upper ? loadEvents.findIndex(event => t >= event.approach && t < event.end) : -1;
    const loading = loadingIndex >= 0;
    const loadingEvent = loadEvents[loadingIndex];
    const sinceContact = loading ? t-loadingEvent.contact : -1;
    const hit = sinceContact >= 0 ? Math.exp(-sinceContact*25) : 0;
    const repTime = upper ? t-repStarts[month] : t-.025;
    const phase = ((repTime % 1.37) + 1.37) % 1.37;
    const drop = smooth(.07,.36,phase) - smooth(.44,.73,phase);
    const height = loading ? 1.49 - .035*hit*Math.sin(sinceContact*52) : 1.63-.47*drop;
    const barZ = loading ? -.61 : -.61+.11*drop;
    bar.group.position.set(0,height,barZ);

    const slide = loading ? 1-smooth(loadingEvent.approach,loadingEvent.contact,t) : 0;
    const plateCount = loading ? loadingIndex+1 : upper ? month : 0;
    for (const plate of bar.plates) {
      const {index,side,rest} = plate.userData;
      plate.visible = index <= plateCount && (!loading || index !== plateCount || side === -1 || sinceContact >= 0);
      plate.position.x = rest - (loading && index === plateCount && side === -1 ? .38*slide : 0);
    }
    bar.sparks.visible = sinceContact >= 0 && sinceContact < .18;
    if (bar.sparks.visible) {
      bar.sparks.position.x = -1.03-(plateCount-1)*.043;
      for (const fleck of bar.sparks.children) {
        const angle = fleck.userData.angle;
        const spread = .045+sinceContact*(1.05+.35*Math.sin(angle*3));
        fleck.position.set(-sinceContact*.42,Math.cos(angle)*spread-.65*sinceContact**2,Math.sin(angle)*spread);
        fleck.scale.setScalar(.011+.007*hit);
        fleck.material.opacity = Math.max(0,1-sinceContact/.18);
      }
    }
    if (loading) {
      lifter.root.position.set(-1.72,0,-.17);
      lifter.root.rotation.y = 2.15;
      const pose = standingPose(-.36);
      pose.hips[2] -= .14;
      pose.shoulders[2] += .09;
      pose.head[2] += .18;
      const target = lifter.root.worldToLocal(vector(-.98-(plateCount-1)*.043-.38*slide-(sinceContact >= 0 ? .18*smooth(0,.22,sinceContact) : 0),height,barZ));
      pose.leftElbow = [.24,1.24,.34];
      pose.rightElbow = [-.28,1.30,.32];
      pose.leftHand = [target.x+.05,target.y-.11,target.z+.01];
      pose.rightHand = [target.x-.13,target.y-.03,target.z-.02];
      lifter.setPose(pose,growth);
      lifter.setGlow(.42+.30*growth+.23*hit);
      camera.position.set(-3.15,1.98,3.75);
      camera.lookAt(-1.15,1.20,-.33);
      camera.zoom = 1.15+.10*smooth(loadingEvent.approach,loadingEvent.contact,t);
    } else {
      lifter.setPose(benchPose(height,barZ),growth);
      const flash = .46*(smooth(.67,.75,phase)-smooth(.80,1.02,phase));
      lifter.setGlow(upper ? growth*(.20+flash) : 0);
      if (!upper && month === 0) lifter.headSurface.color.set(0xfafaff);
      camera.position.set(-4.5,3.38,3.15);
      camera.lookAt(-.18,1.08,-.12);
      camera.zoom = .82 + (upper ? .055*growth : 0);
    }
  }
  camera.updateProjectionMatrix();
}

export function renderAt(seconds, demo = false) {
  const time = Math.max(0,Math.min(duration,seconds));
  const month = Math.min(6,starts.findLastIndex(start => start <= time));
  const local = time-starts[month];
  const finale = time >= starts[7];
  title.textContent = demo ? 'POSE DEMO' : finale
    ? ('SAME BENCH.'.slice(0,Math.min(11,Math.floor((time-10.48)*22))) +
      (time > 11.47 ? '\n'+'DIFFERENT CHEST.'.slice(0,Math.floor((time-11.47)*16)) : '') +
      (time < 12.67 && Math.floor(time*7)%2 === 0 ? '▮' : ''))
    : 'MONTH ' + (month+1) + (month > 0 && month < 6 ? '  ››' : '');
  subtitle.textContent = demo || finale ? '' : 'SAME BENCH. SAME EFFORT.';
  film.classList.toggle("finale",finale);
  topLabel.hidden = bottomLabel.hidden = demo;
  const current = 40+month*5;
  topLabel.querySelector('b').textContent = current+' KG';
  topLabel.querySelector('small').textContent = month ? '40 → '+current+' KG' : 'STARTING LOAD';
  topLabel.querySelector('.gain').textContent = month && local < .52 ? '+5 KG' : '';
  bottomLabel.querySelector('.gain').textContent = month && local < .52 ? '+0 KG' : '';
  renderer.setViewport(0,0,720,1280);
  renderer.setScissor(0,0,720,1280);
  renderer.setClearColor(0x050505);
  renderer.clear();
  shots.forEach((shot,index) => {
    const y = index === 0 ? 573 : 44;
    const height = 513;
    const aspect = 720/height;
    const halfHeight = .98;
    shot.camera.left = -aspect*halfHeight;
    shot.camera.right = aspect*halfHeight;
    shot.camera.top = halfHeight;
    shot.camera.bottom = -halfHeight;
    updateShot(shot,time,month,local,index===0,finale,demo);
    renderer.setViewport(0,y,720,height);
    renderer.setScissor(0,y,720,height);
    renderer.render(shot.scene,shot.camera);
  });
  seek.value = time;
}

const exporting = new URLSearchParams(location.search).has('export');
document.body.classList.toggle('export',exporting);
let position = 0;
let playing = false;
let demo = false;
let lastFrame = performance.now();

async function beginPlayback() {
  if (!demo && position >= duration) position = 0;
  playing = true;
  play.textContent = 'Pause';
  if (!demo) {
    audio.currentTime = position;
    try { await audio.play(); } catch { /* Use the animation clock if audio is unavailable. */ }
  }
}
function pausePlayback() {
  audio.pause();
  playing = false;
  play.textContent = 'Play';
}
play.addEventListener('click',() => {
  if (playing) pausePlayback();
  else beginPlayback();
});
seek.addEventListener('input',() => {
  pausePlayback();
  position = Number(seek.value);
  demo = false;
  renderAt(position);
});
document.querySelector('#pose').addEventListener('click',() => {
  pausePlayback();
  demo = !demo;
  position = 0;
  beginPlayback();
  renderAt(position,demo);
});
function tick(now) {
  if (playing) {
    position = !demo && !audio.paused
      ? audio.currentTime : position + Math.min(.1,(now-lastFrame)/1000);
    if (position >= duration) {
      if (demo) position = 0;
      else pausePlayback();
    }
    renderAt(position,demo);
  }
  lastFrame = now;
  requestAnimationFrame(tick);
}
window.benchPress = { renderAt, rigs:shots.map(shot => shot.lifter), standingPose, benchPose, weightCues, shots };
renderAt(0);
if (!exporting) requestAnimationFrame(tick);





