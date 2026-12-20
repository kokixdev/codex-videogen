// A small 3D test: a rounded slab turning under soft studio light. The doctor renders one frame of it to check that
// this computer can draw 3D (WebGL). It is also the smallest working 3D video to start from (references/3d.md).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Stage3D } from "../../kit/three.jsx";
import { ramp } from "../../kit/replica.js";

const SLAB = new RoundedBoxGeometry(1.6, 2.6, 0.3, 6, 0.22);

export default function Example3d() {
  const f = useCurrentFrame();
  const turn = ramp(f, 0, 89, -0.7, 0.7, "sineInOut");
  return (
    <AbsoluteFill style={{ background: "#F6F5F2" }}>
      <Stage3D fov={30} camera={[0, 0.3, 7]} target={[0, 0, 0]}>
        <mesh geometry={SLAB} rotation={[0.15, turn, 0.05]}>
          <meshPhysicalMaterial color="#FF5B2E" metalness={0.3} roughness={0.25} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
      </Stage3D>
    </AbsoluteFill>
  );
}
