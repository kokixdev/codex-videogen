import * as THREE from 'three';
import '@fontsource/lilita-one/latin-400.css';
import words from './words.json' with { type: 'json' };
import { createMannequin } from './mannequin.mjs';
import { createStudio, createBackdrop, compositeMannequin } from './studio.mjs';
import { createSitUpDriver } from './situp.mjs';

const W = 540, H = 960;
const D = 42.0; // 42-second episode duration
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

// Gym Training Mat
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
const ease = smoothStep;

// Camera cues across the 42s story
const cameraCues = [
  [0.0, -41.0, 3.8, 0.65],
  [3.1, -43.0, 3.7, 0.68],
  [9.1, -48.0, 3.6, 0.72],
  [14.0, -52.0, 3.5, 0.65],
  [20.1, -42.0, 3.7, 0.68],
  [24.6, -38.0, 3.5, 0.72],
  [30.2, -40.0, 3.6, 0.70],
  [35.7, -42.0, 3.7, 0.68],
  [42.0, -44.0, 3.8, 0.65],
];

function framing(t) {
  const next = cameraCues.findIndex(([time]) => time > t);
  if (next < 0) return cameraCues.at(-1).slice(1);
  const [start, a1, w1, y1] = cameraCues[next - 1];
  const [end, a2, w2, y2] = cameraCues[next];
  const blend = ease((t - start) / (end - start));
  return [
    THREE.MathUtils.lerp(a1, a2, blend),
    THREE.MathUtils.lerp(w1, w2, blend),
    THREE.MathUtils.lerp(y1, y2, blend),
  ];
}

function repProgress(t, start, duration) {
  const norm = Math.max(0, Math.min(1, (t - start) / duration));
  if (norm < 0.42) return smoothStep(norm / 0.42);
  if (norm < 0.58) return 1.0;
  if (norm < 0.94) return 1.0 - smoothStep((norm - 0.58) / 0.36);
  return 0.0;
}

function at(t) {
  let p = 0;
  let mode = 'controlled';
  let phaseName = '30 DAYS';
  let hudCount = null;
  let banner = null;

  if (t < 3.1) {
    // Intro
    p = 0.0;
    phaseName = '100 SIT-UPS';
    banner = 'DAILY CHALLENGE';
  } else if (t < 9.1) {
    // Day 1: Fast jerky reps
    phaseName = 'DAY 1';
    mode = 'jerky';
    const cycle = (t - 3.1) % 1.4;
    p = repProgress(cycle, 0, 1.4);
    const repNum = Math.floor((t - 3.1) / 1.4) + 1;
    hudCount = String(repNum * 6);
    banner = t > 7.0 ? 'NECK STRAIN' : 'FAST PACE';
  } else if (t < 14.0) {
    // Day 7: Hip flexor fatigue
    phaseName = 'DAY 7';
    mode = 'hip_flexor';
    const cycle = (t - 9.1) % 2.4;
    p = repProgress(cycle, 0, 2.4);
    hudCount = '42';
    banner = 'HIP FLEXOR FATIGUE';
  } else if (t < 20.1) {
    // Warning & Diagnosis
    phaseName = 'WARNING';
    mode = 'hip_flexor';
    p = 0.15;
    banner = 'LUMBAR COMPRESSION';
  } else if (t < 24.6) {
    // The Pivot & Form Reset
    phaseName = 'RESET FORM';
    mode = 'controlled';
    p = 0.05;
    banner = 'POSTERIOR PELVIC TILT';
  } else if (t < 30.2) {
    // Day 14: Clean controlled crunch
    phaseName = 'DAY 14';
    mode = 'controlled';
    const cycle = (t - 24.6) % 2.6;
    p = repProgress(cycle, 0, 2.6);
    hudCount = String(Math.floor((t - 24.6) / 2.6) + 1);
    banner = 'CORE ENGAGEMENT';
  } else if (t < 35.7) {
    // Day 30: Payoff
    phaseName = 'DAY 30';
    mode = 'controlled';
    const cycle = (t - 30.2) % 2.5;
    p = repProgress(cycle, 0, 2.5);
    hudCount = '100';
    banner = 'ROCK SOLID CORE';
  } else if (t < 39.5) {
    // Takeaway
    phaseName = 'PROGRESS';
    mode = 'controlled';
    p = 0.85;
    banner = 'QUALITY OVER VOLUME';
  } else {
    // Outro
    phaseName = 'MUSCLEMAXX';
    mode = 'controlled';
    p = 0.80;
  }

  const [angle, width, targetY] = framing(t);

  return { time: t, p, mode, phaseName, hudCount, banner, angle, width, targetY };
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

  poseSitUp(f.p, f.mode);
  renderer.render(scene, camera);
}

function text(label, x, y, size, color = '#f5f5fa', align = 'center') {
  ctx.font = `${size}px "Lilita One", sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y);
}

function renderCaptions(t) {
  const i = words.findLastIndex(w => w.start <= t);
  if (i < 0 || t > words[i].end + 0.22) return;

  const raw = words[i].word.replace(/[,.!?—]/g, '');
  if (!raw) return;

  const isHighlight = /^(100|sit-ups|30|days|day|one|seven|14|warning|hips|spine|pelvis|core|momentum|rock|solid|quality|MuscleMaxx)$/i.test(raw);
  const color = isHighlight ? '#ff997b' : '#f5f5fa';
  const size = raw.length > 10 ? 44 : 58;

  ctx.save();
  ctx.shadowColor = '#040609';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;

  const pop = ease((t - words[i].start) / 0.08);
  text(raw.toUpperCase(), 270, 142, size * (0.92 + 0.08 * pop), color);
  ctx.restore();
}

function renderHUD(f, t) {
  if (t < 39.5) {
    // Watermark phase header
    text(f.phaseName, 270, 75, f.phaseName.length > 8 ? 20 : 24, '#ff997b');

    // Reps HUD Box (if active)
    if (f.hudCount !== null) {
      ctx.save();
      ctx.fillStyle = 'rgba(12, 17, 24, 0.75)';
      ctx.strokeStyle = 'rgba(255, 153, 123, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(40, 180, 105, 80, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      text('REPS', 92, 202, 13, '#9eb0c6');
      text(f.hudCount, 92, 235, 34, '#ff997b');
    }

    // Tension / Core Gauge (Top Right)
    ctx.save();
    ctx.fillStyle = 'rgba(12, 17, 24, 0.75)';
    ctx.strokeStyle = f.mode === 'hip_flexor' ? 'rgba(255, 119, 0, 0.6)' : 'rgba(255, 153, 123, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(395, 180, 105, 80, 10);
    ctx.fill();
    ctx.stroke();

    const tensionPct = Math.round(f.p * 100);
    text(f.mode === 'hip_flexor' ? 'HIP LOAD' : 'CORE LOAD', 447, 202, 12, '#9eb0c6');
    text(`${tensionPct}%`, 447, 235, 28, f.mode === 'hip_flexor' ? '#ff7700' : f.p > 0.8 ? '#ff4f38' : '#ff997b');
    ctx.restore();

    // Cue Banner (Bottom)
    if (f.banner) {
      ctx.save();
      ctx.fillStyle = f.mode === 'hip_flexor' ? 'rgba(35, 15, 8, 0.92)' : 'rgba(10, 14, 20, 0.85)';
      ctx.strokeStyle = f.mode === 'hip_flexor' ? 'rgba(255, 119, 0, 0.7)' : 'rgba(255, 153, 123, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(125, 815, 290, 44, 22);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      text(f.banner, 270, 837, 15, f.mode === 'hip_flexor' ? '#ff9955' : '#f5f5fa');
    }

    // 30-Day Milestone Tracker
    if (t >= 3.1) {
      const markers = [1, 7, 14, 30];
      const reached = t < 9.1 ? 1 : t < 24.6 ? 7 : t < 30.2 ? 14 : 30;
      const xFor = day => 90 + ((day - 1) / 29) * 360;

      ctx.fillStyle = '#404c5c';
      ctx.fillRect(90, 880, 360, 2);

      ctx.fillStyle = '#e38e76';
      ctx.fillRect(90, 880, xFor(reached) - 90, 2);

      for (const day of markers) {
        const x = xFor(day);
        ctx.beginPath();
        ctx.arc(x, 881, day === reached ? 5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = day <= reached ? '#ff997b' : '#697789';
        ctx.fill();
        text(`DAY ${day}`, x, 902, 11, day === reached ? '#ff997b' : '#9eaec4');
      }
    }

    renderCaptions(t);
  } else {
    // Outro Fade & MuscleMaxx Card
    const fade = Math.min(1, (t - 39.5) / 0.6);
    ctx.fillStyle = `rgba(6, 9, 14, ${0.88 * fade})`;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = fade;
    text('TRY', 270, 280, 36, '#f4f5f8');
    text('MuscleMaxx', 270, 345, 68, '#ff997b');
    text('BUILD YOUR NEXT WORKOUT', 270, 412, 19, '#ccd5e2');

    ctx.fillStyle = '#ff997b';
    ctx.beginPath();
    ctx.roundRect(145, 495, 250, 52, 26);
    ctx.fill();
    text('START TRAINING', 270, 521, 22, '#0a0d13');

    text('DAILY STICKMAN FORM & PROGRESSION', 270, 720, 15, '#8e9eb3');
    ctx.restore();
  }
}

function render(t) {
  const f = at(t);
  ctx.drawImage(backdrop, 0, 0);

  // Razor-sharp 3D mannequin render with soft studio bloom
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
