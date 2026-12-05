
import * as THREE from 'three';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/montserrat/latin-800.css';
import {createMannequin} from './mannequin.mjs';
import {createStudio, addFloorShadows, createBackdrop, compositeMannequin} from './studio.mjs';
import {posePressArm} from './press-arm.mjs';
import words from './words.json';
import timing from './timing.json';

const W=540, H=960, ratio=4/3;
const canvas=document.querySelector('canvas');
canvas.width=W*ratio;
canvas.height=H*ratio;
const ctx=canvas.getContext('2d',{alpha:false});
const scene=new THREE.Scene();
const actor=createMannequin();
scene.add(actor.group);
const renderer=createStudio(scene,canvas.width,canvas.height);
const backdrop=createBackdrop(canvas.width,canvas.height);
const camera=new THREE.OrthographicCamera();
const blue='#399bff', white='#f2f6ff', muted='#a5b7cd', red='#ff5e69';
const v=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const up=v(0,1);
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{const p=clamp(x);return p*p*(3-2*p);};
const lerp=THREE.MathUtils.lerp;

function paint(color,metalness=.18){
  return new THREE.MeshStandardMaterial({color,metalness,roughness:.49});
}
const steel=paint('#9aaabb',.55), posts=paint('#384b62',.35);
const iron=paint('#263446',.3), accent=paint('#2789ef',.29), edge=paint('#42637f');
function mesh(group,geometry,material){
  const object=new THREE.Mesh(geometry,material);
  object.castShadow=true;
  group.add(object);
  return object;
}
function box(group,x,y,z,width,height,depth,material){
  const object=mesh(group,new THREE.BoxGeometry(width,height,depth),material);
  object.position.set(x,y,z);
  return object;
}
function ring(group,z,radius,width,material,y=0){
  const object=mesh(group,new THREE.CylinderGeometry(radius,radius,width,40),material);
  object.rotation.x=Math.PI/2;
  object.position.set(0,y,z);
  return object;
}
function shaft(group,length,sag){
  const points=Array.from({length:25},(_,i)=>{
    const z=length*(i/24-.5);
    return v(0,-sag*(Math.abs(z)/(length/2))**2,z);
  });
  mesh(group,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),48,.033,12,false),steel);
}

const rack=new THREE.Group(), heavy=new THREE.Group(), regular=new THREE.Group();
scene.add(rack,heavy,regular);
for(const sign of [-1,1]){
  const z=sign*.88;
  box(rack,.43,1.25,z,.14,2.50,.14,posts);
  box(rack,.13,.081,z,1.80,.14,.29,posts);
  box(rack,.31,2.23,z,.39,.095,.19,steel);
  box(rack,.43,1.19,z,.125,.83,.163,edge);
  for(let i=0;i<7;i++)box(rack,.354,.89+i*.12,z,.026,.042,.06,iron);
}
box(rack,.43,2.50,0,.18,.12,1.92,posts);
shaft(heavy,4.44,.36);
shaft(regular,2.92,0);
for(const sign of [-1,1]){
  for(let i=0;i<9;i++){
    const distance=1.04+i*.137;
    ring(heavy,sign*distance,.397+(i%3)*.025,.125,i===8?accent:i%3===0?edge:iron,-.36*(distance/2.22)**2);
  }
  ring(heavy,sign*2.20,.115,.09,steel,-.36*(2.20/2.22)**2);
  ring(regular,sign*1.19,.302,.14,iron);
  ring(regular,sign*1.28,.273,.054,accent);
  ring(regular,sign*1.375,.10,.095,steel);
}
const phone=new THREE.Group();
scene.add(phone);
box(phone,0,0,0,.22,.42,.045,iron);
box(phone,0,0,.024,.194,.388,.009,accent);
addFloorShadows(scene,renderer,actor.group);
actor.group.traverse(o=>{if(o.isMesh)o.castShadow=true;});

function segment(object,a,b){
  object.position.copy(a).lerp(b,.5);
  object.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
}
function joint(pin,at,side,offset){
  pin.ring.position.copy(at).addScaledVector(side,offset);
  pin.center.position.copy(pin.ring.position).addScaledVector(side,-.005);
  pin.ring.quaternion.setFromUnitVectors(v(0,0,1),side);
  pin.center.quaternion.setFromUnitVectors(up,side);
}
function kneeFor(hip,ankle){
  const delta=ankle.clone().sub(hip);
  const reach=delta.length();
  const axis=delta.divideScalar(reach);
  const bend=v(-1,0,0);
  bend.addScaledVector(axis,-bend.dot(axis)).normalize();
  const thigh=.703, shin=.686;
  const along=(thigh**2-shin**2+reach**2)/(2*reach);
  return hip.clone().addScaledVector(axis,along)
    .addScaledVector(bend,Math.sqrt(Math.max(0,thigh**2-along**2)));
}
function pose({depth=0,stance=0,held=true,load='heavy',shake=0,walk=0,phonePose=false,regularRacked=false}={}){
  const {torso,head,neck,hips,limbs}=actor.parts;
  const hip=v(.14+stance+.31*depth,1.47-.65*depth,0);
  const lean=Math.PI/2+.11+.31*depth;
  const spine=v(Math.cos(lean),Math.sin(lean));
  const lift=(n,z=0)=>hip.clone().addScaledVector(spine,n).add(v(0,0,z));
  for(const [part,n] of [[hips,0],[torso,.67],[neck,1.00],[head,1.26]]){
    part.position.copy(lift(n));
    part.rotation.set(0,0,lean+(part===head?(phonePose?.23:-.08):0));
  }
  const back=lift(.85).add(v(.16,.04,0));
  heavy.visible=load==='heavy';
  regular.visible=load==='regular';
  heavy.position.set(.17+shake*.010,2.34,0);
  heavy.rotation.x=shake*.008;
  regular.position.copy(regularRacked?v(.198,2.304,0):back);
  rack.visible=!phonePose;
  phone.visible=phonePose;
  if(phonePose){
    phone.position.copy(lift(.66,.34)).add(v(-.50,-.035,0));
    phone.rotation.set(-.15,1.25,.04);
    phone.updateMatrixWorld(true);
  }
  for(const arm of limbs){
    const {sign}=arm, out=v(0,0,sign);
    const shoulder=lift(.88,sign*.35);
    const step=walk*Math.sin(sign*1.15);
    const ankle=v(-.085+stance+step,.153+Math.max(0,-step)*.23,sign*.30);
    const hipJoint=lift(0,sign*.21);
    const knee=kneeFor(hipJoint,ankle);
    segment(arm.thigh,hipJoint,knee);
    segment(arm.shin,knee,ankle);
    joint(arm.kneePin,knee,out,.106);
    joint(arm.hipPin,hipJoint,out,.11);
    arm.foot.position.copy(ankle).add(v(-.084,-.005,0));
    arm.foot.rotation.z=Math.PI/2;
    const bar=load==='heavy'?heavy:regular;
    const grip=bar.position.clone().add(v(0,load==='heavy'?-.036:0,sign*.59));
    const wrist=phonePose ? (sign>0?phone.localToWorld(v(.13,-.105,.009)):shoulder.clone().add(v(-.24,-1.12,-.05)))
      : held?grip:shoulder.clone().add(v(-.12,-1.18,sign*.09));
    posePressArm(arm,shoulder,wrist,phonePose?v(-.09,-1,sign*.2):held?v(.62,-.8,sign):v(-1,0,sign));
    arm.hand.rotation.set(0,phonePose?1.25:0,held&&!phonePose?.42:1.35);
  }
}

function pointCamera(width,az,height,target){
  const angle=THREE.MathUtils.degToRad(az);
  camera.left=-width/2;
  camera.right=width/2;
  camera.top=width*H/W/2;
  camera.bottom=-camera.top;
  camera.near=.04;
  camera.far=45;
  camera.position.set(7*Math.sin(angle),height,7*Math.cos(angle));
  camera.lookAt(target);
  camera.updateProjectionMatrix();
}
const normal=word=>word.toLowerCase().replace(/[^a-z0-9]/g,'');
function cue(phrase, fallback, after=0){
  const target=phrase.split(' ').map(normal);
  const index=words.findIndex(({start},i)=>start>=after&&target.every((word,j)=>word===normal(words[i+j]?.word??'')));
  return index<0?fallback:words[index].start;
}
const marks={
  bar:cue('look at the bar',4.1),
  under:cue('you get underneath',6.4),
  push:cue('and push',8.4),
  rattle:cue('the plates rattle',9.1),
  zero:cue('zero reps',12.0),
  unracks:cue('zero unracks',13.4),
  phone:cue('you open musclemaxx',15.0),
  actual:cue('so you load',22.0),
  sixth:cue('on the sixth',25.0),
  lock:cue('you lock it out',26.54)+.69,
  cta:cue('try musclemaxx',32),
};
function type(text,x,y,size,color=white,weight=800){
  ctx.font=weight+' '+size+'px Montserrat';
  ctx.fillStyle=color;
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(text,x,y);
}
const groups=[];
for(const word of words){
  const group=groups.at(-1);
  if(!group||group.length===4||/[.!?]$/.test(group.at(-1).word)||word.start-group.at(-1).end>.36)groups.push([word]);
  else group.push(word);
}
function captions(t,y=781){
  const group=groups.find(items=>t>=items[0].start&&t<=items.at(-1).end+.13);
  if(!group)return;
  const labels=group.map(({word})=>word.replace(/musclemaxx?/i,'MuscleMaxx'));
  const width=(label,size)=>{ctx.font='700 '+size+'px Montserrat';return ctx.measureText(label).width;};
  const size=Math.min(32,32*460/width(labels.join(' '),32));
  let x=(W-width(labels.join(' '),size))/2;
  ctx.save();
  ctx.shadowColor='#070a10';
  ctx.shadowBlur=7;
  for(const [i,label] of labels.entries()){
    type(label,x+width(label,size)/2,y,size,t>=group[i].start&&t<=group[i].end?blue:white,700);
    x+=width(label+' ',size);
  }
  ctx.restore();
}
function phoneOverlay(t){
  ctx.save();
  const p=smooth((t-marks.phone)/.55);
  ctx.translate(112-(1-p)*165,477);
  ctx.rotate(-.065);
  ctx.beginPath();ctx.roundRect(-91,-145,182,290,20);
  ctx.fillStyle='#080e18';ctx.fill();
  ctx.strokeStyle='#536a85';ctx.lineWidth=2;ctx.stroke();
  type('MuscleMaxx',0,-104,22,blue);
  type('WORKOUT LOG',0,-59,14,muted);
  type('Back squat',0,-4,21);
  type('100 KG × 5',0,40,23);
  type('LAST SESSION',0,96,12,muted);
  ctx.restore();
}
function render(t){
  const {bar,under,push,rattle,zero,unracks,phone:phoneTime,actual,sixth,lock,cta}=marks;
  let label='', count='', note='', countColor=white, showPhone=false;
  if(t<bar){
    const p=smooth(t/bar);
    pose({stance:lerp(-.66,-.27,p),walk:.11*Math.sin(t*5),held:false});
    pointCamera(lerp(5.7,5.22,p),lerp(-35,-20,p),3.43,v(.10,1.48,0));
    label='1,000 KG';
    note='WHAT IF YOU SQUATTED';
  }else if(t<under){
    const p=smooth((t-bar)/(under-bar));
    pose({stance:-.30,held:false});
    pointCamera(lerp(2.96,2.55,p),lerp(26,42,p),2.41,v(.18,2.13,.83));
    label='1,000 KG';
  }else if(t<phoneTime){
    const entry=smooth((t-under)/1.32);
    const effort=smooth((t-push)/.22)*(1-smooth((t-push-.38)/.82));
    const gasp=smooth((t-rattle)/.24)*(1-smooth((t-rattle-.32)/.42));
    pose({stance:lerp(-.33,.0,entry),held:entry>.40,depth:.08*effort,shake:gasp*Math.sin((t-rattle)*62)});
    const squeeze=smooth((t-push)/1.10);
    pointCamera(lerp(5.22,4.68,squeeze),lerp(-27,-49,smooth((t-under)/(phoneTime-under))),2.95,v(.08,1.61,.07));
    label='1,000 KG';
    if(t>=zero){
      count='0';
      countColor=red;
      note=t<unracks?'REPS':'UNRACKS';
    }
  }else if(t<actual){
    const p=smooth((t-phoneTime)/(actual-phoneTime));
    pose({stance:-.18,held:false,load:'none',phonePose:true});
    pointCamera(lerp(3.65,3.23,p),lerp(-49,-61,p),2.88,v(-.58,1.51,.34));
    showPhone=true;
  }else{
    const fastEnd=Math.max(actual+.8,sixth);
    const cycle=3+clamp((t-actual)/(fastEnd-actual))*2;
    const fastDepth=.5-.5*Math.cos((cycle%1)*Math.PI*2);
    const repAge=t-fastEnd, repLength=Math.max(.75,lock-fastEnd);
    const down=smooth(repAge/(repLength*.43));
    const up=smooth((repAge-repLength*.43)/(repLength*.57));
    const depth=t<fastEnd?fastDepth:down*(1-up);
    const rackIn=smooth((t-29.62)/1.19);
    const leave=smooth((t-31.04)/.83);
    const standingDepth=t<lock?depth:.074*rackIn*(1-leave);
    const stance=-.45+.474*rackIn-.47*leave;
    pose({depth:standingDepth,stance,load:'regular',held:t<31.04,regularRacked:t>=30.81,walk:.12*Math.sin(leave*Math.PI)});
    const closer=smooth((t-fastEnd)/(timing.duration-fastEnd));
    pointCamera(lerp(4.60,3.98,closer),lerp(-36,-57,closer),3.07,v(-.36,1.64,0));
    label='100 KG';
    count=String(t>=lock?6:Math.min(5,Math.floor(cycle)));
    countColor=t>=lock?blue:white;
    note=t>=lock?'REP PR':'REPS';
  }
  renderer.render(scene,camera);
  ctx.drawImage(backdrop,0,0);
  compositeMannequin(ctx,renderer.domElement);
  ctx.save();
  ctx.scale(ratio,ratio);
  if(label)type(label,270,147,64,t<actual?blue:white);
  if(count){
    const change=t>=unracks&&t<unracks+.25?Math.sin(Math.PI/2*smooth((t-unracks)/.25)):1;
    ctx.save();ctx.translate(270,231);ctx.scale(1,Math.max(.08,change));type(count,0,0,54,countColor);ctx.restore();
    type(note,270,277,22,muted);
  }else if(note)type(note,270,91,23,white);
  if(showPhone)phoneOverlay(t);
  if(t>=cta)type('Try MuscleMaxx',270,766,42,blue);
  captions(t,t>=cta?846:t>=bar&&t<under?917:781);
  ctx.restore();
}
await Promise.all([document.fonts.load('700 32px Montserrat'),document.fonts.load('800 64px Montserrat')]);
window.getFullFrame=t=>{render(t);return canvas.toDataURL('image/jpeg',.94).split(',')[1];};
window.episodeMarks=marks;
window.checkpoints=[.1,marks.bar-.25,marks.bar+.25,marks.under+.35,marks.push+.2,marks.rattle+.28,marks.zero+.2,marks.unracks+.35,marks.phone+.65,marks.actual+.2,marks.actual+1.03,marks.sixth+.65,marks.lock-.34,marks.lock+.32,30.76,31.4,marks.cta+.35,timing.duration-.12];
render(0);
if(!new URLSearchParams(location.search).has('capture')){
  const start=performance.now();
  renderer.setAnimationLoop(now=>render(((now-start)/1000)%timing.duration));
}
