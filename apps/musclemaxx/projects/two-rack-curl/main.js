import * as THREE from 'three';
import {CharacterRig, vector, rod, material, box, mesh, segment} from './rig.js';
import {exercisePose, frontDoubleBiceps} from './exercises/motion.js';
import {FPS,TOTAL,ROUND,FINALE,LOADS,RACK_X,RACK_Z,RACK_HEIGHT,GRIP,TARGET,CARRY,
  DROP,LAND,PAD_TOP,CUES,getState,smooth,wristHeight} from './timeline.js';

const v=vector;
const dark=material(0x282b38,{roughness:.87});
const rubber=material(0x20242c,{roughness:1});
const steel=material(0x9aacc0,{metalness:.45,roughness:.35});
const blues=[0x3d75e7,0x447ffe,0x568bff].map(color=>material(color,{emissive:0x123575,emissiveIntensity:.4}));
const hex=new THREE.CylinderGeometry(1,1,1,6);
const sparkShape=new THREE.SphereGeometry(1,8,6);
const workX=-.22;
const rackRoot=v(RACK_X,0,.21);
const workRoot=v(workX,0,0);
const sides=[['right',-1],['left',1]];
const restPose=()=>exercisePose('dumbbell-curl',0).pose;
const radius=index=>.080+index*.011;
const rackDepth=index=>RACK_Z+.08*(1-index);

function beam(parent,surface,a,b,r) {
  const node=mesh(parent,rod,surface);
  segment(node,v(...a),v(...b),r);
  return node;
}
function marker(parent,text,at) {
  const canvas=document.createElement('canvas');
  canvas.width=256; canvas.height=100;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#121724';ctx.fillRect(0,0,256,100);
  ctx.fillStyle='#dfebff';ctx.font='bold 60px Consolas';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(text,128,55);
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
  const plate=mesh(parent,new THREE.PlaneGeometry(.21,.081),new THREE.MeshBasicMaterial({map:tex}));
  plate.position.fromArray(at);
  return plate;
}
function rack(scene) {
  const unit=new THREE.Group();scene.add(unit);
  for(const s of [-1,1]) {
    box(unit,dark,RACK_X+s*.48,.585,RACK_Z+.17,.069,1.12,.078);
    box(unit,dark,RACK_X+s*.48,.039,RACK_Z,.12,.071,.65);
  }
  RACK_HEIGHT.forEach((y,i)=>{
    const z=rackDepth(i);
    box(unit,dark,RACK_X,y-.025,z,.99,.052,.39);
    for(const s of [-1,1]) {
      box(unit,rubber,RACK_X+s*GRIP,y+.003,z,.33,.014,.23);
      for(const q of [-1,1]) {
        box(unit,steel,RACK_X+s*GRIP+q*.119,y+.014,z+.105,.031,.026,.07);
      }
    }
    marker(unit,LOADS[i]+' KG',[RACK_X,y-.020,z+.199]);
  });
  return unit;
}
function dumbbell(scene,index,sign) {
  const group=new THREE.Group();scene.add(group);
  beam(group,steel,[-.080,0,0],[.080,0,0],.018);
  for(const s of [-1,1]) {
    const head=mesh(group,hex,blues[index]);
    head.rotation.z=Math.PI/2;
    head.position.x=s*(.076+index*.006);
    head.scale.set(radius(index),.071+index*.012,radius(index));
    beam(group,steel,[head.position.x+s*.027,0,0],[head.position.x+s*.041,0,0],.027);
  }
  return {group,index,sign,state:'rack'};
}
function shot() {
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x11141e);
  scene.fog=new THREE.Fog(0x11141e,5.5,10);
  scene.add(new THREE.HemisphereLight(0xf2f5ff,0x636674,1.65));
  const light=new THREE.DirectionalLight(0xffefd8,1.8);light.position.set(2,4,3);scene.add(light);
  box(scene,material(0x171a23),0,-.065,0,20,.12,20);
  const storage=rack(scene);
  const pad=box(scene,rubber,workX,PAD_TOP/2,.47,1.19,PAD_TOP,.71);
  const lifter=new CharacterRig(scene,0xf8f8fa,0xffffff);
  lifter.setGlow(.76);
  const weights=LOADS.flatMap((_,i)=>sides.map(([,sign])=>dumbbell(scene,i,sign)));
  const sparks=new THREE.Group();scene.add(sparks);
  for(let i=0;i<9;i++) {
    const fleck=mesh(sparks,sparkShape,new THREE.MeshBasicMaterial({color:0xffdea0,transparent:true,depthWrite:false}));
    fleck.userData.angle=i*2.4;
  }
  return {scene,storage,pad,lifter,weights,sparks,camera:new THREE.OrthographicCamera(-1.65,1.65,1.17,-1.17,.1,20)};
}
function rackGrip(index,sign) { return v(RACK_X+sign*GRIP,wristHeight(index),rackDepth(index)); }

function aimArm(pose,side,sign,target) {
  const shoulder=v(...pose[side+'Shoulder']);
  const axis=target.clone().sub(shoulder);
  const length=axis.length();
  if(length>=.697||length<=.057) throw Error('Pickup grip out of reach: '+length.toFixed(3));
  axis.normalize();
  const pole=v(sign*.7,0,-.8);
  const perpendicular=pole.addScaledVector(axis,-pole.dot(axis)).normalize();
  const along=(.377**2-.320**2+length**2)/(2*length);
  pose[side+'Elbow']=shoulder.clone().addScaledVector(axis,along)
    .addScaledVector(perpendicular,Math.sqrt(.377**2-along**2)).toArray();
  pose[side+'Hand']=target.toArray();
}
function pickupPose(index,time) {
  const pose=restPose();
  const reach=smooth(3,TARGET,time);
  const lift=smooth(TARGET,TARGET+9,time);
  const go=smooth(CARRY,49,time);
  const dip=(.063+index*.085)*reach*(1-smooth(TARGET+5,46,time));
  for(const point of ['hips','shoulders','head','leftHip','rightHip','leftShoulder','rightShoulder']) {
    pose[point][1]-=dip;
    pose[point][2]+=.026*reach*(1-lift);
  }
  for(const [side,sign] of sides) {
    const hand=v(...pose[side+'Hand']);
    const grip=rackGrip(index,sign).add(v(0,.071*lift+.10*smooth(TARGET+7,39,time),-.29*lift)).sub(rackRoot);
    hand.lerp(grip,reach*(1-go));
    aimArm(pose,side,sign,hand);
    const step=Math.sin((time-CARRY)*.45+sign*1.57)*Math.sin(Math.PI*go);
    pose[side+'Ankle'][1]+=.055*Math.max(0,step);
    pose[side+'Ankle'][2]+=.075*step;
    pose[side+'Knee'][2]+=.044*step;
  }
  return pose;
}
function dropPoint(shot,weight,frame) {
  const i=weight.index;
  const [side]=sides.find(([,sign])=>sign===weight.sign);
  const origin=v(...restPose()[side+'Hand']).add(workRoot).add(v(0,.035,.09));
  const f=frame-(i*ROUND+DROP);
  const t=Math.max(0,Math.min(1,f/(LAND-DROP)));
  const landing=PAD_TOP+radius(i);
  const bounce=f>LAND-DROP?.072*Math.sin(Math.PI*smooth(0,12,f-(LAND-DROP)))*Math.exp(-.09*(f-(LAND-DROP))):0;
  const stagger=i*.21;
  weight.group.position.set(origin.x+weight.sign*(.052+i*.017)*t,origin.y+(landing-origin.y)*t*t+bounce,origin.z+(.295+stagger)*t);
  weight.group.rotation.set(.19*Math.sin(Math.PI*t),weight.sign*(.15+i*.18)*t,0);
  weight.state=t<1?'air':'pad';
}

function update(shot,frame,upper) {
  const state=getState(frame,upper);
  const {lifter,weights,storage,pad,camera,sparks}=shot;
  const loadedIndex=upper?state.round:0;
  const leaving=upper&&state.round<2&&state.time>=DROP;
  const fetching=state.pick&&state.time<50&&!state.finale;
  let root=workRoot.clone();
  let pose;
  if(state.finale) {
    pose=frontDoubleBiceps(smooth(FINALE+4,FINALE+31,frame));
    root.set(0,0,0);
  } else if(fetching) {
    root=rackRoot.clone().lerp(workRoot,smooth(CARRY,49,state.time));
    pose=pickupPose(loadedIndex,state.time);
  } else {
    pose=exercisePose('dumbbell-curl',state.phase).pose;
    if (upper&&state.round<2) {
      const toss=smooth(DROP-6,DROP,state.time)-smooth(DROP,DROP+15,state.time);
      const walk=smooth(154,209,state.time);
      root.lerp(rackRoot,walk);
      for (const [side,sign] of sides) {
        if (toss>0) {
          const hand=v(...pose[side+'Hand']).add(v(0,.035*toss,.09*toss));
          aimArm(pose,side,sign,hand);
        }
        const step=Math.sin((state.time-154)*.43+sign*1.57)*Math.sin(Math.PI*walk);
        pose[side+'Ankle'][1]+=.063*Math.max(0,step);
        pose[side+'Ankle'][2]+=.084*step;
        pose[side+'Knee'][2]+=.041*step;
      }
    }
  }
  lifter.root.position.copy(root);
  // The biceps are the sole growth region. The comparison still shows a smaller change with its fixed load.
  const growth=upper?.52*state.round:.29*state.round;
  lifter.setPose(pose,growth,'biceps');
  storage.visible=pad.visible=!state.finale;
  for(const weight of weights) {
    const {group,index,sign}=weight;
    const [side]=sides.find(([,s])=>s===sign);
    group.visible=!state.finale;
    group.rotation.set(0,0,0);
    const hasDropped=upper&&index<2&&frame>=index*ROUND+DROP;
    const inHand=index===loadedIndex&&!leaving&&(!fetching||state.time>=TARGET);
    if(hasDropped) dropPoint(shot,weight,frame);
    else if(inHand) {
      group.position.fromArray(pose[side+'Hand']).add(root);
      weight.state='held';
    } else {
      group.position.copy(rackGrip(index,sign));
      weight.state='rack';
    }
  }
  const impact=upper&&state.round<2?state.time-LAND:-1;
  sparks.visible=impact>=0&&impact<9;
  if (sparks.visible) {
    sparks.position.set(workX,.071,.42+state.round*.21);
    for(const fleck of sparks.children) {
      const a=fleck.userData.angle,t=impact/8;
      fleck.position.set(Math.cos(a)*(.17+t*.35),.065*Math.sin(Math.PI*t),Math.sin(a)*(.065+t*.17));
      fleck.scale.setScalar(.016*(1-t)+.004);
      fleck.material.opacity=1-t;
    }
  }
  camera.position.set(state.finale?0:-2.28,state.finale?1.38:2.22,5);
  camera.lookAt(state.finale?0:.26,state.finale?1.29:1.04,.18);
  camera.zoom=state.finale?1.35:1.06;
  camera.updateProjectionMatrix();
  return state;
}

const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});
renderer.setSize(720,1280,false);
renderer.setScissorTest(true);
document.querySelector('#film').prepend(renderer.domElement);
const scenes=[shot(),shot()];
const [top,bottom]=[document.querySelector('#top'),document.querySelector('#bottom')];
const title=document.querySelector('#title'),round=document.querySelector('#round');
const footer=document.querySelector('#footer'),seek=document.querySelector('#seek');
const play=document.querySelector('#play');
const exporting=new URLSearchParams(location.search).has('export');
document.body.classList.toggle('export',exporting);

function render(frame) {
  const f=Math.min(TOTAL-1,Math.max(0,Math.floor(frame)));
  renderer.setViewport(0,0,720,1280);renderer.setScissor(0,0,720,1280);
  renderer.setClearColor(0x07080b);renderer.clear();
  const states=scenes.map((shot,i)=>{
    const state=update(shot,f,i===0);
    const y=i===0?578:39;
    renderer.setViewport(0,y,720,535);renderer.setScissor(0,y,720,535);renderer.render(shot.scene,shot.camera);
    return state;
  });
  const finish=states[0].finale;
  title.textContent=finish?'FRONT DOUBLE BICEPS':'DUMBBELL CURL';
  round.textContent=finish?'SAME CURL · TWO ROUTINES':'ROUND '+(states[0].round+1)+' / 3';
  [top,bottom].forEach((el,i)=>{
    const state=states[i];
    el.querySelector('b').textContent=(finish&&i===0?'8 → 12 → 16':state.weight)+' KG';
    el.querySelector('small').textContent='PER HAND';
    el.querySelector('.rep-total').textContent=finish?(i===0?'2':'5')+' REPS / ROUND':state.count+' / '+state.reps+' REPS';
    el.querySelector('.mode').textContent=i===0?'INCREASING LOAD':'FIXED LOAD';
  });
  footer.textContent=finish?'MUSCLEMAXX':'ELBOWS STEADY · CONTROL THE LOWERING';
  seek.value=f;
  return states;
}
const media=new Audio(document.querySelector('meta[name="audio"]')?.content || '');
let frame=0,playing=false,last=0;
play.addEventListener('click',async()=>{
  if(playing){media.pause();playing=false;play.textContent='Play';return;}
  if(frame===TOTAL-1) frame=0;
  media.currentTime=frame/FPS;
  last=performance.now()-frame/FPS*1000;
  playing=true;play.textContent='Pause';
  await media.play().catch(()=>{});
});
seek.addEventListener('input',()=>{
  media.pause();playing=false;play.textContent='Play';frame=+seek.value;render(frame);
});
function tick(t){
  if(playing){
    const next=Math.min(TOTAL-1,Math.floor((media.paused?(t-last)/1000:media.currentTime)*FPS));
    if(next!==frame){frame=next;render(frame);}
    if(next===TOTAL-1){playing=false;media.pause();play.textContent='Play';}
  }
  requestAnimationFrame(tick);
}
window.rackCurl={render,scenes,events:CUES};
render(0);
if(!exporting) requestAnimationFrame(tick);




