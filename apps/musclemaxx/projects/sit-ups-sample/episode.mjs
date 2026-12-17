import * as THREE from 'three';
import '@fontsource/lilita-one/latin-400.css';
import { createMannequin } from './mannequin.mjs';
import { createStudio, createBackdrop, compositeMannequin } from './studio.mjs';
import { createSitUpDriver } from './situp.mjs';

const W = 540, H = 960;
const D = 8.0; // 8-second showcase (3 smooth reps + outro)
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d', { alpha: false });

const scene = new THREE.Scene();
const actor = createMannequin();
scene.add(actor.group);

const poseSitUp = createSitUpDriver(actor);

// Studio lighting & rendering
const renderer = createStudio(scene, W, H);
const camera = new THREE.OrthographicCamera(-2.4, 2.4, 4.266, -4.266, 0.1, 40);
const backdrop = createBackdrop(W, H);

// Sleek Gym Training Mat
const matGroup = new THREE.Group();
const matGeo = new THREE.BoxGeometry(3.3, 0.035, 1.35);
const matMat = new THREE.MeshStandardMaterial({
  color: 0x161b24,
  roughness: 0.75,
  metalness: 0.12,
});
const matMesh = new THREE.Mesh(matGeo, matMat);
matMesh.position.set(0.25, 0.0175, 0);
matGroup.add(matMesh);

// Mat coral accent borders
const borderMat = new THREE.MeshBasicMaterial({ color: 0xf47d56 });
const borderTop = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.038, 0.035), borderMat);
borderTop.position.set(0.25, 0.019, 0.675);
const borderBottom = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.038, 0.035), borderMat);
borderBottom.position.set(0.25, 0.019, -0.675);
matGroup.add(borderTop, borderBottom);

// Soft floor contact shadow
const shadowCanvas = document.createElement('canvas');
shadowCanvas.width = shadowCanvas.height = 128;
const sctx = shadowCanvas.getContext('2d');
const sgrad = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
sgrad.addColorStop(0, 'rgba(3, 5, 8, 0.88)');
sgrad.addColorStop(0.65, 'rgba(4, 6, 9, 0.35)');
sgrad.addColorStop(1, 'rgba(5, 7, 10, 0)');
sctx.fillStyle = sgrad;
sctx.fillRect(0, 0, 128, 128);

const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
const shadowMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(4.3, 2.2),
  new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false })
);
shadowMesh.rotation.x = -Math.PI / 2;
shadowMesh.position.set(0.25, 0.001, 0);
scene.add(shadowMesh);
scene.add(matGroup);

const smoothStep = x => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

// Continuous C1/C2 smooth rep curve (no abrupt spikes, no jitter)
function calcRepCurve(t) {
  // Rep 1: 0.4s -> 2.4s (2.0s duration)
  // Rep 2: 2.4s -> 4.5s (2.1s duration)
  // Rep 3: 4.5s -> 6.5s (2.0s duration)
  // Outro: 6.5s -> 8.0s (holds at crest, cards fade in)
  if (t < 0.4) return { p: 0.0, repCount: 0, cue: 'START POSITION' };

  if (t < 2.4) {
    const norm = (t - 0.4) / 2.0;
    let p = 0;
    if (norm < 0.42) p = smoothStep(norm / 0.42);
    else if (norm < 0.58) p = 1.0;
    else if (norm < 0.94) p = 1.0 - smoothStep((norm - 0.58) / 0.36);
    else p = 0.0;
    const repCount = norm >= 0.50 ? 1 : 0;
    const cue = norm < 0.45 ? 'CONCENTRIC CRUNCH' : norm < 0.60 ? 'PEAK CONTRACTION' : 'CONTROLLED DESCENT';
    return { p, repCount, cue };
  }

  if (t < 4.5) {
    const norm = (t - 2.4) / 2.1;
    let p = 0;
    if (norm < 0.42) p = smoothStep(norm / 0.42);
    else if (norm < 0.58) p = 1.0;
    else if (norm < 0.94) p = 1.0 - smoothStep((norm - 0.58) / 0.36);
    else p = 0.0;
    const repCount = norm >= 0.50 ? 2 : 1;
    const cue = norm < 0.45 ? 'ENGAGE CORE' : norm < 0.60 ? 'MAX TENSION' : 'SLOW ECCENTRIC';
    return { p, repCount, cue };
  }

  if (t < 6.5) {
    const norm = (t - 4.5) / 2.0;
    let p = 0;
    if (norm < 0.42) p = smoothStep(norm / 0.42);
    else if (norm < 0.58) p = 1.0;
    else if (norm < 0.94) p = 1.0 - smoothStep((norm - 0.58) / 0.36);
    else p = 0.0;
    const repCount = norm >= 0.50 ? 3 : 2;
    const cue = norm < 0.45 ? 'POWER THROUGH' : norm < 0.60 ? 'PEAK CONTRACTION' : 'FULL EXTENSION';
    return { p, repCount, cue };
  }

  // Hold smoothly into outro
  const outroNorm = Math.min(1, (t - 6.5) / 0.5);
  return { p: smoothStep(outroNorm) * 0.92, repCount: 3, cue: 'TRY MUSCLEMAXX' };
}

function at(t) {
  const { p, repCount, cue } = calcRepCurve(t);

  // Silky smooth single-direction slow cinematic camera drift (from -41° to -43.5° over 8 seconds)
  const angle = -41.0 - (t / D) * 2.5;
  const width = 3.75;
  const targetY = 0.68;

  return { time: t, p, repCount, cue, angle, width, targetY };
}

function drawActor(f) {
  const half = f.width / 2;
  camera.left = -half;
  camera.right = half;
  camera.top = (half * H) / W;
  camera.bottom = -camera.top;
  camera.updateProjectionMatrix();

  const rad = THREE.MathUtils.degToRad(f.angle);
  const camDist = 6.8;
  camera.position.set(Math.sin(rad) * camDist, 2.05, Math.cos(rad) * camDist);
  camera.lookAt(0.18, f.targetY, 0);

  poseSitUp(f.p);
  renderer.render(scene, camera);
}

function text(label, x, y, size, color = '#f5f5fa', align = 'center') {
  ctx.font = `${size}px "Lilita One", sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y);
}

function renderHUD(f, t) {
  if (t < 6.5) {
    // Header
    text('MUSCLEMAXX', 270, 75, 20, '#ff997b');
    text('SIT-UPS: CORE CONTROL', 270, 115, 34, '#f5f5fa');

    // Reps HUD Box (Top Left)
    ctx.save();
    ctx.fillStyle = 'rgba(12, 17, 24, 0.75)';
    ctx.strokeStyle = 'rgba(255, 153, 123, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(40, 150, 105, 80, 10);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    text('REP', 92, 172, 14, '#9eb0c6');
    text(String(f.repCount), 92, 206, 36, '#ff997b');

    // Core Tension Gauge (Top Right)
    ctx.save();
    ctx.fillStyle = 'rgba(12, 17, 24, 0.75)';
    ctx.strokeStyle = 'rgba(255, 153, 123, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(395, 150, 105, 80, 10);
    ctx.fill();
    ctx.stroke();

    const tensionPct = Math.round(f.p * 100);
    text('CORE', 447, 172, 14, '#9eb0c6');
    text(`${tensionPct}%`, 447, 206, 28, f.p > 0.8 ? '#ff4f38' : '#ff997b');
    ctx.restore();

    // Cue Banner
    ctx.save();
    ctx.fillStyle = 'rgba(10, 14, 20, 0.85)';
    ctx.beginPath();
    ctx.roundRect(135, 835, 270, 44, 22);
    ctx.fill();
    ctx.restore();

    text(f.cue, 270, 857, 16, '#f5f5fa');
  } else {
    // MuscleMaxx Outro Card with smooth fade
    const fade = Math.min(1, (t - 6.5) / 0.5);
    ctx.fillStyle = `rgba(6, 9, 14, ${0.85 * fade})`;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = fade;
    text('TRY', 270, 290, 36, '#f4f5f8');
    text('MuscleMaxx', 270, 355, 68, '#ff997b');
    text('DAILY STICKMAN WORKOUTS', 270, 420, 20, '#ccd5e2');

    ctx.fillStyle = '#ff997b';
    ctx.beginPath();
    ctx.roundRect(145, 500, 250, 52, 26);
    ctx.fill();
    text('START TRAINING', 270, 526, 22, '#0a0d13');

    text('PRECISION 3D FORM & PROGRESSION', 270, 720, 15, '#8e9eb3');
    ctx.restore();
  }
}

function render(t) {
  const f = at(t);
  ctx.drawImage(backdrop, 0, 0);

  // Razor-sharp 3D mannequin render with soft studio rim bloom
  drawActor(f);
  compositeMannequin(ctx, renderer.domElement);

  renderHUD(f, t);
}

await document.fonts.load('34px "Lilita One"');
window.getFullFrame = t => {
  render(t);
  return canvas.toDataURL('image/jpeg', 0.95).split(',')[1];
};
window.renderFullAt = render;

render(0);

if (!new URLSearchParams(location.search).has('capture')) {
  const start = performance.now();
  renderer.setAnimationLoop(now => render(((now - start) / 1000) % D));
}
