import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const Bench: React.FC<{frame: number}> = ({frame}) => {
  const lift = interpolate(frame, [0, 30, 60, 89], [0, 0.22, 0.05, 0.18], {extrapolateRight: 'clamp'});
  return (
    <group rotation={[0.12, -0.15 + lift * 0.12, 0]}>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[3.1, 0.22, 0.76]} />
        <meshStandardMaterial color="#2563EB" flatShading />
      </mesh>
      <mesh position={[-0.85, -1.16, 0]} rotation={[0, 0, -0.24]}>
        <boxGeometry args={[0.18, 1.3, 0.22]} />
        <meshStandardMaterial color="#AAB5C7" flatShading />
      </mesh>
      <mesh position={[0.8, -1.14, 0]} rotation={[0, 0, 0.22]}>
        <boxGeometry args={[0.18, 1.32, 0.22]} />
        <meshStandardMaterial color="#AAB5C7" flatShading />
      </mesh>
      <mesh position={[-1.64, -0.35, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 8]} />
        <meshStandardMaterial color="#2563EB" flatShading />
      </mesh>
      <mesh position={[1.64, -0.35, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 8]} />
        <meshStandardMaterial color="#2563EB" flatShading />
      </mesh>
    </group>
  );
};

export const Starter: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(frame, [0, 20, 45, 70, 89], [0.96, 1, 0.98, 1.02, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#0E1117', color: '#F4F6FA', fontFamily: 'Arial, sans-serif', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 42, border: '2px solid #273243'}} />
      <div style={{position: 'absolute', top: 120, left: 90, color: '#2563EB', fontSize: 28, fontWeight: 800, letterSpacing: 5}}>STORY VIDEO STUDIO</div>
      <div style={{position: 'absolute', top: 240, left: 90, right: 90, fontSize: 92, lineHeight: 0.95, fontWeight: 900, letterSpacing: -3}}>
        REMOTION<br /><span style={{color: '#2563EB'}}>+ THREE.JS</span>
      </div>
      <div style={{position: 'absolute', top: 520, left: 95, color: '#A1A8B3', fontSize: 28, letterSpacing: 2}}>LOCAL VIDEO WORKSPACE READY</div>
      <div style={{position: 'absolute', left: 40, right: 40, top: 610, height: 740, transform: `scale(${pulse})`}}>
        <ThreeCanvas width={1000} height={740} camera={{position: [0, 1.1, 8], fov: 35}} gl={{alpha: true, antialias: true}}>
          <ambientLight intensity={1.15} />
          <directionalLight position={[-4, 6, 5]} intensity={2} />
          <directionalLight position={[3, 1, 4]} intensity={0.6} color="#7EA9FF" />
          <Bench frame={frame} />
        </ThreeCanvas>
      </div>
      <div style={{position: 'absolute', bottom: 150, left: 95, right: 95, height: 6, background: '#222A36'}}>
        <div style={{width: `${Math.max(8, (frame / 89) * 100)}%`, height: '100%', background: '#2563EB'}} />
      </div>
    </AbsoluteFill>
  );
};
