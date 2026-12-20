// 3D helpers (three.js through @remotion/three). A video with 3D needs gl: "angle" in src/videos.js (new-video.mjs
// --3d sets it; the doctor says if this computer needs "swangle" instead). See the skill's references/3d.md.
//
//   <Stage3D fov={30} camera={[0, 0.4, 6]} target={[0, 0, 0]}>
//     <Model file="models/phone.glb" size={2} rotation={[0, ramp(f, 0, 90, 0, Math.PI, "sineInOut"), 0]} />
//   </Stage3D>
import React, { useEffect, useMemo, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export { THREE };

// three.js prints a notice that THREE.Clock (used inside @react-three/fiber) is deprecated, once per render tab. It is
// harmless, so drop that one notice and pass every other message through.
THREE.setConsoleFunction?.((type, message, ...rest) => {
  if (type === "warn" && String(message).startsWith("THREE.Clock")) return;
  (console[type] ?? console.log)(message, ...rest);
});

/**
 * A 3D layer the size of the video, transparent around the objects (put a background behind it, or pass one).
 * camera: where the camera stands [x, y, z]; target: the point it looks at; fov: lens angle in degrees (small =
 * telephoto, flat look; 30-40 is a product-shot lens); roll: camera tilt in degrees. All can change every frame.
 * light: strength of the soft studio lighting (RoomEnvironment). toneMapping: false keeps colours exactly as given.
 */
export function Stage3D({ children, fov = 35, camera = [0, 0, 6], target = [0, 0, 0], roll = 0, light = 1, background = null, toneMapping = false }) {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} flat={!toneMapping} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} camera={{ fov, position: camera, near: 0.01, far: 1000 }}>
      <Lights intensity={light} />
      <Aim camera={camera} target={target} fov={fov} roll={roll} />
      {background ? <color attach="background" args={[background]} /> : null}
      {children}
    </ThreeCanvas>
  );
}

function Lights({ intensity }) {
  const { gl, scene } = useThree();
  useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
  }, [gl, scene]);
  scene.environmentIntensity = intensity;
  return null;
}

function Aim({ camera: pos, target, fov, roll }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.up.set(0, 1, 0);
    camera.lookAt(target[0], target[1], target[2]);
    if (roll) camera.rotateZ(THREE.MathUtils.degToRad(roll));
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, -1);
  return null;
}

const loaded = new Map();
/** Load a .glb or .gltf model from studio/public (e.g. "models/phone.glb"). The render waits until it has loaded.
 *  Returns the model's scene (an object to place with <primitive object={...} />), or null while loading. */
export function useGLB(file) {
  const [model, setModel] = useState(null);
  const [handle] = useState(() => delayRender(`3D model ${file}`));
  useEffect(() => {
    if (!loaded.has(file)) loaded.set(file, new GLTFLoader().loadAsync(staticFile(file)));
    loaded
      .get(file)
      .then((gltf) => {
        setModel(gltf.scene);
        continueRender(handle);
      })
      .catch((e) => cancelRender(new Error(`Could not load the 3D model ${file}: ${e.message}. Check the file is in studio/public and is a .glb (see references/3d.md).`)));
  }, [file, handle]);
  return model;
}

/** A model from studio/public, centred on its middle and scaled so its largest side is `size` units, then placed with
 *  position / rotation (radians) / scale like any three.js object. */
export function Model({ file, size = 2, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, onReady }) {
  const scene = useGLB(file);
  const fitted = useMemo(() => {
    if (!scene) return null;
    const obj = scene.clone(true);
    const box = new THREE.Box3().setFromObject(obj);
    const dims = box.getSize(new THREE.Vector3());
    const centre = box.getCenter(new THREE.Vector3());
    const k = size / Math.max(dims.x, dims.y, dims.z, 1e-9);
    const holder = new THREE.Group();
    obj.position.sub(centre);
    holder.add(obj);
    holder.scale.setScalar(k);
    onReady?.(obj);
    return holder;
  }, [scene, size]);
  if (!fitted) return null;
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={fitted} />
    </group>
  );
}

/** Where a 3D point lands on the video frame, in px (to line up 2D text or a measured position with a 3D object).
 *  Use inside a Stage3D child: const toScreen = useProject(); toScreen([0, 1, 0]) -> [x, y]. */
export function useProject() {
  const { camera, size } = useThree();
  return (p) => {
    const v = new THREE.Vector3(p[0], p[1], p[2]).project(camera);
    return [((v.x + 1) / 2) * size.width, ((1 - v.y) / 2) * size.height];
  };
}
