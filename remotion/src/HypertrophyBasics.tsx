import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {Audio, AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';

type Beat = {start: number; end: number; tag: string; title: string; detail: string; scene: number};

const beats: Beat[] = [
  {start: 0, end: 5, tag: 'THE MUSCLE-BUILDING PLAYBOOK', title: 'BUILD MUSCLE', detail: 'A simple plan you can repeat.', scene: 0},
  {start: 5, end: 13, tag: '01  ·  TRAIN WITH CONTROL', title: 'PICK YOUR MOVES', detail: 'Use movements you can perform well.', scene: 1},
  {start: 13, end: 21, tag: '02  ·  PROGRESS', title: 'ADD A LITTLE', detail: 'More reps or a little more weight over time.', scene: 2},
  {start: 21, end: 30, tag: '03  ·  LOAD', title: 'HEAVY ISN’T MAGIC', detail: 'Different loads can build muscle.', scene: 3},
  {start: 30, end: 39, tag: '04  ·  EFFORT', title: 'LEAVE A REP OR TWO', detail: 'Hard sets count. Failure every set isn’t required.', scene: 4},
  {start: 39, end: 51, tag: '05  ·  WEEKLY VOLUME', title: 'START AROUND 10 SETS', detail: 'A useful weekly reference per muscle—not a rule.', scene: 5},
  {start: 51, end: 54, tag: 'KEEP THE LOOP GOING', title: 'TRACK · RECOVER · REPEAT', detail: 'Consistency turns training into progress.', scene: 6},
];

const line = (ctx: CanvasRenderingContext2D, pts: Array<[number, number]>, width: number, color: string) => {
  ctx.beginPath();
  ctx.moveTo(...pts[0]);
  for (const point of pts.slice(1)) ctx.lineTo(...point);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
};

const drawLifter = (canvas: HTMLCanvasElement, frame: number, fps: number, scene: number) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const beat = beats.find((item) => item.scene === scene) ?? beats[0];
  const pulse = Math.sin(((frame / fps) - beat.start) * Math.PI * 0.9);
  const movement = (scene === 1 || scene === 2 || scene === 3 || scene === 4) ? pulse : 0;
  const ink = '#171a20'; const skin = '#f4eee4'; const red = '#ff5b4f';
  const bone = (pts: Array<[number, number]>, width = 24) => { line(ctx, pts, width + 11, ink); line(ctx, pts, width, skin); };
  const hipY = scene === 2 ? 674 + Math.max(0, movement) * 62 : 674;
  const hip: [number, number] = [258, hipY];
  const leftFoot: [number, number] = [204, 926]; const rightFoot: [number, number] = [315, 926];
  const leftKnee: [number, number] = [226, scene === 2 ? 806 + Math.max(0, movement) * 27 : 810];
  const rightKnee: [number, number] = [290, scene === 2 ? 806 + Math.max(0, movement) * 27 : 810];
  const shoulderY = scene === 2 ? 438 + Math.max(0, movement) * 68 : 438;
  const shoulders: [number, number][] = [[194, shoulderY], [322, shoulderY]];
  bone([[258, 428], hip], 33);
  bone([hip, leftKnee, leftFoot], 25); bone([hip, rightKnee, rightFoot], 25);
  let leftElbow: [number, number], rightElbow: [number, number], leftHand: [number, number], rightHand: [number, number];
  if (scene === 5 || scene === 6) {
    leftElbow = [154, 526]; rightElbow = [355, 535]; leftHand = scene === 5 ? [110, 424] : [146, 652]; rightHand = [382, 650];
  } else if (scene === 2) {
    leftElbow = [155, 578 + Math.max(0, movement) * 28]; rightElbow = [357, 578 + Math.max(0, movement) * 28];
    leftHand = [143, 666 + Math.max(0, movement) * 24]; rightHand = [370, 666 + Math.max(0, movement) * 24];
  } else if (scene === 3 || scene === 4) {
    leftElbow = [150, 514 - movement * 30]; rightElbow = [365, 514 - movement * 30];
    leftHand = [168, 478 - movement * 36]; rightHand = [348, 478 - movement * 36];
  } else {
    leftElbow = [158, 562]; rightElbow = [357, 562]; leftHand = [151, 660]; rightHand = [371, 660];
  }
  bone([shoulders[0], leftElbow, leftHand], 22); bone([shoulders[1], rightElbow, rightHand], 22);
  ctx.fillStyle = skin; ctx.strokeStyle = ink; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.arc(258, 278, 87, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(230, 276, 8, 0, Math.PI * 2); ctx.arc(286, 276, 8, 0, Math.PI * 2); ctx.fill();
  line(ctx, [[198, 415], [258, 448], [318, 415]], 44, red);
  line(ctx, [[258, 446], [315, 474]], 21, '#bd3f37');
  if (scene === 1 || scene === 2 || scene === 3 || scene === 4) {
    const db = (x: number, y: number) => {
      ctx.fillStyle = '#ffb35e'; ctx.strokeStyle = ink; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.roundRect(x - 20, y - 18, 40, 36, 8); ctx.fill(); ctx.stroke();
      ctx.fillRect(x - 4, y - 10, 8, 20);
    };
    if (scene === 1 || scene === 2) { db(leftHand[0], leftHand[1] + 17); db(rightHand[0], rightHand[1] + 17); }
  }
};

const Character: React.FC<{frame: number; fps: number; scene: number}> = ({frame, fps, scene}) => {
  const canvas = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = 1024; return c; }, []);
  const texture = useMemo(() => { const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; return t; }, [canvas]);
  const mesh = useRef<THREE.Mesh>(null);
  drawLifter(canvas, frame, fps, scene); texture.needsUpdate = true;
  useLayoutEffect(() => () => texture.dispose(), [texture]);
  const x = scene === 5 ? -1.08 : scene === 6 ? 0.18 : -0.84;
  return <mesh ref={mesh} position={[x, -0.66, 0.58]} castShadow>
    <planeGeometry args={[1.55, 3.1]} />
    <meshStandardMaterial map={texture} emissiveMap={texture} emissive="#ffffff" emissiveIntensity={0.08} transparent alphaTest={0.35} side={THREE.DoubleSide} roughness={1} />
  </mesh>;
};

const Gym: React.FC<{frame: number; scene: number}> = ({frame, scene}) => {
  const barY = scene === 3 ? -0.98 + Math.sin(frame / 19) * 0.11 : -1.53;
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);
  const wallColor = scene === 2 ? '#37333a' : scene === 3 ? '#303b49' : scene === 5 ? '#26363a' : '#303947';
  return <group>
    <mesh position={[0, -2.03, -0.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[12, 12]} /><meshStandardMaterial color="#202834" roughness={0.92} /></mesh>
    <mesh position={[0, 1.55, -3.15]} receiveShadow><boxGeometry args={[8.1, 5.3, 0.16]} /><meshStandardMaterial color={wallColor} roughness={0.92} /></mesh>
    <mesh position={[-3.88, 1.4, -1]}><boxGeometry args={[0.05, 4.6, 0.08]} /><meshBasicMaterial color="#ff6b57" /></mesh>
    <mesh position={[3.88, 1.4, -1]}><boxGeometry args={[0.05, 4.6, 0.08]} /><meshBasicMaterial color="#ffb35e" /></mesh>
    <pointLight position={[-3, 3.5, 0]} color="#ff735d" intensity={7} distance={8} />
    <pointLight position={[3, 2.5, 0]} color="#5879ff" intensity={6} distance={8} />
    {(scene === 2 || scene === 4) && <group position={[0.65, -2, -1.25]}>
      {[-0.72, 0.72].map((x) => <mesh key={x} position={[x, 2.05, 0]} castShadow><boxGeometry args={[0.11, 4.1, 0.12]} /><meshStandardMaterial color="#8694a6" metalness={0.72} roughness={0.34} /></mesh>)}
      <mesh position={[0, 3.45, 0]} castShadow><boxGeometry args={[1.55, 0.12, 0.12]} /><meshStandardMaterial color="#8694a6" metalness={0.72} roughness={0.34} /></mesh>
      <mesh position={[0, 2.64, 0.06]} castShadow><boxGeometry args={[1.62, 0.07, 0.1]} /><meshStandardMaterial color="#ffb35e" metalness={0.5} roughness={0.38} /></mesh>
    </group>}
    {(scene === 2 || scene === 3) && <group position={[-0.2, barY, -0.25]}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.045, 0.045, 2.65, 16]} /><meshStandardMaterial color="#d4d9de" metalness={0.86} roughness={0.25} /></mesh>
      {[-1.02, 1.02].map((x) => <React.Fragment key={x}>
        <mesh position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.31, 0.31, 0.15, 24]} /><meshStandardMaterial color="#e14b43" roughness={0.42} /></mesh>
        <mesh position={[x * 1.19, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.1, 24]} /><meshStandardMaterial color="#252b35" roughness={0.44} /></mesh>
      </React.Fragment>)}
    </group>}
    {(scene === 3 || scene === 4) && <group position={[1.4, -1.56, 0.35]} rotation={[0, 0, -0.12]}>
      <mesh castShadow><boxGeometry args={[1.75, 0.2, 0.62]} /><meshStandardMaterial color="#343b48" roughness={0.62} /></mesh>
      <mesh position={[-0.48, -0.26, 0]}><boxGeometry args={[0.08, 0.62, 0.08]} /><meshStandardMaterial color="#919ba8" metalness={0.7} /></mesh>
      <mesh position={[0.48, -0.26, 0]}><boxGeometry args={[0.08, 0.62, 0.08]} /><meshStandardMaterial color="#919ba8" metalness={0.7} /></mesh>
    </group>}
    {(scene === 0 || scene === 1) && [-1.95, 1.95].map((x, i) => <group key={x} position={[x, -1.72, -0.2]}>
      {[0, 1, 2].map((n) => <mesh key={n} position={[0, n * 0.34 + 0.16, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.28 - n * 0.025, 0.28 - n * 0.025, 0.13, 24]} /><meshStandardMaterial color={i ? '#6479bd' : '#d35a4f'} roughness={0.48} /></mesh>)}
    </group>)}
    <pointLight position={[0, 2.7, 1]} color="#ffb35e" intensity={1.2 + pulse} distance={5} />
  </group>;
};

const WeeklyBoard: React.FC<{visible: boolean; frame: number}> = ({visible, frame}) => {
  if (!visible) return null;
  const count = Math.min(10, Math.max(0, Math.floor((frame - 39 * 30) / 9)));
  return <group position={[1.35, 0.7, -2.93]}>
    <mesh><boxGeometry args={[2.15, 2.7, 0.12]} /><meshStandardMaterial color="#17212a" emissive="#203c3c" emissiveIntensity={0.24} roughness={0.76} /></mesh>
    {Array.from({length: 10}, (_, i) => <mesh key={i} position={[-0.72 + (i % 5) * 0.36, 0.52 - Math.floor(i / 5) * 0.63, 0.075]}>
      <boxGeometry args={[0.23, 0.28, 0.035]} /><meshStandardMaterial color={i < count ? '#ffb35e' : '#52606d'} emissive={i < count ? '#ff8c41' : '#000000'} emissiveIntensity={i < count ? 0.4 : 0} />
    </mesh>)}
    <mesh position={[0, -0.83, 0.08]}><boxGeometry args={[1.28, 0.07, 0.035]} /><meshBasicMaterial color="#f4eee4" /></mesh>
  </group>;
};

const formatBeat = (frame: number, fps: number) => beats.find((item) => frame / fps >= item.start && frame / fps < item.end) ?? beats[beats.length - 1];

export const HypertrophyBasics: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;
  const beat = formatBeat(frame, fps);
  const punch = interpolate(frame % (fps * 8), [0, 8, fps * 8 - 1], [0.985, 1, 1.015], {extrapolateRight: 'clamp'});
  const rise = interpolate(frame % (fps * 8), [0, 18, 45], [34, 0, 0], {extrapolateRight: 'clamp'});
  const cameras: Record<number, [number, number, number]> = {
    0: [0.15, 0.78, 10.5], 1: [-0.35, 0.88, 7.8], 2: [0.62, 1.02, 7.5],
    3: [-0.58, 1.1, 7.7], 4: [0.45, 0.92, 7.6], 5: [0, 0.98, 8.7], 6: [0, 0.92, 9.4],
  };
  return <AbsoluteFill style={{backgroundColor: '#111720', color: '#f7f3ea', fontFamily: 'Arial, sans-serif', overflow: 'hidden'}}>
    <Audio src={staticFile('hypertrophy-narration.wav')} />
    <div style={{position: 'absolute', inset: 0, transform: `scale(${punch})`, transition: 'none'}}>
      <ThreeCanvas width={1080} height={1920} camera={{position: cameras[beat.scene], fov: beat.scene === 0 ? 46 : 42}} gl={{alpha: true, antialias: true}} shadows>
        <color attach="background" args={['#111720']} />
        <ambientLight intensity={0.58} />
        <hemisphereLight args={['#7c94bd', '#16191e', 0.68]} />
        <directionalLight position={[-3.5, 6, 5]} intensity={2.15} castShadow />
        <Gym frame={frame} scene={beat.scene} />
        <Character frame={frame} fps={fps} scene={beat.scene} />
        <WeeklyBoard visible={beat.scene === 5} frame={frame} />
      </ThreeCanvas>
    </div>
    <AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(9,13,20,.85) 0%, rgba(9,13,20,.12) 28%, rgba(9,13,20,0) 52%, rgba(9,13,20,.24) 68%, rgba(9,13,20,.92) 100%)'}} />
    <div style={{position: 'absolute', top: 112, left: 76, right: 76}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 15, color: '#ffbd70', fontSize: 23, fontWeight: 800, letterSpacing: 4}}>
        <span style={{width: 12, height: 12, background: '#ff5b4f', borderRadius: 20, boxShadow: '0 0 18px #ff5b4f'}} /> TRAINING, SIMPLIFIED
      </div>
      <div style={{marginTop: 27, fontSize: beat.scene === 6 ? 57 : 68, lineHeight: 0.98, fontWeight: 900, letterSpacing: -2, textShadow: '0 5px 22px rgba(0,0,0,.32)'}}>{beat.title}</div>
      <div style={{marginTop: 16, color: '#d5d9df', fontSize: 27, lineHeight: 1.3, fontWeight: 500, maxWidth: 870}}>{beat.detail}</div>
    </div>
    {beat.scene === 5 && <div style={{position: 'absolute', top: 955, right: 72, width: 318, border: '1px solid rgba(255,189,112,.45)', borderRadius: 24, background: 'rgba(17,23,32,.9)', padding: '24px 26px', boxShadow: '0 16px 45px rgba(0,0,0,.25)'}}>
      <div style={{fontSize: 19, letterSpacing: 2, color: '#ffbd70', fontWeight: 800}}>WEEKLY SETS</div>
      <div style={{fontSize: 62, fontWeight: 900, marginTop: 2, color: '#fff4e3'}}>≈10</div>
      <div style={{fontSize: 21, color: '#c7ced8'}}>per muscle · use as a starting point</div>
    </div>}
    <div style={{position: 'absolute', bottom: 128, left: 78, right: 78}}>
      <div style={{height: 3, background: 'rgba(255,255,255,.18)', borderRadius: 5, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${Math.min(100, seconds / 54 * 100)}%`, background: 'linear-gradient(90deg,#ff5b4f,#ffbd70)'}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 18, fontSize: 18, letterSpacing: 2, fontWeight: 800, color: '#cbd1d9'}}>
        <span>{beat.tag}</span><span>HYPERTROPHY  /  01</span>
      </div>
    </div>
  </AbsoluteFill>;
};
