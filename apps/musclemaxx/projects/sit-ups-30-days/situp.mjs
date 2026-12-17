import * as THREE from 'three';

const up = new THREE.Vector3(0, 1, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);

function span(object, start, end) {
  const direction = end.clone().sub(start);
  object.position.copy(start).addScaledVector(direction, 0.5);
  object.quaternion.setFromUnitVectors(up, direction.normalize());
}

function pin(hinge, point, sign, offset) {
  const normal = v(0, 0, sign);
  hinge.ring.position.copy(point).addScaledVector(normal, offset);
  hinge.center.position.copy(hinge.ring.position).addScaledVector(normal, -0.005);
  hinge.ring.quaternion.setFromUnitVectors(v(0, 0, 1), normal);
  hinge.center.quaternion.setFromUnitVectors(up, normal);
}

export function createSitUpDriver(actor) {
  const { torso, hips, neck, head, limbs } = actor.parts;

  // Abdominal core activation pads parented directly to torso
  const coreMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xed4532,
    emissive: 0xff3820,
    emissiveIntensity: 0.1,
    roughness: 0.35,
    clearcoat: 0.5,
    clearcoatRoughness: 0.25,
  });

  const absGroup = new THREE.Group();
  torso.add(absGroup);

  for (const side of [-1, 1]) {
    for (let row = 0; row < 3; row++) {
      const pad = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.082, 10, 20), coreMaterial);
      const lx = -0.52 + row * 0.175;
      const ly = 0.222 - row * 0.015;
      const lz = side * 0.112;
      pad.position.set(lx, ly, lz);
      pad.rotation.z = Math.PI / 2;
      absGroup.add(pad);
    }
  }

  // Hip flexor warning indicator (fires during Day 7)
  const hipWarningMat = new THREE.MeshPhysicalMaterial({
    color: 0xff7700,
    emissive: 0xff5500,
    emissiveIntensity: 0.0,
    roughness: 0.3,
  });
  const hipPads = [-1, 1].map(side => {
    const pMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.16, 8, 16), hipWarningMat);
    actor.group.add(pMesh);
    return { pMesh, side };
  });

  // Precomputed rigid constants
  const L1 = 0.665, L2 = 0.641;
  const dArm = Math.hypot(0.63, 0.064, 0.106);
  const sArm = (L1 * L1 - L2 * L2 + dArm * dArm) / (2 * dArm);
  const hArm = Math.sqrt(Math.max(0, L1 * L1 - sArm * sArm));

  const footX = -0.88, footY = 0.11, footZ = 0.22;
  const ankleX = -0.84, ankleY = 0.14, ankleZ = 0.22;
  const hipOrigin = v(0.22, 0.185, 0);

  return function poseSitUp(p, mode = 'controlled') {
    const clampedP = Math.max(0, Math.min(1, p));

    // Mode-specific biomechanical parameters
    let baseAngle = THREE.MathUtils.lerp(0.08, 1.15, clampedP);
    let neckStrain = 0.0;
    let lumbarArch = 0.0;
    let hipGlow = 0.0;
    let coreGlow = 0.1;

    if (mode === 'jerky') {
      // Day 1: Neck yanking and jerky upper-body momentum
      neckStrain = 0.26 * clampedP;
      coreGlow = 0.4 * clampedP;
    } else if (mode === 'hip_flexor') {
      // Day 7: Lower spine arches (shear), hips over-activate
      lumbarArch = 0.10 * (1.0 - clampedP * 0.5);
      hipGlow = 2.2 * (0.4 + clampedP * 0.6);
      coreGlow = 0.2;
    } else if (mode === 'controlled') {
      // Day 14 & 30: Textbook posterior pelvic tilt & maximal rectus abdominis recruitment
      coreGlow = THREE.MathUtils.lerp(0.1, 2.2, clampedP);
      hipGlow = 0.0;
    }

    coreMaterial.emissiveIntensity = coreGlow;
    hipWarningMat.emissiveIntensity = hipGlow;

    const theta = baseAngle;
    const u = v(Math.cos(theta), Math.sin(theta), 0);
    const n = v(-Math.sin(theta), Math.cos(theta), 0);

    // Hips
    hips.position.copy(hipOrigin);
    hips.rotation.set(0, 0, theta * 0.42);

    // Spine positions
    const spinePoint = (dist, rise = 0, side = 0) =>
      hipOrigin.clone().addScaledVector(u, dist).addScaledVector(n, rise + lumbarArch).add(v(0, 0, side));

    // Torso
    const torsoPos = spinePoint(0.97, 0.063);
    torso.position.copy(torsoPos);
    torso.rotation.set(0, 0, theta);

    // Neck
    const neckPos = spinePoint(1.33, 0.087);
    neck.position.copy(neckPos);
    neck.rotation.set(0, 0, theta + 0.04 + neckStrain);

    // Head
    const headPos = spinePoint(1.65, 0.125);
    head.position.copy(headPos);
    head.rotation.set(0, 0, theta + 0.14 + neckStrain * 1.4);

    // Hip flexor pads placement
    for (const { pMesh, side } of hipPads) {
      pMesh.position.set(0.08, 0.26 + lumbarArch * 0.5, side * 0.22);
      pMesh.rotation.set(0, 0, -0.65);
      pMesh.visible = hipGlow > 0.05;
    }

    // Limbs IK
    for (const limb of limbs) {
      const { sign } = limb;
      const outside = v(0, 0, sign);

      // Legs IK
      const hipJoint = hipOrigin.clone().add(v(0, 0, sign * 0.20));
      const ankleJoint = v(ankleX, ankleY, sign * ankleZ);
      const footPos = v(footX, footY, sign * footZ);

      const legV = ankleJoint.clone().sub(hipJoint);
      const legDist = legV.length();
      const legHat = legV.clone().normalize();
      const sLeg = legDist / 2;
      const hLeg = Math.sqrt(Math.max(0, 0.75 * 0.75 - sLeg * sLeg));

      const upNormal = up.clone().addScaledVector(legHat, -up.dot(legHat)).normalize();
      const kneeJoint = hipJoint.clone().addScaledVector(legHat, sLeg).addScaledVector(upNormal, hLeg);

      span(limb.thigh, hipJoint, kneeJoint);
      span(limb.shin, kneeJoint, ankleJoint);

      limb.foot.position.copy(footPos);
      limb.foot.rotation.set(0, 0, 0);

      pin(limb.hipPin, hipJoint, sign, 0.115);
      pin(limb.kneePin, kneeJoint, sign, 0.134);

      // Arms IK (Hands behind temples)
      const shoulderJoint = spinePoint(1.02, 0.036, sign * 0.356);
      const handPos = spinePoint(1.65, 0.10, sign * 0.25);

      limb.socket.position.copy(shoulderJoint).addScaledVector(outside, -0.026);

      const armV = handPos.clone().sub(shoulderJoint);
      const armHat = armV.clone().normalize();

      const flareRaw = v(0, 0, sign * 0.88).addScaledVector(n, 0.42).addScaledVector(u, -0.18);
      const flare = flareRaw.addScaledVector(armHat, -flareRaw.dot(armHat)).normalize();

      const elbowJoint = shoulderJoint.clone()
        .addScaledVector(armHat, sArm)
        .addScaledVector(flare, hArm);

      span(limb.upper, shoulderJoint, elbowJoint);
      span(limb.lower, elbowJoint, handPos);

      limb.hand.position.copy(handPos);
      limb.hand.rotation.set(0, 0, theta);

      pin(limb.shoulderPin, shoulderJoint, sign, 0.117);
      pin(limb.elbowPin, elbowJoint, sign, 0.112);
    }
  };
}
