import * as THREE from 'three';

const up = new THREE.Vector3(0, 1, 0);
const forward = new THREE.Vector3(0, 0, 1);
const upperLength = .665;
const forearmLength = .641;

function placeSegment(mesh, start, end) {
  mesh.position.copy(start).lerp(end, .5);
  mesh.quaternion.setFromUnitVectors(up, end.clone().sub(start).normalize());
}

function placePin(pin, center, normal, offset) {
  pin.ring.position.copy(center).addScaledVector(normal, offset);
  pin.center.position.copy(pin.ring.position).addScaledVector(normal, -.005);
  pin.ring.quaternion.setFromUnitVectors(forward, normal);
  pin.center.quaternion.setFromUnitVectors(up, normal);
}

// Keep contact targets within reach before solving the two fixed-length segments.
export function posePressArm(arm, shoulder, wrist, bendDirection) {
  const outside = forward.clone().multiplyScalar(arm.sign);
  const axis = wrist.clone().sub(shoulder);
  const reach = axis.length();
  if (reach <= Math.abs(upperLength - forearmLength) || reach >= upperLength + forearmLength) {
    throw new RangeError('Press wrist target is outside the rig’s reach: ' + reach.toFixed(3));
  }
  axis.divideScalar(reach);
  const bend = bendDirection.clone().addScaledVector(axis, -bendDirection.dot(axis)).normalize();
  const along = (upperLength ** 2 - forearmLength ** 2 + reach ** 2) / (2 * reach);
  const elbow = shoulder.clone().addScaledVector(axis, along)
    .addScaledVector(bend, Math.sqrt(upperLength ** 2 - along ** 2));
  const hingeAxis = bend.clone().cross(axis).normalize().multiplyScalar(arm.sign);

  arm.socket.position.copy(shoulder).addScaledVector(outside, -.026);
  placeSegment(arm.upper, shoulder, elbow);
  placeSegment(arm.lower, elbow, wrist);
  arm.hand.position.copy(wrist);
  placePin(arm.shoulderPin, shoulder, outside, .117);
  placePin(arm.elbowPin, elbow, hingeAxis, .105);
}

