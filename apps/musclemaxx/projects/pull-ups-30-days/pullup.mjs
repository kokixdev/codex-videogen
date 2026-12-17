import * as THREE from 'three';
const up = new THREE.Vector3(0, 1, 0);
const v = (x,y,z) => new THREE.Vector3(x,y,z);
function span(object, a, b) {
  object.position.copy(a).lerp(b,.5);
  object.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize());
}
function pin(hinge, point, side, offset) {
  const normal = v(0,0,side);
  hinge.ring.position.copy(point).addScaledVector(normal,offset);
  hinge.center.position.copy(hinge.ring.position).addScaledVector(normal,-.005);
  hinge.ring.quaternion.setFromUnitVectors(v(0,0,1),normal);
  hinge.center.quaternion.setFromUnitVectors(up,normal);
}
export function pullUp(actor, amount, release = 0) {
  const {torso,hips,neck,head,limbs,lats} = actor.parts;
  const shoulderY = 2.13 + amount * .96;
  const center = v(0,shoulderY,0);
  torso.position.copy(center).add(v(0,-.12,0));
  torso.rotation.set(0,0,Math.PI/2);
  hips.position.set(0,shoulderY-.95,0);
  neck.position.set(0,shoulderY+.34,0);
  head.position.set(0,shoulderY+.60,0);
  head.rotation.set(0,0,Math.PI/2);
  for (const muscle of lats) {
    muscle.position.set(-.10,shoulderY-.37,muscle.userData.side*.27);
    muscle.rotation.set(0,0,muscle.userData.side * .09);
  }
  for (const limb of limbs) {
    const s=limb.sign;
    const shoulder=v(0,shoulderY,s*.32);
    const hand=v(.42,3.48-release*.30,s*.59);
    const mid=shoulder.clone().lerp(hand,.5);
    const delta=hand.clone().sub(shoulder);
    const bend=Math.sqrt(Math.max(0,.73**2-(delta.length()/2)**2));
    const perpendicular=v(0,-delta.z,delta.y).normalize().multiplyScalar(s*bend);
    const elbow=mid.add(perpendicular);
    limb.socket.position.copy(shoulder);
    span(limb.upper,shoulder,elbow);
    span(limb.lower,elbow,hand);
    limb.hand.position.copy(hand);
    limb.hand.rotation.set(0,0,Math.PI/2);
    pin(limb.shoulderPin,shoulder,s,.117);
    pin(limb.elbowPin,elbow,s,.112);
    const hip=v(0,shoulderY-.96,s*.17);
    const knee=v(.06,shoulderY-1.65,s*.17);
    const foot=v(.10,shoulderY-2.32,s*.17);
    span(limb.thigh,hip,knee);
    span(limb.shin,knee,foot);
    limb.foot.position.copy(foot);
    limb.foot.rotation.set(0,0,Math.PI/2);
    pin(limb.hipPin,hip,s,.127);
    pin(limb.kneePin,knee,s,.134);
  }
}
