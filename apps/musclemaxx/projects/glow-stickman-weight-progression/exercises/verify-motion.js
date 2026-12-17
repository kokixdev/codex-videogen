import assert from 'node:assert/strict';
import {FPS,TOTAL_FRAMES,MONTH_FRAMES,REPS,EXERCISES,CUES,timeline,exercisePose,frontDoubleBiceps,frameCount,CURL_FINISH} from './motion.js';
import {Vector3} from 'three';

const vector = coords => new Vector3(...coords);
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-8,`${a} differs from ${b}`);
const distance = (a,b) => vector(a).distanceTo(vector(b));
function elbowAngle(pose,side) {
  const elbow=vector(pose[side+'Elbow']);
  return vector(pose[side+'Shoulder']).sub(elbow)
    .angleTo(vector(pose[side+'Hand']).sub(elbow))*180/Math.PI;
}

for (const [id,config] of Object.entries(EXERCISES)) {
  const rest=exercisePose(id,0);
  const peak=exercisePose(id,1);
  for (const side of ['left','right']) {
    if (id === 'lat-pulldown') {
      assert.ok(elbowAngle(rest.pose,side)>165);
      assert.ok(peak.pose[side+'Elbow'][1]<peak.pose[side+'Shoulder'][1]);
      assert.ok(rest.pose[side+'Hand'][1]>rest.pose.head[1]+.25);
      assert.ok(Math.abs(peak.anchor[1]-peak.pose.shoulders[1])<.04);
      assert.ok(peak.anchor[2]-peak.pose.head[2]>.38);
    } else if (id === 'dumbbell-curl') {
      assert.ok(elbowAngle(rest.pose,side)>155);
      assert.ok(elbowAngle(peak.pose,side)<35);
      assert.ok(peak.pose[side+'Hand'][1]-rest.pose[side+'Hand'][1]>.57);
    } else {
      assert.ok(elbowAngle(rest.pose,side)>85 && elbowAngle(rest.pose,side)<100);
      assert.ok(elbowAngle(peak.pose,side)>165);
      assert.ok(rest.pose[side+'Hand'][1]-peak.pose[side+'Hand'][1]>.32);
    }
  }
  let checkedKeyStates=0;
  for (let month=0;month<7;month++) {
    for (const offset of [0,...REPS]) {
      const state=timeline(month*MONTH_FRAMES+offset);
      assert.equal(state.month,month);
      assert.ok(config.start+state.month*config.step>=config.start);
      checkedKeyStates++;
    }
    for (const [offset,expected] of [[12,0],[31,1],[36,1],[54,0]]) {
      near(timeline(month*MONTH_FRAMES+offset).progress,expected);
    }
  }
  let previous=null;
  for (let frame=0;frame<TOTAL_FRAMES;frame++) {
    const state=timeline(frame);
    const current=exercisePose(id,state.progress);
    for (const name of ['hips','shoulders','head','leftAnkle','rightAnkle']) {
      assert.deepEqual(current.pose[name],rest.pose[name]);
    }
    for (const side of ['left','right']) {
      const {pose}=current;
      const shoulder=side+'Shoulder', elbow=side+'Elbow', hand=side+'Hand';
      for (const name of [shoulder,elbow,hand]) assert.ok(pose[name].every(Number.isFinite));
      near(distance(pose[shoulder],pose[elbow]),distance(rest.pose[shoulder],rest.pose[elbow]));
      near(distance(pose[elbow],pose[hand]),distance(rest.pose[elbow],rest.pose[hand]));
      if (id!=='lat-pulldown') assert.deepEqual(pose[elbow],rest.pose[elbow]);
      if (previous) assert.ok(distance(pose[hand],previous.pose[hand])<.105,'Discontinuous hand movement');
      if (current.anchor) {
        near(pose[hand][1],current.anchor[1]);
        near(pose[hand][2],current.anchor[2]);
      }
    }
    if (current.pulley) {
      near(distance(current.pulley,current.anchor)-distance(rest.pulley,rest.anchor),current.stack);
      assert.ok(current.stack>=0 && current.stack<.65);
    }
    previous=current;
  }
  console.log(`${id}: ${TOTAL_FRAMES} motion frames, ${checkedKeyStates} month/rep key poses, all assertions passed.`);
}
for (const cue of CUES) {
  near(timeline(cue.approachFrame).progress,0);
  near(timeline(cue.contactFrame).progress,0);
  assert.equal(timeline(cue.contactFrame).month,cue.month-1);
}
assert.equal(FPS,30);
console.log('Six weight changes per exercise occur at rest.');

const finalFrame=frameCount('dumbbell-curl')-1;
let previousFlex=null;
for (let frame=CURL_FINISH;frame<=finalFrame;frame++) {
  const t=Math.max(0,Math.min(1,(frame-CURL_FINISH)/25));
  const pose=frontDoubleBiceps(t*t*(3-2*t));
  for (const side of ['left','right']) {
    const shoulder=pose[side+'Shoulder'], elbow=pose[side+'Elbow'], hand=pose[side+'Hand'];
    near(distance(shoulder,elbow),.377);
    near(distance(elbow,hand),.320);
    if(previousFlex) assert.ok(distance(hand,previousFlex[side+'Hand'])<.09);
    if(frame>=CURL_FINISH+25) {
      assert.ok(hand[1]>elbow[1]+.25 && elbow[1]>=shoulder[1]);
      assert.ok(elbowAngle(pose,side)>65 && elbowAngle(pose,side)<100);
    }
  }
  previousFlex=pose;
}
console.log('Front double-biceps transition and hold verified for '+(finalFrame-CURL_FINISH+1)+' frames.');
