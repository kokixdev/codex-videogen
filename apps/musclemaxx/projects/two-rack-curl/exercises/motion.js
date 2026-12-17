import * as THREE from 'three';

export const FPS = 30;
export const TOTAL_FRAMES = 414;
export const CURL_FINISH = 399;
export const frameCount = id => id === 'dumbbell-curl' ? 465 : TOTAL_FRAMES;
export const MONTH_FRAMES = 57;
export const REPS = [12, 23, 31, 36, 43, 54];
export const EXERCISES = {
  'lat-pulldown': { title:'LAT PULLDOWN', start:30, step:5, form:'BAR TO UPPER CHEST · THIGHS UNDER PAD' },
  'dumbbell-curl': { title:'DUMBBELL CURL', start:8, step:2, form:'PALMS UP · ELBOWS AT SIDES' },
  'triceps-pushdown': { title:'TRICEPS CABLE PUSHDOWN', start:15, step:5, form:'ELBOWS TUCKED · EXTEND DOWN' }
};
const clamp = THREE.MathUtils.clamp;
const smooth = (a,b,x) => THREE.MathUtils.smoothstep(x,a,b);
const v = (x,y,z) => new THREE.Vector3(x,y,z);
const radians = d => THREE.MathUtils.degToRad(d);
const sides = [['left',1],['right',-1]];
export const PULLEY = [0,2.16,.27];
export const PUSH_PULLEY = [0,2.16,.59];

export const CUES = Array.from({length:6},(_,i) => ({
  month:i+2, approachFrame:(i+1)*MONTH_FRAMES-3, contactFrame:(i+1)*MONTH_FRAMES
}));

export function timeline(frame) {
  const month = Math.min(6,Math.floor(Math.max(0,frame)/MONTH_FRAMES));
  const local = frame-month*MONTH_FRAMES;
  const progress = smooth(REPS[0],REPS[2],local)-smooth(REPS[3],REPS[5],local);
  return {month,local,progress,finish:frame>=399};
}

// Fixed-length two-bone IK. The pole keeps the pulldown elbows out and below the bar.
function elbowFor(shoulder, hand, pole, upper, forearm) {
  const delta = hand.clone().sub(shoulder);
  const distance = delta.length();
  if (distance > upper+forearm || distance < Math.abs(upper-forearm)) {
    throw new Error('Bar is outside the reachable arm range');
  }
  const axis = delta.normalize();
  const bend = pole.clone().addScaledVector(axis,-pole.dot(axis)).normalize();
  const along = (upper*upper-forearm*forearm+distance*distance)/(2*distance);
  return shoulder.clone().addScaledVector(axis,along)
    .addScaledVector(bend,Math.sqrt(Math.max(0,upper*upper-along*along)));
}

function lowerBody(seated, leaning) {
  const pose = seated
    ? {hips:[0,.59,-.14],shoulders:[0,1.16,-.24],head:[0,1.43,-.25]}
    : {hips:[0,.88,-.025],shoulders:[0,1.43,leaning?.11:0],head:[0,1.70,leaning?.14:0]};
  for (const [side,sign] of sides) {
    pose[side+'Hip'] = [sign*.112,pose.hips[1],pose.hips[2]];
    pose[side+'Knee'] = seated ? [sign*.145,.47,.43] : [sign*.147,.48,.045];
    pose[side+'Ankle'] = seated ? [sign*.16,.09,.48] : [sign*.163,.09,-.035];
  }
  return pose;
}

export function exercisePose(id, amount) {
  const p = clamp(amount,0,1);
  const seated = id === 'lat-pulldown';
  const push = id === 'triceps-pushdown';
  const pose = lowerBody(seated,push);
  let anchor;
  for (const [side,sign] of sides) {
    let shoulder, elbow, hand;
    if (seated) {
      shoulder = v(sign*.165,1.165,-.24);
      hand = v(sign*.41,1.793-.61*p,.175);
      elbow = elbowFor(shoulder,hand,v(sign*.34,-.85,-.55),.410,.385);
    } else {
      shoulder = v(sign*.183,1.425,push?.105:0);
      elbow = v(sign*(push?.207:.253),1.055,push?.085:.008);
      // Zero degrees points down. The fixed pivot keeps the upper arm still.
      const angle = push ? radians(90-83*p) : radians(8+143*p);
      const length = push?.326:.320;
      hand = elbow.clone().add(v(0,-length*Math.cos(angle),length*Math.sin(angle)));
    }
    pose[side+'Shoulder'] = shoulder.toArray();
    pose[side+'Elbow'] = elbow.toArray();
    pose[side+'Hand'] = hand.toArray();
    if (seated || push) anchor = [0,hand.y,hand.z];
  }
  const pulley = seated ? PULLEY : push ? PUSH_PULLEY : null;
  let stack = 0;
  if (pulley) {
    const rest = seated ? v(0,1.793,.175) : v(0,1.055-.326*Math.cos(radians(90)),.085+.326*Math.sin(radians(90)));
    const overhead = v(...pulley);
    stack = Math.max(0,overhead.distanceTo(v(...anchor))-overhead.distanceTo(rest));
  }
  return {pose,anchor,pulley,stack};
}




export function frontDoubleBiceps(amount) {
  const p=clamp(amount,0,1);
  const pose=exercisePose('dumbbell-curl',0).pose;
  for (const [side,sign] of sides) {
    const shoulder=v(...pose[side+'Shoulder']);
    const upper=radians(10.7+85.3*p);
    const elbow=shoulder.clone().add(v(sign*.377*Math.sin(upper),-.377*Math.cos(upper),0));
    const turn=radians(172*(1-p)+17*p);
    const rotation=Math.PI*.5*p;
    const forearm=v(-sign*Math.sin(turn)*Math.sin(rotation),Math.cos(turn),Math.sin(turn)*Math.cos(rotation)).multiplyScalar(.320);
    pose[side+'Elbow']=elbow.toArray();
    pose[side+'Hand']=elbow.add(forearm).toArray();
  }
  return pose;
}

