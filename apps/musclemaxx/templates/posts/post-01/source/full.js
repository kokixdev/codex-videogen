import * as THREE from 'three';
import { accent } from './palette.js';

import { createMannequin } from './mannequin.js';
import { createStudio, createBackdrop, compositeMotionSample, motionShutter, motionStrength } from './studio.mjs';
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
  camera.position.set(Math.sin(rad) * 8, frame.target + (frame.elevation ?? 2.15), Math.cos(rad) * 8);
  camera.lookAt(0, frame.target, 0);
  shadows.visible = !frame.standing && !frame.miniature;
  if (frame.standing) actor.stand(frame.time, frame.standing);
  else actor.pose(frame.y, frame.style, frame.shift, frame.tremor);
  longShadow.material.opacity = .69 + (1 - frame.y) * .23;
  for (const [i, palm] of palms.entries()) {
    const width = frame.style === 'archer' ? .98 : frame.style === 'diamond' ? .115 : frame.style === 'one-arm' ? .27 : .41;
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
    drawActor({ angle: 12, width: 4.17, target: .72, miniature:true, y: .5 + .49 * Math.cos(i * Math.PI / 6) });
    const cell = canvas(130, 76);
    cell.getContext('2d').drawImage(renderer.domElement, 0, 314, W, 310, 0, 0, 130, 76);
    miniatures.push(cell);
  }
  shadows.visible = true;
}
const activeLabel = new THREE.Color(accent).getRGB(new THREE.Color());
const activeText = .2126 * activeLabel.r + .7152 * activeLabel.g + .0722 * activeLabel.b > .179 ? '#070b12' : '#ffffff';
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
  const start = 2.08;
  const count = Math.min(30, Math.max(0, Math.floor((frame.time - start) * 32)));
  function tile(index, x, y, w = 106, opacity = 1) {
    ctx.globalAlpha = opacity;
    ctx.drawImage(miniatures[(Math.floor(frame.time * 19) + index * 5) % 12], x - w / 2, y - 26, w, w * .58);
    ctx.globalAlpha = 1;
  }
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const age = frame.time - start - i / 32;
    const x = W / 2 + (col - 1) * (91 + row * 2.0);
    const y = 333 + row * 46 + Math.max(0, .11 - age) * 123;
    tile(i, x, y, 94 + row * 2.4, Math.min(1, age * 18));
    text(String(i + 1), x, y + 29, { size: 17, color: i === 29 ? accent : '#b2b9c7' });
  }
  
}
function ageDisplay(frame) {
  [18,25,40,60].forEach((age,index) => {
    const x = 110 + index*103;
    drawActor({angle:-86 + index*21, width:3.0, target:2.37, elevation:.2,
      standing:'neutral', miniature:true, time:frame.time});
    ctx.save();
    ctx.globalAlpha = age === 25 ? 1 : .27;
    ctx.drawImage(renderer.domElement, 143, 320, 250, 345, x-56, 449, 112, 155);
    text(String(age), x, 607, {size:34,color:age === 25 ? accent : white});
    ctx.restore();
  });
}
function weekDisplay(frame) {
  const count = Math.min(7, 1 + Math.floor((frame.time-12.17)*7));
  for (let i=0;i<count;i++) {
    const width = 350 - 10*i;
    const y = 812 - i*75;
    ctx.drawImage(miniatures[(3*i+Math.floor(frame.time*15))%12], 244-width/2, y-width*.30, width, width*.59);
    text(String(i+1), 450, y, {size:23,color:'#a3aebd'});
  }
}
function progress(frame) {
  const t = frame.time;
  if (t >= 21.95 && t < 25.42) {
    dot(198, 195, 7, t < 24.12 ? accent : '#667180');
    text('AGE 25',198,212,{size:10,color:'#8491a4'});
  }
  if (t < 4.82 || t >= 21.95) return;
  const x = 197, right = 420, y = 174;
  const completed = x + (right - x) * frame.progress;
  line([[x, y], [right, y]], '#65708449', 2);
  if (frame.progress > 0) line([[x, y], [completed, y]], accent, 2.3);
  const sets = t < 7.35 ? Math.max(0,Math.min(4,1+Math.floor((t-5.1)*1.8))) : t < 12.6 ? 4 : t < 17.48 ? 2 : 1;
  for (let i=0;i<4;i++) dot(x+i*26, y+26, 7, i<sets ? accent : '#323945');
  for (const stop of [0, .2, .66, 1]) {
    const position = x + (right - x) * stop;
    const finished = stop <= frame.progress;
    dot(position, y, finished ? 3.8 : 3.6,
      stop === frame.progress ? white : finished ? accent : '#2c3441',
      finished ? accent : '#666f7e');
  }
}
function graph(frame) {
  const t = frame.time;
  if (t >= 22.25 && t < 25.42) {
    line([[144, 282], [144, 351], [396, 351]], '#72809244', 1.4);
    text('GAINS', 148, 271, { size: 11, align: 'left', color: '#b8c1cf' });
    const extent = Math.min(1, (t - 22.55) / 1.17);
    const points = Array.from({ length: 36 }, (_, i) => {
      const x = i / 35 * extent;
      return [144 + x * 250, 351 - 66 * ((1 - Math.exp(-4.8 * x)) / .992)];
    });
    line(points, accent, 2.7);
  } else if (t >= 25.42) {
    const active = t >= 29.08 ? 2 : t >= 28.08 ? 1 : 0;
    ['PUSH-UP', 'ARCHER', 'ONE-ARM'].forEach((label, i) => {
      const x = 111 + i * 111;
      ctx.beginPath();
      ctx.roundRect(x, 313, 95, 28, 14);
      ctx.fillStyle = i === active ? accent : '#171c25';
      ctx.fill();
      ctx.strokeStyle = i === active ? accent : '#566070';
      ctx.stroke();
      text(label, x + 47.5, 327, { size: 11.6, color: i === active ? activeText : '#a0a9b7' });
      if (i < 2) text('▸', x + 103, 327, { size: 13, color: '#9da4b5' });
    });
  }
}
function header(frame) {
  if (frame.counter !== null) {
    text(String(frame.counter), 61, 175, { size: 35, align: 'left', color:frame.counter >= 750 && frame.time < 21.9 ? accent : white });
    text('T O T A L', 62, 196, { size: 10, color: '#9ba5b6', align: 'left' });
  }
  const label = frame.caption;
  if (!label) return;
  const accented = /^(1|2|18|20|25|30|40|60|175|500|750|age|days\?|ugly|fire|smaller|triceps|catch|easy|archer|arm|MuscleMaxx)$/i.test(label);
  const reveal = Math.min(1, (frame.captionAge + .018) * 22);
  ctx.save();
  ctx.translate(W / 2, 259);
  ctx.scale(.93 + .07 * reveal, .93 + .07 * reveal);
  ctx.globalAlpha = .49 + reveal * .51;
  ctx.shadowColor = '#06070a';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 3;
  const size = /^\d+$/.test(label) ? 69 : label.length > 10 ? 53 : 62;
  ctx.font = size + 'px "Lilita One", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = ctx.strokeStyle = accented ? accent : white;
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
  else if (frame.age) ageDisplay(frame);
  else if (frame.week) weekDisplay(frame);
  else {
    const previous = at(Math.max(0, seconds - motionShutter[0]));
    const strength = motionStrength(frame, previous);
    if (strength > .29 && !frame.standing && !previous.standing) {
      for (const [index, delay] of motionShutter.entries()) {
        const sample = at(Math.max(0, seconds - delay));
        drawActor(sample);
        compositeMotionSample(ctx, renderer.domElement, strength, index);
      }
    }
    drawActor(frame);
    ctx.drawImage(renderer.domElement, 0, 0);
  }
  progress(frame);
  graph(frame);
  header(frame);

}

await document.fonts.load('62px "Lilita One"');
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
