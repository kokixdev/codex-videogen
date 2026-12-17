import * as THREE from 'three';
import '@fontsource/patua-one/latin-400.css';
import '@fontsource/lilita-one/latin-400.css';
import { createMannequin } from './mannequin.js';
import { createStudio, createBackdrop, compositeMannequin, compositeMotionSample, motionShutter, motionStrength } from './studio.mjs';
import { at, duration, W, H } from './timeline.js';

const output = document.querySelector('canvas');
const ctx = output.getContext('2d', { alpha: false });
const scene = new THREE.Scene();
const actor = createMannequin();
scene.add(actor.group);
const camera = new THREE.OrthographicCamera(-2, 2, 3.56, -3.56, .1, 30);
const renderer = createStudio(scene, W, H);
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const blur = canvas(128, 128);
const blurContext = blur.getContext('2d');
const shade = blurContext.createRadialGradient(64, 64, 0, 64, 64, 64);
shade.addColorStop(0, 'rgba(0,0,0,.9)');
shade.addColorStop(.43, 'rgba(0,0,0,.55)');
shade.addColorStop(.77, 'rgba(0,0,0,.13)');
shade.addColorStop(1, 'rgba(0,0,0,0)');
blurContext.fillStyle = shade;
blurContext.fillRect(0, 0, 128, 128);
const shadeMap = new THREE.CanvasTexture(blur);
const shadows = new THREE.Group();
scene.add(shadows);
function shadow(x, z, width, depth, opacity) {
  const material = new THREE.MeshBasicMaterial({ map: shadeMap, transparent: true, opacity, depthWrite: false });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), material);
  plane.rotation.x = -Math.PI / 2;
  plane.position.set(x, .002, z);
  shadows.add(plane);
  return plane;
}
const longShadow = shadow(-0.42, -0.33, 4.8, 1.6, .8);
shadow(-1.77, 0, .55, .74, .73);
const palms = [-1, 1].map(sign => shadow(.85, sign * .41, .55, .46, .8));
function drawActor(frame) {
  const rad = THREE.MathUtils.degToRad(frame.angle);
  const half = frame.width / 2;
  camera.left = -half;
  camera.right = half;
  camera.top = half * H / W;
  camera.bottom = -camera.top;
  camera.updateProjectionMatrix();
  camera.position.set(Math.sin(rad) * 8, frame.target + 2.15, Math.cos(rad) * 8);
  camera.lookAt(0, frame.target, 0);
  actor.pose(frame.y, frame.style, frame.shift, frame.tremor);
  longShadow.material.opacity = .69 + (1 - frame.y) * .23;
  for (const [i, palm] of palms.entries()) {
    const width = frame.style === 'archer' ? .91 : frame.style === 'one-arm' ? .27 : .41;
    palm.position.z = (i === 0 ? -1 : 1) * width;
    palm.visible = frame.style !== 'one-arm' || i === 1;
  }
  renderer.render(scene, camera);
}

const background = createBackdrop(W, H);

const miniatures = [];
function buildMiniatures() {
  shadows.visible = false;
  for (let i = 0; i < 12; i++) {
    drawActor({ angle: 12, width: 4.17, target: .72, y: .5 + .49 * Math.cos(i * Math.PI / 6) });
    const cell = canvas(130, 76);
    cell.getContext('2d').drawImage(renderer.domElement, 0, 314, W, 310, 0, 0, 130, 76);
    miniatures.push(cell);
  }
  shadows.visible = true;
}
const peach = '#ff9a77';
const white = '#f7f7fc';
function text(label, x, y, { size = 19, color = white, font = 'Lilita One', align = 'center' } = {}) {
  ctx.font = size + 'px "' + font + '", Arial, sans-serif';
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y);
}
function line(points, color, width = 1) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.stroke();
}
function dot(x, y, radius, fill, border = fill) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.25;
  ctx.stroke();
}
function chapter(frame) {
  if (!frame.title || frame.grid) return;
  text(frame.title, W / 2, 416, { size: frame.title.length > 6 ? 112 : 140, color: '#8294b315' });
}
function grid(frame) {
  const start = 1.44;
  const count = Math.min(30, Math.max(0, Math.floor((frame.time - start) * 48)));
  function tile(index, x, y, w = 106, opacity = 1) {
    ctx.globalAlpha = opacity;
    ctx.drawImage(miniatures[(Math.floor(frame.time * 19) + index * 5) % 12], x - w / 2, y - 26, w, w * .58);
    ctx.globalAlpha = 1;
  }
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const age = frame.time - start - i / 48;
    const x = W / 2 + (col - 1) * (100 + row * 2.0);
    const y = 283 + row * 48 + Math.max(0, .11 - age) * 123;
    tile(i, x, y, 94 + row * 2.4, Math.min(1, age * 18));
    text(String(i + 1), x, y + 29, { size: 17, color: i === 29 ? peach : '#b2b9c7' });
  }
  if (count < 30) tile(29, 377, 694);
}
function progress(frame) {
  const t = frame.time;
  if (t < 3.38 || t >= 19.92) return;
  const x = 55, right = 429, y = 722;
  const completed = x + (right - x) * frame.progress;
  line([[x, y], [right, y]], '#65708449', 2);
  if (frame.progress > 0) line([[x, y], [completed, y]], peach, 2.3);
  for (const stop of [0, .208, .655, 1]) {
    const position = x + (right - x) * stop;
    const finished = stop <= frame.progress;
    dot(position, y, finished ? 3.8 : 3.6,
      stop === frame.progress ? white : finished ? '#d98973' : '#2c3441',
      finished ? '#ffa386' : '#666f7e');
  }
}
function graph(frame) {
  const t = frame.time;
  if (t >= 10.45 && t < 13.92) {

    const grow = Math.min(1, (t - 10.45) * 7);
    for (const [x, height, fill, label] of [[187, 59, '#ee8b70', 'STRENGTH'], [290, 32, '#919eae', 'SIZE']]) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, 302 - height * grow, 64, height * grow);
      text(label, x + 32, 317, { size: 9.5, color: '#abb4c3' });
    }
  } else if (t >= 21.12 && t < 22.78) {
    line([[144, 282], [144, 351], [396, 351]], '#72809244', 1.4);
    text('GAINS', 148, 271, { size: 11, align: 'left', color: '#b8c1cf' });
    const extent = Math.min(1, (t - 21.12) / 0.88);
    const points = Array.from({ length: 36 }, (_, i) => {
      const x = i / 35 * extent;
      return [144 + x * 250, 351 - 66 * ((1 - Math.exp(-4.8 * x)) / .992)];
    });
    line(points, peach, 2.7);
  } else if (t >= 22.8 && t < 26.88) {
    const active = t >= 26.38 ? 2 : t >= 24.52 ? 1 : 0;
    ['PUSH-UP', 'ARCHER', 'ONE-ARM'].forEach((label, i) => {
      const x = 111 + i * 111;
      ctx.beginPath();
      ctx.roundRect(x, 304, 95, 32, 16);
      ctx.fillStyle = i === active ? '#ee9278' : '#1b212a';
      ctx.fill();
      ctx.strokeStyle = i === active ? '#e59681' : '#566070';
      ctx.stroke();
      text(label, x + 47.5, 320.5, { size: 11.6, color: i === active ? white : '#a0a9b7' });
      if (i < 2) text('▸', x + 103, 320, { size: 13, color: '#9da4b5' });
    });
  }
}
function header(frame) {
  if (frame.counter !== null) {
    text(String(frame.counter), 54, 136, { size: 35, align: 'left' });
    text('R E P S', 55, 160, { size: 10, color: '#9ba5b6', align: 'left' });
  }
  const label = frame.caption;
  if (!label) return;
  const accented = /^(1|10|15|20|30|days\?|shaking|hurts|brain|catch|easy|progressing)$/i.test(label);
  const reveal = Math.min(1, (frame.captionAge + .018) * 22);
  ctx.save();
  ctx.translate(W / 2, 212);
  ctx.scale(.93 + .07 * reveal, .93 + .07 * reveal);
  ctx.globalAlpha = .49 + reveal * .51;
  ctx.shadowColor = '#06070a';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 3;
  const size = /^\d+$/.test(label) ? 69 : label.length > 10 ? 53 : 62;
  ctx.font = size + 'px "Lilita One", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = ctx.strokeStyle = accented ? peach : white;
  ctx.lineWidth = 0.65;
  ctx.lineJoin = 'round';
  ctx.strokeText(label, 0, 0);
  ctx.fillText(label, 0, 0);
  ctx.restore();
}
function render(seconds) {
  const frame = at(seconds);
  ctx.drawImage(background, 0, 0);
  chapter(frame);
  if (frame.grid) grid(frame);
  else {
    const previous = at(Math.max(0, seconds - motionShutter[0]));
    const strength = motionStrength(frame, previous);
    if (strength > 0.03) {
      for (const [index, delay] of motionShutter.entries()) {
        const sample = at(Math.max(0, seconds - delay));
        drawActor(sample);
        compositeMotionSample(ctx, renderer.domElement, strength, index);
      }
    }
    drawActor(frame);
    compositeMannequin(ctx, renderer.domElement);
  }
  progress(frame);
  graph(frame);
  header(frame);

  if (frame.outro > 0) {
    ctx.fillStyle = 'rgba(1,1,3,' + frame.outro * .75 + ')';
    ctx.fillRect(0, 0, W, H);
  }
}

await Promise.all([document.fonts.load('62px "Patua One"'), document.fonts.load('35px "Lilita One"')]);
buildMiniatures();
window.renderFullAt = render;
window.getFullFrame = seconds => {
  render(seconds);
  return output.toDataURL('image/jpeg', .95).split(',')[1];
};
render(0);
if (!new URLSearchParams(location.search).has('capture')) {
  const start = performance.now();
  renderer.setAnimationLoop(now => render(((now - start) / 1000) % duration));
}
