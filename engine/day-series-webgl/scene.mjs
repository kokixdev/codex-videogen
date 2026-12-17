import * as T from "three";
import { ease, effectIsClear, sampleFrame, stanceAt } from "./timeline.mjs";

const width = innerWidth, height = innerHeight;
const stage = document.querySelector("#stage");
const overlay = document.querySelector("#overlay");
const blackout = document.querySelector("#black");
const graphics = document.querySelector("#graphic");
graphics.width = width;
graphics.height = height;
const ink = graphics.getContext("2d");
const index = document.querySelector("#index"), title = document.querySelector("#title"), note = document.querySelector("#note");
const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(1);
renderer.setSize(width, height);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.31;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
stage.appendChild(renderer.domElement);
const scene = new T.Scene();
scene.background = new T.Color(0x090f18);
scene.fog = new T.Fog(0x090f18, 8, 19);
const camera = new T.PerspectiveCamera(39, width / height, 0.05, 30);

const vec = (x, y, z) => new T.Vector3(x, y, z);
const mat = (color, extra = {}) => new T.MeshStandardMaterial({ color, roughness: 0.68, ...extra });
const base = mat(0x1a2c3a, { roughness: 0.87 });
const floor = mat(0x263744);
const brushed = mat(0x556871, { metalness: 0.4 });
const trim = mat(0x101c24, { metalness: 0.34 });
const rubber = mat(0x14202a);
const copper = mat(0xc47f46, { roughness: 0.41, metalness: 0.28 });
const teal = mat(0x429ca1, { roughness: 0.46, metalness: 0.22 });
const lit = mat(0x96d9df, { emissive: 0x49d9ef, emissiveIntensity: 1.0 });
const amber = mat(0xffa15d, { emissive: 0xffa062, emissiveIntensity: 0.92 });
const pale = mat(0xe3dfc5, { roughness: 0.57, metalness: 0.13 });

function coat() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const image = ctx.createImageData(128, 128);
  let seed = 36217;
  for (let i = 0; i < image.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const v = 198 + (seed >>> 27);
    image.data.set([v, v, v, 255], i);
  }
  ctx.putImageData(image, 0, 0);
  const texture = new T.CanvasTexture(c);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}
pale.roughnessMap = coat();

function mesh(geometry, material, x, y, z, parent = scene) {
  const m = new T.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function box(w, h, d, material, x, y, z, parent = scene) {
  return mesh(new T.BoxGeometry(w, h, d), material, x, y, z, parent);
}
const sphere = new T.SphereGeometry(1, 32, 20);
function shape(rx, ry, rz, material, x, y, z, parent = scene) {
  const m = mesh(sphere, material, x, y, z, parent);
  m.scale.set(rx, ry, rz);
  return m;
}
function capsule(radius, length, material) {
  return mesh(new T.CapsuleGeometry(radius, Math.max(0, length - 2 * radius), 7, 14), material, 0, 0, 0);
}
const yAxis = vec(0, 1, 0);
function span(m, a, b, baseLength) {
  m.position.copy(a).lerp(b, 0.5);
  const axis = b.clone().sub(a);
  m.scale.y = axis.length() / baseLength;
  m.quaternion.setFromUnitVectors(yAxis, axis.normalize());
}

// Near-side mullions and panel parallax keep a dolly visibly different from a zoom.
box(22, 0.12, 15, floor, 0, -0.06, -2);
box(16, 8, 0.2, base, 0, 3.42, -3.0);
for (let i = -6; i <= 6; i++) {
  const x = i * 0.51;
  box(0.43, 3.6, 0.14, i % 3 === 0 ? base : trim, x, 1.86, -2.82);
  box(0.038, 3.6, 0.23, brushed, x + 0.232, 1.86, -2.82);
}
box(16, 0.19, 0.18, brushed, 0, 0.17, -2.71);
box(12, 0.055, 0.11, copper, 0, 2.89, -2.63);
for (let i = -8; i <= 8; i++) box(0.018, 0.004, 12, trim, i * 0.67, 0.002, -2);
for (let i = -6; i <= 4; i++) box(14, 0.004, 0.018, trim, 0, 0.003, i * 0.67);
for (const x of [-2.32, -1.99, 1.99, 2.32]) {
  box(0.05, 3.59, 0.15, lit, x, 1.89, -2.63);
  box(0.053, 0.007, 2.22, lit, x, 0.006, -1.5);
}
for (const x of [-3.05, 3.05]) {
  box(0.18, 3.3, 0.83, base, x, 1.65, -0.99);
  box(0.04, 2.3, 0.05, amber, x * 0.967, 1.74, -0.53);
}

scene.add(new T.HemisphereLight(0xa1d0f0, 0x523024, 1.55));
const key = new T.DirectionalLight(0xffe2c0, 3.8);
key.position.set(-2.4, 5.4, 3.7);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.1, far: 14 });
key.shadow.normalBias = 0.025;
scene.add(key);
const rim = new T.DirectionalLight(0x62caff, 2.5);
rim.position.set(2.7, 4, -2);
scene.add(rim);
const switchGlow = new T.PointLight(0x56e3e9, 0.1, 2.4, 2);
switchGlow.position.set(0.67, 1.55, 0.41);
scene.add(switchGlow);

// Grounded pedestal and a physical plunger instead of an unattached graphic.
box(0.47, 0.14, 0.53, trim, 1.1, 0.075, 0.25);
box(0.17, 1.32, 0.22, brushed, 1.16, 0.74, 0.25);
box(0.43, 0.48, 0.52, trim, 1.13, 1.39, 0.25);
box(0.05, 0.42, 0.46, brushed, 0.91, 1.39, 0.25);
box(0.051, 0.055, 0.30, amber, 0.891, 1.24, 0.25);
const button = mesh(new T.CylinderGeometry(0.121, 0.126, 0.07, 40), lit, 0.858, 1.52, 0.25);
button.rotation.z = Math.PI / 2;
const buttonCenter = vec(0.81, 1.52, 0.25);

const shell = new T.Group();
scene.add(shell);
shape(0.252, 0.205, 0.155, teal, 0, 0.04, 0, shell);
shape(0.305, 0.363, 0.172, pale, 0, 0.43, 0, shell);
shape(0.241, 0.17, 0.058, trim, 0, 0.45, 0.155, shell);
box(0.18, 0.039, 0.027, lit, 0, 0.48, 0.212, shell);
for (let i = -2; i <= 2; i++) box(0.009, 0.042, 0.03, brushed, i * 0.029, 0.387, 0.195, shell);
shape(0.112, 0.115, 0.104, copper, 0, 0.755, 0, shell);
const head = new T.Group();
head.position.set(0, 0.96, 0);
shell.add(head);
shape(0.27, 0.225, 0.221, pale, 0, 0.025, 0, head);
shape(0.233, 0.137, 0.125, trim, 0, 0.025, 0.152, head);
shape(0.192, 0.108, 0.104, teal, 0, 0.04, 0.19, head);
const eyes = [
  shape(0.027, 0.033, 0.012, lit, -0.078, 0.048, 0.292, head),
  shape(0.027, 0.033, 0.012, lit, 0.078, 0.048, 0.292, head),
];
for (const side of [-1, 1]) {
  shape(0.064, 0.096, 0.096, copper, side * 0.252, 0.004, 0, head);
  shape(0.044, 0.069, 0.069, rubber, side * 0.284, 0.004, 0, head);
}
const limbs = [0, 1].map(() => ({
  shoulder: shape(0.103, 0.103, 0.103, copper, 0, 0, 0),
  arm: capsule(0.073, 0.43, pale),
  elbow: shape(0.069, 0.069, 0.069, rubber, 0, 0, 0),
  forearm: capsule(0.06, 0.36, teal),
  palm: shape(0.090, 0.058, 0.081, pale, 0, 0, 0),
  thigh: capsule(0.09, 0.5, pale),
  knee: shape(0.077, 0.077, 0.077, copper, 0, 0, 0),
  shin: capsule(0.075, 0.51, teal),
  foot: shape(0.163, 0.075, 0.101, rubber, 0, 0, 0),
  toe: shape(0.10, 0.064, 0.096, pale, 0, 0, 0),
}));

// Analytic two-bone solve in the bend plane: anchor the foot/palm, not the root-relative pose.
function joint(a, b, upper, lower, bend) {
  const line = b.clone().sub(a);
  const length = Math.min(upper + lower - 0.00001, Math.max(Math.abs(upper - lower) + 0.00001, line.length()));
  const axis = line.normalize();
  const along = (upper ** 2 - lower ** 2 + length ** 2) / (2 * length);
  const side = bend.clone().addScaledVector(axis, -bend.dot(axis)).normalize();
  return a.clone().addScaledVector(axis, along).addScaledVector(side, Math.sqrt(Math.max(0, upper ** 2 - along ** 2)));
}

function cameraFor(state) {
  const t = ease(state.progress);
  const mix = T.MathUtils.lerp;
  if (state.shot.id === "entry") {
    camera.position.set(mix(-0.31, 0.22, t), mix(1.83, 1.68, t), mix(5.45, 4.55, t));
    camera.lookAt(mix(-0.42, -0.24, t), 1.21, 0);
  } else if (state.shot.id === "contact") {
    camera.position.set(mix(1.22, 0.92, t) + state.kick, 1.83 + state.kick * 0.48, mix(3.46, 3.24, t));
    camera.lookAt(0.37, 1.56, 0.14);
  } else {
    camera.position.set(mix(0.76, 0.02, t), mix(1.53, 1.68, t), mix(4.67, 5.19, t));
    camera.lookAt(0.22, 1.23, 0);
  }
}

function accent(frame) {
  ink.clearRect(0, 0, width, height);
  const hit = frame - 124;
  if (hit < 0 || hit > 16) return;
  const p = buttonCenter.clone().project(camera);
  const u = (p.x + 1) / 2, v = (1 - p.y) / 2;
  const radius = width * (0.036 + 0.096 * ease(hit / 16));
  const margin = radius + width * 0.015;
  if (p.z < -1 || p.z > 1 || !effectIsClear(u, v, margin / width, margin / height)) return;
  ink.save();
  ink.globalAlpha = 0.84 * (1 - hit / 17) ** 1.3;
  ink.strokeStyle = "#c3fbfd";
  ink.lineWidth = Math.max(1, width * 0.0027);
  ink.setLineDash([width * 0.014, width * 0.016]);
  ink.beginPath();
  ink.arc(u * width, v * height, radius, 0, 2 * Math.PI);
  ink.stroke();
  ink.restore();
}

globalThis.renderFrame = frame => {
  const state = sampleFrame(frame);
  blackout.hidden = !state.black;
  overlay.hidden = state.black;
  if (state.black) { ink.clearRect(0, 0, width, height); return true; }
  index.textContent = state.shot.index;
  title.textContent = state.shot.title;
  note.textContent = state.shot.note;
  const stance = stanceAt(frame);
  const anticipation = ease((frame - 91) / 24);
  const reach = ease((frame - 101) / 23) * (1 - ease((frame - 131) / 21));
  const react = ease((frame - 153) / 20) * (1 - ease((frame - 202) / 29));
  const breath = 0.012 * Math.sin(frame * 0.105);
  shell.position.set(stance.hipX, 1.00 + breath - 0.03 * reach, 0);
  shell.rotation.y = 0.45 + 0.46 * reach - 0.64 * react;
  shell.rotation.z = -0.085 * reach + 0.055 * react;
  head.rotation.y = 0.16 * anticipation - 0.11 * reach;
  head.rotation.z = 0.038 * Math.sin((frame - 8) * 0.09) - 0.12 * react;
  const closed = Math.max(Math.exp(-(((frame - 56) / 1.7) ** 2)), Math.exp(-(((frame - 167) / 1.9) ** 2)));
  for (const eye of eyes) eye.scale.y = 0.033 * (1 - 0.88 * closed);
  shell.updateMatrixWorld(true);
  const cost = ease((frame - 123) / 3) * (1 - ease((frame - 128) / 6));
  button.position.x = 0.858 + cost * 0.038;
  for (let i = 0; i < limbs.length; i++) {
    const side = i === 0 ? 1 : -1;
    const parts = limbs[i], step = stance.feet[i];
    const hip = vec(shell.position.x, shell.position.y - 0.012, step.z);
    const ankle = vec(step.x, step.y + 0.081 + Math.abs(Math.sin(step.roll)) * 0.07, step.z);
    const knee = joint(hip, ankle, 0.5, 0.51, vec(0.8, 0, 0.59));
    span(parts.thigh, hip, knee, 0.5);
    span(parts.shin, knee, ankle, 0.51);
    parts.knee.position.copy(knee);
    parts.foot.position.copy(ankle).add(vec(0.055, -0.005, 0.013));
    parts.toe.position.copy(ankle).add(vec(0.146, 0.018 * Math.sin(step.roll) - 0.013, 0.019));
    parts.foot.rotation.z = parts.toe.rotation.z = step.roll;

    const shoulder = shell.localToWorld(vec(side * 0.293, 0.615, 0));
    const hand = shoulder.clone().add(vec(0.075 + 0.06 * Math.sin(frame * 0.085 + i * Math.PI), -0.59, 0.16));
    if (i === 0) hand.lerp(vec(button.position.x - 0.105, 1.52, 0.25), reach);
    else hand.add(vec(-react * 0.13, react * 0.24, react * 0.17));
    const elbow = joint(shoulder, hand, 0.43, 0.36, vec(-0.4, -0.5, 1));
    parts.palm.position.copy(hand);
    parts.elbow.position.copy(elbow);
    parts.shoulder.position.copy(shoulder);
    span(parts.arm, shoulder, elbow, 0.43);
    span(parts.forearm, elbow, hand, 0.36);
  }
  switchGlow.intensity = 0.1 + 13 * ease((frame - 124) / 9) * (1 - 0.58 * ease((frame - 147) / 40));
  cameraFor(state);
  renderer.render(scene, camera);
  accent(frame);
  return true;
};

globalThis.rendererProof = { webgl2: renderer.getContext() instanceof WebGL2RenderingContext };
globalThis.renderFrame(0);
