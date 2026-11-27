import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';

const stroke = (context: CanvasRenderingContext2D, points: Array<[number, number]>, width: number, color: string) => {
  context.beginPath();
  context.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) context.lineTo(x, y);
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.strokeStyle = color;
  context.lineWidth = width;
  context.stroke();
};

const paintCharacter = (canvas: HTMLCanvasElement, frame: number, fps: number) => {
  const context = canvas.getContext('2d');
  if (!context) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  const t = frame / fps;
  const walk = interpolate(frame, [18, 36, 102, 119], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const phase = t * Math.PI * 3.1;
  const swing = Math.sin(phase) * walk;
  const liftL = Math.max(0, Math.sin(phase)) * 46 * walk;
  const liftR = Math.max(0, -Math.sin(phase)) * 46 * walk;
  const outline = '#15171c';
  const body = '#f1ede4';
  const bone = (points: Array<[number, number]>, width = 26) => {
    stroke(context, points, width + 12, outline);
    stroke(context, points, width, body);
  };

  const hip: [number, number] = [256, 690];
  const leftFoot: [number, number] = [218 + swing * 92, 920 - liftL];
  const rightFoot: [number, number] = [294 - swing * 92, 920 - liftR];
  const leftKnee: [number, number] = [236 + swing * 42, 806 - liftL * 0.42];
  const rightKnee: [number, number] = [276 - swing * 42, 806 - liftR * 0.42];

  bone([[256, 440], hip], 32);
  bone([hip, leftKnee, leftFoot], 24);
  bone([hip, rightKnee, rightFoot], 24);

  const shoulderLeft: [number, number] = [196, 475];
  const shoulderRight: [number, number] = [316, 475];
  const leftElbow: [number, number] = [162 - swing * 34, 585 + Math.abs(swing) * 12];
  const rightElbow: [number, number] = [350 + swing * 34, 585 - Math.abs(swing) * 12];
  const leftHand: [number, number] = [148 - swing * 68, 680 + Math.abs(swing) * 16];
  const rightHand: [number, number] = [364 + swing * 68, 680 - Math.abs(swing) * 16];
  bone([shoulderLeft, leftElbow, leftHand], 22);
  bone([shoulderRight, rightElbow, rightHand], 22);

  context.fillStyle = body;
  context.strokeStyle = outline;
  context.lineWidth = 24;
  context.beginPath();
  context.arc(256, 290, 90, 0, Math.PI * 2);
  context.fill();
  context.stroke();
  context.fillStyle = outline;
  context.beginPath();
  context.arc(226, 286, 9, 0, Math.PI * 2);
  context.arc(286, 286, 9, 0, Math.PI * 2);
  context.fill();
  stroke(context, [[217, 408], [256, 438], [295, 408]], 34, '#d93b30');
  stroke(context, [[256, 438], [306, 470]], 22, '#a72b27');
};

const TwoDCharacter: React.FC<{frame: number; fps: number}> = ({frame, fps}) => {
  const canvas = useMemo(() => {
    const element = document.createElement('canvas');
    element.width = 512;
    element.height = 1024;
    return element;
  }, []);
  const texture = useMemo(() => {
    const item = new THREE.CanvasTexture(canvas);
    item.colorSpace = THREE.SRGBColorSpace;
    return item;
  }, [canvas]);
  const depthMaterial = useMemo(() => new THREE.MeshDepthMaterial({
    map: texture,
    alphaTest: 0.4,
    depthPacking: THREE.RGBADepthPacking,
  }), [texture]);
  const mesh = useRef<THREE.Mesh>(null);
  const x = interpolate(frame, [0, 38, 88, 119], [-0.9, -0.85, 0.35, 0.35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  paintCharacter(canvas, frame, fps);
  texture.needsUpdate = true;

  useLayoutEffect(() => {
    if (mesh.current) mesh.current.customDepthMaterial = depthMaterial;
    return () => {
      depthMaterial.dispose();
      texture.dispose();
    };
  }, [depthMaterial, texture]);

  return (
    <mesh ref={mesh} position={[x, -0.68, 0.38]} castShadow>
      <planeGeometry args={[1.35, 2.7]} />
      <meshStandardMaterial
        map={texture}
        emissive="#ffffff"
        emissiveMap={texture}
        emissiveIntensity={0.14}
        transparent
        alphaTest={0.4}
        side={THREE.DoubleSide}
        roughness={1}
      />
    </mesh>
  );
};

const Room: React.FC<{frame: number}> = ({frame}) => {
  const doorAngle = interpolate(frame, [36, 95], [0, -0.48], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <group>
      <mesh position={[0, -2.04, -0.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 11]} />
        <meshStandardMaterial color="#242b34" roughness={0.95} />
      </mesh>
      <mesh position={[-1.4, 1, -3]} receiveShadow>
        <boxGeometry args={[5.4, 6, 0.18]} />
        <meshStandardMaterial color="#343941" roughness={0.9} />
      </mesh>
      <mesh position={[3.65, 1, -3]} receiveShadow>
        <boxGeometry args={[0.9, 6, 0.18]} />
        <meshStandardMaterial color="#343941" roughness={0.9} />
      </mesh>
      <mesh position={[2.25, 2.8, -3]} receiveShadow>
        <boxGeometry args={[1.8, 2.4, 0.18]} />
        <meshStandardMaterial color="#343941" roughness={0.9} />
      </mesh>
      <mesh position={[-4.1, 1, -0.7]} receiveShadow>
        <boxGeometry args={[0.18, 6, 4.8]} />
        <meshStandardMaterial color="#242a33" roughness={0.95} />
      </mesh>
      <mesh position={[4.1, 1, -0.7]} receiveShadow>
        <boxGeometry args={[0.18, 6, 4.8]} />
        <meshStandardMaterial color="#242a33" roughness={0.95} />
      </mesh>
      <group position={[1.35, -2, -2.82]} rotation={[0, doorAngle, 0]}>
        <mesh position={[0.92, 1.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.84, 3.6, 0.12]} />
          <meshStandardMaterial color="#503b2e" roughness={0.86} />
        </mesh>
        <mesh position={[1.58, 1.72, 0.08]} castShadow>
          <sphereGeometry args={[0.055, 12, 8]} />
          <meshStandardMaterial color="#c9a35a" metalness={0.55} roughness={0.38} />
        </mesh>
      </group>
      <mesh position={[-2.85, -1.34, -1.15]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 1.3, 1.05]} />
        <meshStandardMaterial color="#485261" roughness={0.92} />
      </mesh>
      <mesh position={[-2.85, -0.66, -1.15]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.08, 1.1]} />
        <meshStandardMaterial color="#8793a3" roughness={0.72} />
      </mesh>
      <mesh position={[-3.2, 2.2, -2.82]}>
        <sphereGeometry args={[0.11, 12, 10]} />
        <meshBasicMaterial color="#ffb46b" />
      </mesh>
      <pointLight position={[-3.2, 2.1, -2.7]} color="#ffb46b" intensity={10} distance={9} castShadow />
      <pointLight position={[3, 3, -1]} color="#e44c42" intensity={4} distance={8} castShadow />
    </group>
  );
};

export const StorySceneDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = interpolate(frame, [0, 60, 119], [0.98, 1, 1.015], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: '#11161d', color: '#f4f6fa', fontFamily: 'Arial, sans-serif', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${pulse})`}}>
        <ThreeCanvas
          width={1080}
          height={1920}
          camera={{position: [0, 1, 9], fov: 42}}
          gl={{alpha: true, antialias: true}}
          shadows
        >
          <color attach="background" args={['#11161d']} />
          <ambientLight intensity={0.55} />
          <hemisphereLight args={['#6882ad', '#17191d', 0.75]} />
          <directionalLight position={[-4, 6, 5]} intensity={1.9} castShadow />
          <Room frame={frame} />
          <TwoDCharacter frame={frame} fps={fps} />
        </ThreeCanvas>
      </div>
      <div style={{position: 'absolute', top: 110, left: 78, right: 78, textAlign: 'left'}}>
        <div style={{color: '#ffb46b', fontSize: 27, fontWeight: 800, letterSpacing: 5}}>STORY VIDEO STUDIO</div>
        <div style={{marginTop: 22, fontSize: 76, lineHeight: 0.98, fontWeight: 900, letterSpacing: -2}}>
          3D SETS<br /><span style={{color: '#ff5a4f'}}>2D CHARACTERS</span>
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 142, left: 82, right: 82, display: 'flex', justifyContent: 'space-between', color: '#cbd2dd', fontSize: 22, letterSpacing: 3}}>
        <span>FRAME-DRIVEN</span><span>1080 × 1920</span>
      </div>
    </AbsoluteFill>
  );
};