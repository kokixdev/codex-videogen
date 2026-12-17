import * as THREE from 'three';

const up = new THREE.Vector3(0, 1, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const capsule = (radius, length) => new THREE.CapsuleGeometry(radius, length, 12, 40);
const sphere = new THREE.SphereGeometry(1, 48, 32);
const paint = (color, roughness = 0.50) => new THREE.MeshPhysicalMaterial({
  color, roughness, clearcoat: 0.28, clearcoatRoughness: 0.35,
});

export function createMannequin() {
  const group = new THREE.Group();
  const white = paint(0xe9eff7, 0.43);
  const inset = paint(0xb1b9c7);
  const pinWhite = paint(0xe3e9f2);
  const coral = paint(0xf47d56, 0.49);
  const warmInset = paint(0xd16449);
  const pinCoral = paint(0xec805d);

  function mesh(geometry, material) {
    const object = new THREE.Mesh(geometry, material);
    group.add(object);
    return object;
  }
  function oval(material, size) {
    const object = mesh(sphere, material);
    object.scale.set(...size);
    return object;
  }
  function hinge(radius, rim, cap) {
    const ring = mesh(new THREE.TorusGeometry(radius * 0.82, radius * 0.12, 12, 40), rim);
    const center = oval(cap, [radius * 0.71, 0.015, radius * 0.71]);
    return { ring, center };
  }
  function placeHinge(pin, point, normal, offset) {
    pin.ring.position.copy(point).addScaledVector(normal, offset);
    pin.center.position.copy(pin.ring.position).addScaledVector(normal, -0.005);
    pin.ring.quaternion.setFromUnitVectors(v(0, 0, 1), normal);
    pin.center.quaternion.setFromUnitVectors(up, normal);
  }
  function span(object, start, end) {
    const direction = end.clone().sub(start);
    object.position.copy(start).addScaledVector(direction, 0.5);
    object.quaternion.setFromUnitVectors(up, direction.normalize());
  }

  const torsoProfile = new THREE.SplineCurve([
    new THREE.Vector2(0, -.83), new THREE.Vector2(.16, -.73),
    new THREE.Vector2(.205, -.52), new THREE.Vector2(.247, -.23),
    new THREE.Vector2(.302, .08), new THREE.Vector2(.28, .31),
    new THREE.Vector2(.196, .49), new THREE.Vector2(0, .58),
  ]).getPoints(54);
  const torsoGeometry = new THREE.LatheGeometry(torsoProfile, 56);
  torsoGeometry.rotateZ(-Math.PI / 2);
  const chest = mesh(torsoGeometry, white);
  chest.scale.z = 1.21;

  const waist = oval(white, [0.27, 0.205, 0.294]);
  const collar = oval(white, [0.265, 0.163, 0.208]);
  const headGeometry = capsule(.246, .228);
  headGeometry.rotateZ(-Math.PI / 2);
  const head = mesh(headGeometry, white);
  head.scale.set(1.04, .98, 1.01);
  const arms = [-1, 1].map(sign => ({
    sign,
    socket: oval(white, [0.157, 0.149, 0.104]),
    upper: mesh(capsule(0.116, 0.596), white),
    lower: mesh(capsule(0.100, 0.54), white),
    hand: oval(white, [0.160, 0.102, 0.122]),
    shoulderPin: hinge(0.078, inset, pinWhite),
    elbowPin: hinge(0.066, inset, pinWhite),
    thigh: mesh(capsule(0.137, 0.62), white),
    shin: mesh(capsule(0.120, 0.596), white),
    kneePin: hinge(0.055, inset, pinWhite),
    hipPin: hinge(0.074, inset, pinWhite),
    foot: oval(white, [0.104, 0.157, 0.095]),
  }));

  function armElbow(shoulder, wrist, sign, style) {
    const delta = wrist.clone().sub(shoulder);
    const distance = delta.length();
    const axis = delta.normalize();
    const along = (0.665 ** 2 - 0.641 ** 2 + distance ** 2) / (2 * distance);
    const bend = v(-1, 0, sign * (style === 'archer' ? 0.19 : 0.39));
    if (style === 'tucked') bend.set(-1.1, 0.24, sign * 0.46);
    bend.addScaledVector(axis, -bend.dot(axis)).normalize();
    return shoulder.clone().addScaledVector(axis, along)
      .addScaledVector(bend, Math.sqrt(Math.max(0, 0.665 ** 2 - along ** 2)));
  }

  function pose(height, style = 'standard', shift = 0, tremor = 0) {
    const pitch = THREE.MathUtils.lerp(0.093, style === 'archer' ? 0.397 : style === 'one-arm' ? 0.478 : 0.46, height);
    const lean = style === 'archer' ? shift * (0.10 + (1 - height) * 0.37)
      : style === 'one-arm' ? 0.24 : 0;
    const f = v(Math.cos(pitch), Math.sin(pitch), lean / 2.65);
    const n = v(-Math.sin(pitch), Math.cos(pitch), 0);
    const origin = v(-1.74, 0.215, 0);
    const point = (distance, rise = 0, side = 0) => origin.clone()
      .addScaledVector(f, distance).addScaledVector(n, rise).add(v(0, 0, side));
    for (const [mesh, distance, rise] of [
      [waist, 1.55, 0], [chest, 2.52, 0.063],
      [collar, 2.88, 0.087], [head, 3.20, 0.125],
    ]) {
      mesh.position.copy(point(distance, rise + tremor));
      mesh.rotation.z = pitch * (mesh === head ? 0.78 : 1);
      mesh.rotation.y = -lean * 0.27;
    }

    for (const arm of arms) {
      const { sign } = arm;
      const outside = v(0, 0, sign);
      const shoulder = point(2.57, 0.036 + tremor, sign * 0.356);
      const wide = style === 'archer' ? 0.91 : 0.41;
      const tucked = style === 'one-arm' && sign === -1;
      const wrist = tucked ? point(2.30, 0.22, 0.19)
        : v(style === 'archer' ? 0.80 : 0.77, 0.109, sign * (style === 'one-arm' ? 0.27 : wide));
      const elbow = armElbow(shoulder, wrist, sign, tucked ? 'tucked' : style);
      arm.socket.position.copy(shoulder).addScaledVector(outside, -0.026);
      span(arm.upper, shoulder, elbow);
      span(arm.lower, elbow, wrist);
      arm.hand.position.copy(wrist).add(v(tucked ? -0.02 : 0.065, tucked ? 0.01 : -0.013, 0));
      arm.hand.rotation.z = tucked ? 0.48 : 0;
      placeHinge(arm.shoulderPin, shoulder, outside, 0.117);
      placeHinge(arm.elbowPin, elbow, outside, 0.112);
      const ankle = point(0, 0, sign * 0.16);
      const knee = point(0.76, 0, sign * 0.172);
      const hip = point(1.50, 0, sign * 0.196);
      span(arm.thigh, knee, hip);
      span(arm.shin, ankle, knee);
      arm.foot.position.set(-1.76, 0.148, sign * 0.16);
      arm.foot.rotation.z = -0.27;
      placeHinge(arm.kneePin, knee, outside, 0.134);
      placeHinge(arm.hipPin, hip, outside, 0.112);
    }
  }
  const lats = [-1, 1].map(sign => {
    const muscle = oval(paint(0xe84940, 0.46), [.08, .34, .12]);
    muscle.userData.side = sign;
    return muscle;
  });
  const parts = { torso: chest, hips: waist, neck: collar, head, limbs: arms, lats };
  return { group, pose, parts };
}
