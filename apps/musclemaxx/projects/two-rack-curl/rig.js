import * as THREE from 'three';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';

const vector = (x, y, z) => new THREE.Vector3(x, y, z);
const up = vector(0, 1, 0);
const sphere = new THREE.SphereGeometry(1, 20, 14);
const rod = new THREE.CylinderGeometry(1, 1, 1, 18);
const cube = new THREE.BoxGeometry(1, 1, 1);
const material = (color, options = {}) => new THREE.MeshStandardMaterial({ color, ...options });
function mesh(parent, geometry, surface) {
  const object = new THREE.Mesh(geometry, surface);
  parent.add(object);
  return object;
}
function box(parent, surface, x, y, z, w, h, d) {
  const object = mesh(parent, cube, surface);
  object.position.set(x, y, z);
  object.scale.set(w, h, d);
  return object;
}
function segment(object, a, b, radiusX, radiusZ = radiusX, overlap = 0) {
  const direction = b.clone().sub(a);
  object.position.copy(a).lerp(b, 0.5);
  object.quaternion.setFromUnitVectors(up, direction.clone().normalize());
  object.scale.set(radiusX, direction.length() + overlap, radiusZ);
}

const bones = [
  ['leftShoulder','leftElbow',.069,.053],
  ['rightShoulder','rightElbow',.069,.053],
  ['leftElbow','leftHand',.055,.047],
  ['rightElbow','rightHand',.055,.047],
  ['leftHip','leftKnee',.083,.061],
  ['rightHip','rightKnee',.083,.061],
  ['leftKnee','leftAnkle',.061,.051],
  ['rightKnee','rightAnkle',.061,.051],
];
const silhouetteMask = {stencilWrite:true,stencilRef:1,stencilZPass:THREE.ReplaceStencilOp};
const outline = new THREE.MeshBasicMaterial({
  color:0x050507, side:THREE.BackSide, stencilWrite:true, stencilRef:1,
  stencilFunc:THREE.NotEqualStencilFunc, stencilWriteMask:0
});
function expandSilhouette(material, distance) {
  material.customProgramCacheKey=()=>`silhouette-${distance}`;
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      mvPosition.xyz += normalize(normalMatrix * normal) * ${distance.toFixed(4)};
      gl_Position = projectionMatrix * mvPosition;
    `);
  };
  return material;
}
expandSilhouette(outline,.024);

const glowLayers = [.039,.054,.072,.096].map((distance,index)=>({
  distance, opacity:[.14,.086,.049,.024][index]
}));
function addBodyGlow(surface) {
  return glowLayers.map(({distance,opacity})=>{
    const halo=expandSilhouette(outline.clone(),distance);
    halo.color.set(0xe2eaff);
    halo.transparent=true;
    halo.blending=THREE.AdditiveBlending;
    halo.depthWrite=false;
    halo.opacity=0;
    const layer=mesh(surface,surface.geometry,halo);
    layer.frustumCulled=false;
    layer.renderOrder=3;
    return {layer,opacity};
  });
}

function figureMesh(parent, geometry, surface) {
  const shape = mesh(parent, geometry, surface);
  mesh(shape, geometry, outline).renderOrder=2;
  return shape;
}
let haloTexture;
function headHalo(joint) {
  if (!haloTexture) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(64,64,12,64,64,64);
    gradient.addColorStop(0, 'rgba(255,255,255,0.97)');
    gradient.addColorStop(.30, 'rgba(255,255,255,0.55)');
    gradient.addColorStop(.58, 'rgba(255,255,255,0.14)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,128,128);
    haloTexture = new THREE.CanvasTexture(canvas);
  }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTexture, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
    toneMapped: false, opacity: 0
  }));
  halo.scale.set(.88,.88,1);
  joint.add(halo);
  return halo;
}

const pointNames = ['hips','shoulders','head',...new Set(bones.flatMap(([a,b])=>[a,b]))];

const resolution = 64;
const extent = 1.34;
const gridOffset = vector(0,.99,.18);
const step = extent * 2 / resolution;
const isolation = .043;
const blend = .035;

// Deposit a tapered capsule in the local voxel grid. The smooth union rounds
// bends and joins the limbs to the body before a single skin is extracted.
function addCapsule(field,a,b,baseA,baseB,muscle=0) {
  const range = Math.max(baseA,baseB)+muscle+isolation+blend;
  const gridMin = n=>Math.max(1,Math.floor(n));
  const gridMax = n=>Math.min(resolution-3,Math.ceil(n));
  const min = ['x','y','z'].map(k=>gridMin((Math.min(a[k],b[k])-gridOffset[k]-range+extent)/step));
  const max = ['x','y','z'].map(k=>gridMax((Math.max(a[k],b[k])-gridOffset[k]+range+extent)/step));
  const dx=b.x-a.x, dy=b.y-a.y, dz=b.z-a.z;
  const inverseLength=1/Math.max(1e-8,dx*dx+dy*dy+dz*dz);
  for (let z=min[2];z<=max[2];z++) {
    const pz=gridOffset.z-extent+z*step-a.z;
    for (let y=min[1];y<=max[1];y++) {
      const py=gridOffset.y-extent+y*step-a.y;
      let index=(z*resolution+y)*resolution+min[0];
      for (let x=min[0];x<=max[0];x++,index++) {
        const px=gridOffset.x-extent+x*step-a.x;
        const u=Math.max(0,Math.min(1,(px*dx+py*dy+pz*dz)*inverseLength));
        const radius=THREE.MathUtils.lerp(baseA,baseB,u)+muscle*(4*u*(1-u));
        const value=radius+isolation-Math.hypot(px-u*dx,py-u*dy,pz-u*dz);
        if (value<=0) continue;
        const old=field[index];
        const overlap=Math.max(0,blend-Math.abs(old-value));
        field[index]=Math.max(old,value)+(old>0?overlap*overlap/(4*blend):0);
      }
    }
  }
}

export class CharacterRig {
  constructor(parent, color=0xf7f6ed, headColor=0xf7f7f9) {
    this.root=new THREE.Group();
    parent.add(this.root);
    this.joints=Object.fromEntries(pointNames.map(name=>[name,new THREE.Object3D()]));
    this.root.add(...Object.values(this.joints));

    const skin=new THREE.MeshLambertMaterial({color,emissive:0x777881,emissiveIntensity:.45,...silhouetteMask});
    this.surface=new MarchingCubes(resolution,skin,false,false,16000);
    this.surface.position.copy(gridOffset);
    this.surface.scale.setScalar(extent);
    this.surface.isolation=isolation;
    this.surface.frustumCulled=false;
    const rim=mesh(this.surface,this.surface.geometry,outline);
    rim.frustumCulled=false;
    rim.renderOrder=2;
    this.root.add(this.surface);
    this.bodyGlow=addBodyGlow(this.surface);

    this.headColor=headColor;
    this.headSurface=new THREE.MeshBasicMaterial({color:headColor,...silhouetteMask});
    const head=figureMesh(this.joints.head,sphere,this.headSurface);
    head.scale.set(.171,.177,.171);
    this.halo=headHalo(this.joints.head);
  }

  setGlow(amount) {
    for (const {layer,opacity} of this.bodyGlow) {
      layer.visible=amount>0;
      layer.material.opacity=opacity*amount;
    }
    this.halo.material.opacity=amount*.56;
    this.halo.visible=amount>0;
    this.headSurface.color.set(amount>.18?0xffffff:this.headColor);
  }

  setPose(pose,growth=0,target='none') {
    let changed=this.growth!==growth||this.target!==target;
    this.target=target;
    this.growth=growth;
    for (const [name,coords] of Object.entries(pose)) {
      const joint=this.joints[name];
      if (!joint) continue;
      if (joint.position.x!==coords[0]||joint.position.y!==coords[1]||joint.position.z!==coords[2]) {
        joint.position.set(...coords);
        changed=true;
      }
    }
    if (!changed) return;
    const {surface,joints}=this;
    surface.reset();
    const f=surface.field;
    const point=name=>joints[name].position;
    const hips=point('hips'), shoulders=point('shoulders');
    const waist=hips.clone().lerp(shoulders,.38);
    const chest=hips.clone().lerp(shoulders,.82);
    addCapsule(f,point('leftHip'),point('rightHip'),.080,.080);
    addCapsule(f,hips,waist,.084,.076);
    addCapsule(f,waist,chest,.077,.106);
    for (const side of ['left','right']) {
      const shoulder=point(side+'Shoulder');
      const rib=chest.clone().lerp(shoulder,.54);
      addCapsule(f,waist,rib,.071,.079);
      addCapsule(f,rib,shoulder,.083,.065);
    }
    addCapsule(f,shoulders,point('head'),.051,.043);
    for (const [a,b,r1,r2] of bones) addCapsule(f,point(a),point(b),r1,r2);

    if (growth>0) {
      for (const side of ['left','right']) {
        const shoulder=point(side+'Shoulder');
        const sign=side==='left'?1:-1;
        if (target==='biceps'||target==='triceps') {
          const sideOfArm=target==='biceps'?1:-1;
          const elbow=point(side+'Elbow');
          const axis=elbow.clone().sub(shoulder).normalize();
          const normal=vector(0,0,sideOfArm);
          normal.addScaledVector(axis,-normal.dot(axis)).normalize().multiplyScalar(.022+.023*growth);
          addCapsule(f,shoulder.clone().lerp(elbow,.24).add(normal),
            shoulder.clone().lerp(elbow,.67).add(normal),.043+(target==='biceps'?.036:.028)*growth,.044+.030*growth,.032*growth);
        } else if (target==='lats') {
          const upper=chest.clone().lerp(shoulder,.62).add(vector(sign*.027,0,-.056));
          const lower=waist.clone().lerp(upper,.31);
          addCapsule(f,lower,upper,.047,.062+.040*growth,.028*growth);
        } else if (target==='chest') {
          const torsoAxis=shoulders.clone().sub(hips).normalize();
          const front=vector(0,torsoAxis.z<-.45?1:0,torsoAxis.z<-.45?0:1);
          const inner=chest.clone().addScaledVector(front,.050+.022*growth);
          const outer=inner.clone().lerp(shoulder,.63).addScaledVector(front,.030);
          addCapsule(f,inner,outer,.056+.022*growth,.053+.030*growth,.030*growth);
        }
      }
    }
    surface.update();
  }
}

export function benchPose(height, z = -.49) {
  const pose = { hips:[0,.90,.46], shoulders:[0,.92,-.40], head:[0,1.02,-.74] };
  for (const [side, sign] of [['left',1], ['right',-1]]) {
    const shoulder=vector(sign*.154,.935,-.4);
    const hand=vector(sign*.48,height,z);
    const axis=hand.clone().sub(shoulder);
    const reach=axis.length();
    axis.normalize();
    const pole=vector(sign*.30,-1,.35);
    const bend=pole.addScaledVector(axis,-pole.dot(axis)).normalize();
    const offset=Math.sqrt(Math.max(0,.405**2-(reach/2)**2));
    pose[side+'Shoulder']=shoulder.toArray();
    pose[side+'Hand']=hand.toArray();
    pose[side+'Elbow']=shoulder.lerp(hand,.5).addScaledVector(bend,offset).toArray();
    pose[side+'Hip'] = [sign*.13,.90,.46];
    pose[side+'Knee'] = [sign*.32,.84,1.00];
    pose[side+'Ankle'] = [sign*.36,.22,1.18];
  }
  return pose;
}

export function standingPose(swing = 0) {
  const pose = { hips:[0,.87,0], shoulders:[0,1.39,0], head:[0,1.68,0] };
  for (const [side, sign] of [['left',1], ['right',-1]]) {
    pose[side+'Shoulder'] = [sign*.146,1.39,0];
    pose[side+'Elbow'] = [sign*.335,1.17,.01 + sign*swing*.16];
    pose[side+'Hand'] = [sign*(.30 + .10*Math.abs(swing)),.89,.15 + sign*swing*.30];
    pose[side+'Hip'] = [sign*.13,.87,0];
    pose[side+'Knee'] = [sign*.15,.48,sign*swing*.10];
    pose[side+'Ankle'] = [sign*.19,.07,sign*swing*.23];
  }
  return pose;
}


export { vector, rod, material, mesh, box, segment };



