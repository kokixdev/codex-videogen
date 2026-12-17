import * as THREE from 'three';

export const duration = 5;
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-2.18, 2.18, 3.876, -3.876, 0.1, 45);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(540, 960);
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.23;
document.querySelector('main').append(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xeaf5ff, 0x737581, 2.0));
for (const [color, intensity, point] of [
  [0xffeee2, 2.8, [1, 5, 4]],
  [0xcbddff, 2.2, [-2, 4, -4]],
]) {
  const light = new THREE.DirectionalLight(color, intensity);
  light.position.set(...point);
  scene.add(light);
}

const material = (color, roughness = 0.5) => new THREE.MeshStandardMaterial({ color, roughness });
const ivory = material(0xe5e9ed);
const paleJoint = material(0xa6b1bb);
const coral = material(0xe4654e);
const coralJoint = material(0xb24c38);
const sphere = new THREE.SphereGeometry(1, 36, 24);
const axis = new THREE.Vector3(0, 1, 0);
const vector = (x, y, z) => new THREE.Vector3(x, y, z);

function mesh(geometry, surface) {
  const object = new THREE.Mesh(geometry, surface);
  scene.add(object);
  return object;
}

function oval(surface, x, y, z) {
  const object = mesh(sphere, surface);
  object.scale.set(x, y, z);
  return object;
}

function limb(surface, radius, length) {
  return mesh(new THREE.CapsuleGeometry(radius, length - radius * 2, 10, 24), surface);
}

function align(object, start, end) {
  object.position.copy(start).lerp(end, 0.5);
  object.quaternion.setFromUnitVectors(axis, end.clone().sub(start).normalize());
}

const chest = oval(ivory, 0.43, 0.27, 0.40);
const pelvis = oval(ivory, 0.29, 0.20, 0.29);
const head = oval(ivory, 0.355, 0.25, 0.255);
const neck = limb(ivory, 0.127, 0.41);
const torso = limb(ivory, 0.226, 1.12);

const sides = [-1, 1].map(sign => ({
  sign,
  hand: oval(coral, 0.176, 0.104, 0.12),
  upper: limb(coral, 0.116, 0.86),
  lower: limb(coral, 0.096, 0.83),
  pins: [0.077, 0.072].map(radius => {
    const pin = mesh(new THREE.CylinderGeometry(radius, radius, 0.035, 28), coralJoint);
    pin.rotation.x = Math.PI / 2;
    return pin;
  }),
  leg: limb(ivory, 0.145, 1.60),
  knee: oval(paleJoint, 0.052, 0.052, 0.028),
  foot: oval(ivory, 0.108, 0.16, 0.105),
}));

const shadowCanvas = document.createElement('canvas');
shadowCanvas.width = shadowCanvas.height = 128;
const context = shadowCanvas.getContext('2d');
const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
gradient.addColorStop(0, 'rgba(0,0,0,0.85)');
gradient.addColorStop(0.47, 'rgba(0,0,0,0.33)');
gradient.addColorStop(1, 'rgba(0,0,0,0)');
context.fillStyle = gradient;
context.fillRect(0, 0, 128, 128);
const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
function shadow(x, z, width, depth, opacity) {
  const object = mesh(new THREE.PlaneGeometry(width, depth),
    new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false, opacity }));
  object.rotation.x = -Math.PI / 2;
  object.position.set(x, 0.004, z);
  return object;
}
const bodyShadow = shadow(-0.15, 0, 4.8, 1.55, 0.56);
for (const {sign} of sides) {
  shadow(0.97, sign * 0.42, 0.70, 0.50, 0.92);
  shadow(-1.72, sign * 0.17, 0.48, 0.42, 0.74);
}

function elbowFor(shoulder, wrist) {
  const upper = 0.68;
  const forearm = 0.66;
  const delta = wrist.clone().sub(shoulder);
  const distance = delta.length();
  const unit = delta.divideScalar(distance);
  const along = (upper ** 2 - forearm ** 2 + distance ** 2) / (2 * distance);
  const bend = vector(-1, 0, Math.sign(shoulder.z) * 0.4);
  bend.addScaledVector(unit, -bend.dot(unit)).normalize();
  return shoulder.clone().addScaledVector(unit, along)
    .addScaledVector(bend, Math.sqrt(Math.max(0, upper ** 2 - along ** 2)));
}

window.renderAt = seconds => {
  const time = THREE.MathUtils.clamp(seconds, 0, duration);
  const height = (1 + Math.cos(2 * Math.PI * time / (duration / 3))) / 2;
  const angle = THREE.MathUtils.lerp(0.075, 0.454, height);
  const ankle = vector(-1.72, 0.24, 0);
  const forward = vector(Math.cos(angle), Math.sin(angle), 0);
  const up = vector(-Math.sin(angle), Math.cos(angle), 0);
  const point = (distance, offset = 0, z = 0) => ankle.clone()
    .addScaledVector(forward, distance).addScaledVector(up, offset)
    .add(vector(0, 0, z));

  chest.position.copy(point(2.64, 0.046));
  pelvis.position.copy(point(1.44, 0.035));
  head.position.copy(point(3.26, 0.085));
  chest.rotation.z = pelvis.rotation.z = angle;
  head.rotation.z = angle * 0.68;
  align(torso, pelvis.position, chest.position);
  align(neck, point(2.83, 0.06), point(3.13, 0.085));

  for (const { sign, upper, lower, pins, hand, leg, knee, foot } of sides) {
    const shoulder = point(2.65, 0.015, sign * 0.34);
    const wrist = vector(0.91, 0.126, sign * 0.42);
    const elbow = elbowFor(shoulder, wrist);
    align(upper, shoulder, elbow);
    align(lower, elbow, wrist);
    pins[0].position.copy(shoulder).add(vector(0, 0, sign * 0.112));
    pins[1].position.copy(elbow).add(vector(0, 0, sign * 0.102));
    hand.position.copy(wrist).add(vector(0.06, -0.022, 0));
    align(leg, point(0.03, 0, sign * 0.17), point(1.46, 0.02, sign * 0.206));
    knee.position.copy(point(0.75, 0, sign * 0.31));
    foot.position.set(-1.72, 0.15, sign * 0.17);
    foot.rotation.z = -0.15;
  }

  bodyShadow.material.opacity = 0.54 + (1 - height) * 0.24;
  const azimuth = THREE.MathUtils.lerp(0.64, 0.24, time / duration);
  camera.position.set(Math.sin(azimuth) * 8, 3.3, Math.cos(azimuth) * 8);
  camera.lookAt(0, 0.74, 0);
  camera.zoom = 1.04 + 0.075 * Math.sin(Math.PI * time / duration);
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
};

window.renderAt(0);
if (!new URLSearchParams(location.search).has('capture')) {
  const start = performance.now();
  renderer.setAnimationLoop(now => window.renderAt(((now - start) / 1000) % duration));
}
