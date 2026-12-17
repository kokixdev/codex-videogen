import * as THREE from 'three';

export function createStudio(scene, width, height) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true, alpha: true, preserveDrawingBuffer: true,
  });
  renderer.setSize(width, height);
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  const lighting = new THREE.Group();
  lighting.add(new THREE.HemisphereLight(0xeaf4ff, 0x566581, 0.95));
  for (const [color, power, x, y, z] of [
    [0xfff4ea, 2.8, 2.8, 6, 3.6],
    [0xbad7ff, 2.0, -3, 3.5, -4],
    [0xe1ecff, 0.5, -4, 2, 5],
  ]) {
    const light = new THREE.DirectionalLight(color, power);
    light.position.set(x, y, z);
    lighting.add(light);
  }
  scene.add(lighting);
  return renderer;
}

export function addFloorShadows(scene, renderer, mannequin) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const key = scene.children.flatMap(child => child.children)
    .find(light => light.isDirectionalLight);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  key.shadow.camera.left = -3.4;
  key.shadow.camera.right = 3.4;
  key.shadow.camera.top = 2.7;
  key.shadow.camera.bottom = -2.7;
  key.shadow.camera.far = 14;
  key.shadow.normalBias = 0.018;
  key.shadow.radius = 3;
  mannequin.traverse(object => {
    if (object.isMesh) object.castShadow = true;
  });
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(15, 15),
    new THREE.ShadowMaterial({ opacity: 0.48 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
}

export function createBackdrop(W, H) {
  const canvas = (width, height) => Object.assign(document.createElement('canvas'), { width, height });
  const background = canvas(W, H);
  const bg = background.getContext('2d');
  bg.fillStyle = '#07090d';
  bg.fillRect(0, 0, W, H);
  bg.save();
  bg.translate(W / 2, H * .53);
  bg.scale(1, 1.04);
  const wash = bg.createRadialGradient(0, 0, 1, 0, 0, W * .796);
  wash.addColorStop(0, '#303947');
  wash.addColorStop(.48, '#202731');
  wash.addColorStop(.88, '#090c11');
  wash.addColorStop(1, '#06080b');
  bg.fillStyle = wash;
  bg.fillRect(-W / 2, -H, W, H * 2);
  bg.restore();
  bg.save();
  bg.translate(W * .49, H * .64);
  bg.scale(1, .35);
  const floor = bg.createRadialGradient(0, 0, 0, 0, 0, W * .531);
  floor.addColorStop(0, 'rgba(97,115,138,.17)');
  floor.addColorStop(1, 'rgba(90,110,135,0)');
  bg.fillStyle = floor;
  bg.fillRect(-W, -H, W * 2, H * 2);
  bg.restore();
  let seed = 7123;
  for (let i = 0; i < 3300; i++) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    const x = seed % W;
    seed = (1664525 * seed + 1013904223) >>> 0;
    const y = seed % H;
    bg.fillStyle = i % 3 ? '#cad8ec07' : '#00000014';
    bg.fillRect(x, y, 1, 1);
  }
  return background;
}

export function compositeMannequin(ctx, source) {
  const scale = ctx.canvas.width / 540;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.filter = 'blur(' + (6.4 * scale) + 'px)';
  ctx.globalAlpha = .10;
  ctx.drawImage(source, 0, 0);
  ctx.filter = 'blur(' + (1.65 * scale) + 'px)';
  ctx.globalAlpha = .12;
  ctx.drawImage(source, 0, 0);
  ctx.restore();
  ctx.drawImage(source, 0, 0);
}

export const motionShutter = [0.037, 0.018];

export function motionStrength(current, previous) {
  if (current.grid || previous.grid || current.style !== previous.style) return 0;
  const { y, angle, width, target, shift } = current;
  const turn = ((angle - previous.angle + 540) % 360) - 180;
  const lateral = current.style === 'archer' ? (shift - previous.shift) * .34 : 0;
  const travel = Math.hypot(
    (y - previous.y) * .85, turn / 105, (width - previous.width) * .52,
    (target - previous.target) * .6, lateral,
  );
  return THREE.MathUtils.smoothstep(travel, .038, .16);
}

export function compositeMotionSample(ctx, source, strength, sampleIndex) {
  const scale = ctx.canvas.width / 540;
  ctx.save();
  ctx.globalAlpha = strength * (sampleIndex === 0 ? .26 : .19);
  ctx.filter = 'blur(' + (sampleIndex === 0 ? 2.7 : 1.45) * scale + 'px)';
  ctx.drawImage(source, 0, 0);
  ctx.restore();
}
