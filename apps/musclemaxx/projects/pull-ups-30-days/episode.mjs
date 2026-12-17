import * as THREE from 'three';
import '@fontsource/lilita-one/latin-400.css';
import words from './words-story.json';
import { createMannequin } from './mannequin.mjs';
import { createStudio, createBackdrop, compositeMannequin, compositeMotionSample, motionStrength, motionShutter } from './studio.mjs';
import { pullUp } from './pullup.mjs';

const W = 540, H = 960, D = 42;
const beats = { day1: 2.96, day7: 7.8, warning: 12.64, recovery: 17.26, day14: 21.52, nextWeek: 26.68, day30: 28.74, progress: 33.56, cta: 36.44 };
const canvas = document.querySelector('canvas'), ctx = canvas.getContext('2d', { alpha: false });
const scene = new THREE.Scene(), actor = createMannequin();
scene.add(actor.group);
const renderer = createStudio(scene, W, H);
const camera = new THREE.OrthographicCamera(-2.1, 2.1, 3.733, -3.733, .1, 30);
const bar = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, 2.8, 40), new THREE.MeshStandardMaterial({ color: 0x9ba7b6, metalness: .62, roughness: .3 }));
bar.rotation.x = Math.PI / 2;
bar.position.set(.42, 3.48, 0);
scene.add(bar);
const background = createBackdrop(W, H);
const mini = [];
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => THREE.MathUtils.smoothstep(x, 0, 1);
const cameraCues = [
  [0, -53, 3.45], [2.96, -73, 3.42], [7.8, -59, 3.36],
  [12.64, -72, 3.60], [17.26, -61, 3.54], [21.52, -72, 3.47],
  [24.1, -54, 3.42], [28.74, -64, 3.36], [33.56, -54, 3.57],
];
function framing(t) {
  const next = cameraCues.findIndex(([time]) => time > t);
  if (next < 0) return cameraCues.at(-1).slice(1);
  const [start, angle, width] = cameraCues[next - 1];
  const [end, nextAngle, nextWidth] = cameraCues[next];
  const blend = ease((t - start) / (end - start));
  return [THREE.MathUtils.lerp(angle, nextAngle, blend), THREE.MathUtils.lerp(width, nextWidth, blend)];
}
function rep(t, period = 2.45) { return .5 - .5 * Math.cos(Math.PI * 2 * (t % period) / period); }
function at(t) {
  let amount = .035 + .012 * Math.sin(t * 2.2);
  let angle = -62, width = 3.65;
  if (t >= beats.day1 && t < beats.day7) {
    amount = rep(t - beats.day1, 2.42) * .36;
    angle = -70;
  } else if (t >= beats.day7 && t < beats.recovery) {
    amount = .028 + .022 * Math.sin((t - beats.day7) * 16);
    angle = -67;
    width = 3.74;
  } else if (t >= beats.recovery && t < beats.day14) {
    amount = rep(t - beats.recovery, 4.26) * .58;
    angle = -62;
  } else if (t >= beats.day14 && t < beats.nextWeek) {
    amount = rep(t - beats.day14, beats.nextWeek - beats.day14) * .96;
    angle = -62;
  } else if (t >= beats.nextWeek && t < beats.day30) {
    amount = rep(t - beats.nextWeek, (beats.day30 - beats.nextWeek) / 2) * .98;
    angle = -61;
  } else if (t >= beats.day30 && t < beats.progress) {
    amount = rep(t - beats.day30, .9);
    angle = -60;
  } else if (t >= beats.progress && t < beats.cta) {
    amount = .08 + .015 * Math.sin(t * 2.4);
    angle = -62;
  } else if (t >= beats.cta) {
    amount = .05;
    angle = -62;
  }
  [angle, width] = framing(t);
  return { time: t, y: amount, angle, width, target: 2.16, shift: 0, style: 'pullup', grid: t >= .86 && t < 2.88 };
}
function drawActor(frame) {
  const half = frame.width / 2;
  camera.left = -half; camera.right = half;
  camera.top = half * H / W; camera.bottom = -camera.top;
  camera.updateProjectionMatrix();
  const angle = THREE.MathUtils.degToRad(frame.angle);
  camera.position.set(Math.sin(angle) * 8, 2.5, Math.cos(angle) * 8);
  camera.lookAt(0, frame.target, 0);
  pullUp(actor, frame.y);
  renderer.render(scene, camera);
}
function text(label, x, y, size, color = '#f5f5fa', align = 'center') {
  ctx.font = size + 'px "Lilita One",sans-serif'; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y);
}
function makeMini() {
  for (let i = 0; i < 24; i++) {
    drawActor({ ...at(0), angle: -55, y: rep(i / 24, 1), width: 3.7 });
    const cell = document.createElement('canvas'); cell.width = 88; cell.height = 102;
    cell.getContext('2d').drawImage(renderer.domElement, 54, 210, 432, 620, 9, 0, 70, 102);
    mini.push(cell);
  }
}
function montage(t) {
  const elapsed = t - .86;
  for (let i = 0; i < 30; i++) {
    const reveal = ease((elapsed - i * .025) / .22);
    if (!reveal) continue;
    const row = Math.floor(i / 6), column = i % 6;
    const x = 65 + column * 82, y = 302 + row * 100 + (1 - reveal) * 18;
    ctx.globalAlpha = reveal;
    ctx.drawImage(mini[(Math.floor(t * 20) + i * 3) % mini.length], x - 32, y, 64, 73);
    text(String(i + 1), x, y + 83, 13, i === 29 ? '#ff997b' : '#c4cbd7');
  }
  ctx.globalAlpha = 1;
  text('30 DAYS', 270, 263, 26, '#ff997b');
}
function caption(t) {
  const i = words.findLastIndex(w => w.start <= t);
  if (i < 0 || t > words[i].end + .18) return;
  let label = words[i].word.replace(/[,.!?]/g, '');
  if (/^-ups$/i.test(label) || /^pull-?$/i.test(label)) label = 'pull-ups';
  if (/^MuscleMaxx?$/i.test(label)) label = 'MuscleMaxx';
  const color = /^(30|day|seven|14|one|five|grip|hands|close|warning|stop|rest|recover|recovery|MuscleMaxx)$/i.test(label) ? '#ff997b' : '#f5f5fa';
  const size = label.length > 10 ? 47 : 62;
  ctx.save(); ctx.shadowColor = '#050609'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
  const pop = ease((t - words[i].start) / .085);
  text(label, 270, 146, size * (.92 + .08 * pop), color); ctx.restore();
}
function phase(t) {
  if (t < beats.day1) return '30 DAYS';
  if (t < beats.day7) return 'DAY 1';
  if (t < beats.recovery) return 'DAY 7';
  if (t < beats.day14) return 'RECOVERY';
  if (t < beats.nextWeek) return 'DAY 14';
  if (t < beats.day30) return 'NEXT WEEK';
  if (t < beats.progress) return 'DAY 30';
  if (t < beats.cta) return 'KEEP GOING';
  return '';
}
function hud(t) {
  let count;
  if (t >= beats.day1 && t < beats.day7) count = '0';
  if (t >= 25.04 && t < beats.nextWeek) count = '1';
  if (t >= beats.day30 && t < beats.progress) {
    count = String(Math.min(5, Math.floor((t - beats.day30) / .9)));
  }
  if (count !== undefined) {
    text(count, 53, 111, 35, '#f5f5fa', 'left');
    text('R E P S', 54, 136, 10, '#aeb8c7', 'left');
  }
  if (t >= beats.day7 && t < beats.recovery) {
    const warning = t >= beats.warning;
    text(warning ? 'REST YOUR GRIP' : 'GRIP FATIGUE', 270, 307, 13, '#ff997b');
  }
}
function render(t) {
  const f = at(t);
  ctx.drawImage(background, 0, 0);
  const stamp = phase(t);
  if (stamp && !f.grid) text(stamp, 270, 380, stamp.length > 7 ? 86 : 116, '#91a0ba20');
  if (f.grid) montage(t);
  else if (t < beats.cta) {
    const prev = at(Math.max(0, t - motionShutter[0]));
    const strength = motionStrength(f, prev);
    if (strength > .03) for (const [i, delay] of motionShutter.entries()) {
      drawActor(at(Math.max(0, t - delay))); compositeMotionSample(ctx, renderer.domElement, strength, i);
    }
    drawActor(f); compositeMannequin(ctx, renderer.domElement);
  }
  hud(t);
  if (t >= beats.day1 && t < beats.cta) {
    const markers = [1, 7, 14, 30];
    const reached = t < beats.day7 ? 1 : t < beats.day14 ? 7 : t < beats.day30 ? 14 : 30;
    const xFor = day => 90 + (day - 1) / 29 * 360;
    ctx.fillStyle = '#596573';
    ctx.fillRect(90, 855, 360, 2);
    ctx.fillStyle = '#e38e76';
    ctx.fillRect(90, 855, xFor(reached) - 90, 2);
    for (const day of markers) {
      ctx.beginPath(); ctx.arc(xFor(day), 856, day === reached ? 5 : 3, 0, Math.PI * 2);
      ctx.fillStyle = day <= reached ? '#ff997b' : '#768294'; ctx.fill();
      text('DAY ' + day, xFor(day), 877, 11, day === reached ? '#ff997b' : '#aeb8c7');
    }
  }
  if (t < beats.cta) caption(t);
  else {
    ctx.fillStyle = 'rgba(5,8,13,.56)'; ctx.fillRect(0, 0, W, H);
    text('TRY', 270, 198, 36, '#f4f5f8');
    text('MuscleMaxx', 270, 258, 62, '#ff9a7b');
    text('BUILD YOUR NEXT WORKOUT', 270, 311, 17, '#ccd5e2');
    text('TRAIN SMART. KEEP PROGRESSING.', 270, 760, 16, '#aeb9c8');
  }
}
await document.fonts.load('62px "Lilita One"');
makeMini();
window.getFullFrame = t => { render(t); return canvas.toDataURL('image/jpeg', .95).split(',')[1]; };
window.renderFullAt = render;
render(0);
if (!new URLSearchParams(location.search).has('capture')) {
  const start = performance.now(); renderer.setAnimationLoop(now => render(((now - start) / 1000) % D));
}
