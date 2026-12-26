'use client';    

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text, Sparkles, MeshReflectorMaterial, useTexture } from '@react-three/drei';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const roomPositions: [number, number, number][] = [[0, 0, -1], [-5.5, 0, -4.5], [5.5, 0, -4.5], [-5.5, 0, 4.5], [5.5, 0, 4.5]];
const roomLabels = ['THE BEGINNING', 'OUR MEMORIES', 'LOVE UNIVERSE', 'SECRET LETTER', 'FOREVER IN ORBIT'];
const roomColors = ['#d9a2ff', '#ff9fcf', '#9bbcff', '#ffc6e8', '#c4a2ff'];

function RoyalCharacter({ type }: { type: 'prince' | 'princess' }) {
  const isPrincess = type === 'princess';
  const root = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const skin = isPrincess ? '#d99b78' : '#bd8061';
  const cloth = isPrincess ? '#8f285f' : '#263b70';
  const trim = isPrincess ? '#f5c76c' : '#e8c36f';
  const hair = isPrincess ? '#241522' : '#211a20';
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (root.current) root.current.position.y = Math.sin(t * 2.1 + (isPrincess ? 1 : 0)) * 0.025;
    if (leftArm.current) leftArm.current.rotation.z = 0.04 + Math.sin(t * 2) * 0.025;
    if (rightArm.current) rightArm.current.rotation.z = -0.04 - Math.sin(t * 2) * 0.025;
  });
  return <group ref={root}>
    {/* Shoes and royal lower silhouette */}
    <mesh position={[-0.13, 0.12, 0.02]} scale={[1, 0.42, 1.55]}><sphereGeometry args={[0.13, 20, 16]}/><meshStandardMaterial color="#21182b" metalness={0.35} roughness={0.35}/></mesh>
    <mesh position={[0.13, 0.12, 0.02]} scale={[1, 0.42, 1.55]}><sphereGeometry args={[0.13, 20, 16]}/><meshStandardMaterial color="#21182b" metalness={0.35} roughness={0.35}/></mesh>
    {isPrincess ? <>
      <mesh position={[0, 0.66, 0]} scale={[1, 1, 0.92]}><coneGeometry args={[0.57, 1.18, 48]}/><meshStandardMaterial color={cloth} roughness={0.34} metalness={0.22} /></mesh>
      <mesh position={[0, 0.67, 0.015]} scale={[1.015, 1, 0.93]}><coneGeometry args={[0.575, 1.19, 48, 1, true]}/><meshStandardMaterial color={trim} metalness={0.72} roughness={0.25} wireframe={false} side={THREE.DoubleSide}/></mesh>
      <mesh position={[0, 1.22, 0]} scale={[0.31, 0.43, 0.23]}><sphereGeometry args={[1, 32, 24]}/><meshStandardMaterial color={cloth} roughness={0.3}/></mesh>
      <mesh position={[0, 1.27, 0.205]}><octahedronGeometry args={[0.075, 1]}/><meshStandardMaterial color={trim} metalness={0.6} roughness={0.22}/></mesh>
      <mesh position={[-0.43, 0.82, -0.05]} rotation={[0,0,0.12]}><sphereGeometry args={[0.16, 24, 20]}/><meshStandardMaterial color={cloth}/></mesh>
      <mesh position={[0.43, 0.82, -0.05]} rotation={[0,0,-0.12]}><sphereGeometry args={[0.16, 24, 20]}/><meshStandardMaterial color={cloth}/></mesh>
      <mesh position={[0, 0.55, -0.18]} scale={[0.9, 0.8, 0.18]}><sphereGeometry args={[0.5, 32, 24]}/><meshStandardMaterial color="#4e183c" roughness={0.55}/></mesh>
    </> : <>
      <mesh position={[0, 0.78, 0]} scale={[0.43, 0.68, 0.29]}><capsuleGeometry args={[0.34, 0.62, 8, 24]}/><meshStandardMaterial color={cloth} roughness={0.3} metalness={0.3}/></mesh>
      <mesh position={[0, 1.04, 0.285]}><boxGeometry args={[0.11, 0.52, 0.035]}/><meshStandardMaterial color={trim} metalness={0.7} roughness={0.2}/></mesh>
      <mesh position={[0, 1.35, 0.02]} rotation={[0,0,Math.PI]}><coneGeometry args={[0.18, 0.25, 4]}/><meshStandardMaterial color="#f1e5dc" metalness={0.2}/></mesh>
      <mesh position={[0, 0.82, -0.23]} rotation={[0.08,0,0]}><coneGeometry args={[0.5, 1.15, 4]}/><meshStandardMaterial color="#171e43" roughness={0.42} side={THREE.DoubleSide}/></mesh>
      {[-0.3,0.3].map(x=><mesh key={x} position={[x,1.17,0.18]}><sphereGeometry args={[0.075,16,16]}/><meshStandardMaterial color={trim} metalness={0.8}/></mesh>)}
    </>}
    {/* Neck */}
    <mesh position={[0, 1.47, 0]}><cylinderGeometry args={[0.105,0.12,0.22,20]}/><meshStandardMaterial color={skin}/></mesh>
    {/* Face */}
    <mesh position={[0, 1.78, 0.015]} scale={[0.285,0.34,0.27]}><sphereGeometry args={[1,40,32]}/><meshStandardMaterial color={skin} roughness={0.68}/></mesh>
    {/* Ears */}
    {[-1,1].map(x=><mesh key={x} position={[x*0.28,1.78,0]} scale={[0.07,0.105,0.055]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color={skin}/></mesh>)}
    {/* Hair cap and side locks */}
    <mesh position={[0,1.98,-0.035]} scale={[0.29,0.19,0.28]}><sphereGeometry args={[1,32,20,0,Math.PI*2,0,Math.PI*0.68]}/><meshStandardMaterial color={hair} roughness={0.88}/></mesh>
    <mesh position={[-0.19,1.83,-0.04]} scale={[0.09,0.22,0.12]}><sphereGeometry args={[1,18,16]}/><meshStandardMaterial color={hair}/></mesh>
    <mesh position={[0.19,1.83,-0.04]} scale={[0.09,0.22,0.12]}><sphereGeometry args={[1,18,16]}/><meshStandardMaterial color={hair}/></mesh>
    {/* Eyes, brows and smile */}
    {[-1,1].map(x=><React.Fragment key={x}>
      <mesh position={[x*0.105,1.81,0.252]} scale={[0.045,0.027,0.018]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#fff8ef"/></mesh>
      <mesh position={[x*0.105,1.81,0.269]} scale={[0.018,0.022,0.01]}><sphereGeometry args={[1,16,12]}/><meshBasicMaterial color="#38232b"/></mesh>
      <mesh position={[x*0.105,1.87,0.245]} rotation={[0,0,x*0.12]}><boxGeometry args={[0.075,0.014,0.014]}/><meshStandardMaterial color={hair}/></mesh>
    </React.Fragment>)}
    <mesh position={[0,1.68,0.264]} scale={[0.055,0.025,0.018]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#9b514f"/></mesh>
    {/* Arms with gold cuffs */}
    <group ref={leftArm} position={[-0.37,1.22,0]}>
      <mesh position={[-0.04,-0.25,0]} rotation={[0,0,-0.18]}><capsuleGeometry args={[0.085,0.38,6,14]}/><meshStandardMaterial color={isPrincess ? skin : cloth}/></mesh>
      <mesh position={[-0.07,-0.48,0.015]}><sphereGeometry args={[0.085,16,14]}/><meshStandardMaterial color={skin}/></mesh>
      <mesh position={[-0.04,-0.1,0]}><torusGeometry args={[0.09,0.018,8,24]}/><meshStandardMaterial color={trim} metalness={0.85}/></mesh>
    </group>
    <group ref={rightArm} position={[0.37,1.22,0]}>
      <mesh position={[0.04,-0.25,0]} rotation={[0,0,0.18]}><capsuleGeometry args={[0.085,0.38,6,14]}/><meshStandardMaterial color={isPrincess ? skin : cloth}/></mesh>
      <mesh position={[0.07,-0.48,0.015]}><sphereGeometry args={[0.085,16,14]}/><meshStandardMaterial color={skin}/></mesh>
      <mesh position={[0.04,-0.1,0]}><torusGeometry args={[0.09,0.018,8,24]}/><meshStandardMaterial color={trim} metalness={0.85}/></mesh>
    </group>
    {/* Royal headpiece */}
    {isPrincess ? <>
      <mesh position={[0,2.13,0.015]}><torusGeometry args={[0.205,0.025,10,32]}/><meshStandardMaterial color={trim} metalness={0.9}/></mesh>
      {[[-0.13,2.19,0],[0,2.3,0],[0.13,2.19,0]].map((p,i)=><mesh key={i} position={p as [number,number,number]}><octahedronGeometry args={[i===1?0.075:0.05,1]}/><meshStandardMaterial color={i===1?'#ffb8e7':'#9fe7ff'} emissive={i===1?'#ff4ab8':'#3c9eff'} emissiveIntensity={1.5} metalness={0.6}/></mesh>)}
    </> : <>
      <mesh position={[0,2.11,-0.005]}><cylinderGeometry args={[0.19,0.23,0.13,5]}/><meshStandardMaterial color={trim} metalness={0.85} roughness={0.2}/></mesh>
      <mesh position={[0,2.2,0]}><coneGeometry args={[0.13,0.17,5]}/><meshStandardMaterial color={trim} metalness={0.85}/></mesh>
      <mesh position={[0,2.12,0.2]}><octahedronGeometry args={[0.055,1]}/><meshStandardMaterial color="#9fe7ff" emissive="#3c9eff" emissiveIntensity={1.5}/></mesh>
    </>}
    <pointLight position={[0,1.8,0.65]} color={isPrincess?'#ff9edb':'#8dbbff'} intensity={0.65} distance={2.8}/>
  </group>;
}

function Couple({ activeRoom, joystick }: { activeRoom: number; joystick: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const keys = useRef<Record<string, boolean>>({});
  const target = useRef(new THREE.Vector3(...roomPositions[activeRoom]));
  const cameraTarget = useRef(new THREE.Vector3());
  const clock = useRef(0);
  useEffect(() => {
    const down = (e: KeyboardEvent) => { const key = e.key.toLowerCase(); if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key)) { keys.current[key] = true; if (key.startsWith('arrow')) e.preventDefault(); } };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);
  useEffect(() => { target.current.set(...roomPositions[activeRoom]); }, [activeRoom]);
  useFrame(({ camera }, delta) => {
    if (!group.current) return;
    const k = keys.current;
    const joy = joystick.current;
    const joyMoving = Math.hypot(joy.x, joy.y) > 0.12;
    const moving = !!(k.w || k.s || k.a || k.d || k.arrowup || k.arrowdown || k.arrowleft || k.arrowright) || joyMoving;
    if (moving) {
      const speed = 3.2 * delta;
      const forward = (k.w || k.arrowup ? 1 : 0) - (k.s || k.arrowdown ? 1 : 0) - joy.y;
      const sideways = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0) + joy.x;
      group.current.position.z -= forward * speed;
      group.current.position.x += sideways * speed;
      if (Math.abs(forward) + Math.abs(sideways) > 0.1) group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, Math.atan2(sideways, -forward), 8, delta);
      group.current.position.x = THREE.MathUtils.clamp(group.current.position.x, -10, 10);
      group.current.position.z = THREE.MathUtils.clamp(group.current.position.z, -9, 9);
    } else {
      const dx = target.current.x - group.current.position.x;
      const dz = target.current.z - group.current.position.z;
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, target.current.x, 1.25, delta);
      group.current.position.z = THREE.MathUtils.damp(group.current.position.z, target.current.z, 1.25, delta);
      if (Math.abs(dx) + Math.abs(dz) > 0.025) group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, Math.atan2(dx, -dz), 2.5, delta);
    }
    const isWalking = moving || Math.hypot(target.current.x-group.current.position.x, target.current.z-group.current.position.z) > 0.12;
    clock.current += delta * (isWalking ? 8.5 : 1.8);
    const swing = isWalking ? Math.sin(clock.current) * 0.48 : Math.sin(clock.current) * 0.025;
    if (leftArm.current) leftArm.current.rotation.x = -swing * 0.7 - 0.08;
    if (rightArm.current) rightArm.current.rotation.x = swing * 0.7 - 0.08;
    if (leftLeg.current) leftLeg.current.rotation.x = swing;
    if (rightLeg.current) rightLeg.current.rotation.x = -swing;
    group.current.position.y = 0.025 + (isWalking ? Math.abs(Math.sin(clock.current*2))*0.045 : Math.sin(performance.now()*0.0015)*0.018);
    cameraTarget.current.set(group.current.position.x, 4.0, group.current.position.z + 9.2);
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-1.8 * delta));
    camera.lookAt(group.current.position.x, 1.25, group.current.position.z - 1.6);
  });
  return <group ref={group} position={[0,0,-1]}>
    {/* One female explorer: flowing burgundy gown, long hair and a delicate tiara */}
    <group position={[0,0,0]}>
      {/* gown silhouette */}
      <mesh position={[0,0.77,0]} castShadow><cylinderGeometry args={[0.19,0.62,1.18,40,1,false]}/><meshStandardMaterial color="#70264f" roughness={0.72}/></mesh>
      <mesh position={[0,1.18,0]} castShadow><capsuleGeometry args={[0.205,0.32,8,20]}/><meshStandardMaterial color="#8e315f" roughness={0.62}/></mesh>
      <mesh position={[0,1.18,0.205]}><boxGeometry args={[0.075,0.58,0.025]}/><meshStandardMaterial color="#e8c47c" metalness={0.65} roughness={0.3}/></mesh>
      {/* neck and face */}
      <mesh position={[0,1.48,0]}><cylinderGeometry args={[0.075,0.085,0.19,20]}/><meshStandardMaterial color="#d99b78"/></mesh>
      <mesh position={[0,1.76,0]} castShadow><sphereGeometry args={[0.245,32,32]}/><meshStandardMaterial color="#d99b78" roughness={0.78}/></mesh>
      {/* long dark hair and back fall */}
      <mesh position={[0,1.88,-0.085]} scale={[1.04,1.12,0.95]}><sphereGeometry args={[0.25,28,24]}/><meshStandardMaterial color="#241522" roughness={0.88}/></mesh>
      <mesh position={[0,1.48,-0.13]}><capsuleGeometry args={[0.13,0.63,8,16]}/><meshStandardMaterial color="#241522" roughness={0.9}/></mesh>
      <mesh position={[-0.205,1.66,0.03]} rotation={[0,0,-0.08]}><capsuleGeometry args={[0.045,0.38,6,10]}/><meshStandardMaterial color="#241522"/></mesh>
      <mesh position={[0.205,1.66,0.03]} rotation={[0,0,0.08]}><capsuleGeometry args={[0.045,0.38,6,10]}/><meshStandardMaterial color="#241522"/></mesh>
      {/* eyes, brows and smile */}
      {[-0.09,0.09].map((x)=><React.Fragment key={x}><mesh position={[x,1.79,0.222]}><sphereGeometry args={[0.022,12,12]}/><meshBasicMaterial color="#211521"/></mesh><mesh position={[x,1.835,0.218]}><boxGeometry args={[0.06,0.012,0.012]}/><meshBasicMaterial color="#39202d"/></mesh></React.Fragment>)}
      <mesh position={[0,1.685,0.236]}><torusGeometry args={[0.035,0.006,6,16,Math.PI]}/><meshBasicMaterial color="#8d3d52"/></mesh>
      {/* tiara */}
      <mesh position={[0,2.015,0.015]}><torusGeometry args={[0.16,0.018,8,32,Math.PI]}/><meshStandardMaterial color="#e9c77e" metalness={0.8} roughness={0.22}/></mesh>
      <mesh position={[0,2.08,0.015]}><octahedronGeometry args={[0.055,1]}/><meshStandardMaterial color="#f3d6ff" emissive="#bd7bff" emissiveIntensity={0.8}/></mesh>
      {/* arms */}
      <group ref={leftArm} position={[-0.25,1.28,0]}><mesh position={[0,-0.22,0]} rotation={[0,0,-0.12]}><capsuleGeometry args={[0.065,0.38,6,12]}/><meshStandardMaterial color="#d99b78"/></mesh><mesh position={[0,-0.47,0]}><sphereGeometry args={[0.065,12,12]}/><meshStandardMaterial color="#d99b78"/></mesh></group>
      <group ref={rightArm} position={[0.25,1.28,0]}><mesh position={[0,-0.22,0]} rotation={[0,0,0.12]}><capsuleGeometry args={[0.065,0.38,6,12]}/><meshStandardMaterial color="#d99b78"/></mesh><mesh position={[0,-0.47,0]}><sphereGeometry args={[0.065,12,12]}/><meshStandardMaterial color="#d99b78"/></mesh></group>
      {/* shoes and legs visible beneath gown hem */}
      <group ref={leftLeg} position={[-0.17,0.27,0]}><mesh position={[0,-0.06,0]}><capsuleGeometry args={[0.075,0.28,6,10]}/><meshStandardMaterial color="#e8d7e4"/></mesh><mesh position={[0,-0.22,0.08]}><boxGeometry args={[0.13,0.07,0.24]}/><meshStandardMaterial color="#d9b36d" metalness={0.4}/></mesh></group>
      <group ref={rightLeg} position={[0.17,0.27,0]}><mesh position={[0,-0.06,0]}><capsuleGeometry args={[0.075,0.28,6,10]}/><meshStandardMaterial color="#e8d7e4"/></mesh><mesh position={[0,-0.22,0.08]}><boxGeometry args={[0.13,0.07,0.24]}/><meshStandardMaterial color="#d9b36d" metalness={0.4}/></mesh></group>
      {/* waist jewellery */}
      <mesh position={[0,0.98,0.205]}><torusGeometry args={[0.19,0.018,8,40]}/><meshStandardMaterial color="#e8c47c" metalness={0.8}/></mesh>
    </group>
    <Text position={[0,2.35,0]} fontSize={0.17} color="#ffe5f5" anchorX="center">YOUR STORY</Text>
    <pointLight position={[0,2,0.5]} color="#f4b8ff" intensity={1.8} distance={4}/>
  </group>;
}

function Portal({ position, label, color, active }: { position: [number, number, number]; label: string; color: string; active: boolean }) {
  const ring = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => { if (ring.current) ring.current.rotation.z += delta * (active ? 0.28 : 0.12); if (core.current) core.current.scale.setScalar(1 + Math.sin(performance.now() * 0.0015) * (active ? 0.045 : 0.018)); });
  return <group position={position}>
    <mesh ref={ring}><torusGeometry args={[1.45, active ? 0.105 : 0.065, 20, 100]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 3.2 : 1.1} metalness={0.65} roughness={0.18}/></mesh>
    <mesh ref={core} position={[0, 0, -0.08]}><circleGeometry args={[1.34, 64]}/><meshBasicMaterial color={color} transparent opacity={active ? 0.22 : 0.09}/></mesh>
    <mesh position={[0, 0, -0.1]}><ringGeometry args={[1.1, 1.19, 64]}/><meshBasicMaterial color="#f8dfff" transparent opacity={0.7}/></mesh>
    <Text position={[0, -1.88, 0]} fontSize={0.17} color="#f8eaff" anchorX="center" letterSpacing={0.08}>{label}</Text>
    <pointLight color={color} intensity={active ? 18 : 6} distance={7}/>
    <Sparkles count={active ? 28 : 10} scale={[3.2, 3.2, 0.4]} size={2.4} speed={0.35} color={color}/>
  </group>;
}

function MemoryFrame({ src, index, total }: { src: string; index: number; total: number }) {
  const texture = useTexture(src);
  const x = (index - (total - 1) / 2) * 1.75;
  return <group position={[x - 5.5, 2.25, -8.5]}>
    <mesh><boxGeometry args={[1.48, 1.72, 0.16]}/><meshStandardMaterial color="#d7b5f2" metalness={0.72} roughness={0.22}/></mesh>
    <mesh position={[0, 0, 0.095]}><planeGeometry args={[1.3, 1.53]}/><meshBasicMaterial map={texture}/></mesh>
    <mesh position={[0, -0.99, 0.08]}><boxGeometry args={[1.3, 0.22, 0.08]}/><meshStandardMaterial color="#2a183c" emissive="#5e3979" emissiveIntensity={0.4}/></mesh>
    <Text position={[0, -1, 0.14]} fontSize={0.09} color="#ffeafa" anchorX="center">MEMORY {index + 1}</Text>
    <pointLight position={[0, 0, 0.8]} color="#e5b7ff" intensity={1.2} distance={3}/>
  </group>;
}

function Architecture() {
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 0]}><circleGeometry args={[16, 128]}/><MeshReflectorMaterial blur={[300, 80]} resolution={512} mixBlur={1} mixStrength={0.55} roughness={0.72} color="#17102b" metalness={0.45} mirror={0.35}/></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.105, 0]}><ringGeometry args={[4.8, 5.05, 128]}/><meshBasicMaterial color="#b67bff" transparent opacity={0.6}/></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}><ringGeometry args={[9.2, 9.32, 128]}/><meshBasicMaterial color="#e5a8e8" transparent opacity={0.36}/></mesh>
    {[-10, -6, 6, 10].map((x) => <group key={x} position={[x, 0, -2]}>
      <mesh position={[0, 2.2, 0]}><cylinderGeometry args={[0.13, 0.18, 4.4, 12]}/><meshStandardMaterial color="#4b3267" metalness={0.65} roughness={0.25} emissive="#27153f" emissiveIntensity={0.6}/></mesh>
      <mesh position={[0, 4.45, 0]}><torusGeometry args={[0.27, 0.055, 12, 40]}/><meshStandardMaterial color="#d9a2ff" emissive="#9b4dff" emissiveIntensity={1.8}/></mesh>
      <pointLight position={[0, 3.7, 0]} color="#a77bff" intensity={3} distance={5}/>
    </group>)}
    <gridHelper args={[32, 64, '#573b78', '#211831']} position={[0, -0.08, 0]}/>
  </>;
}

function EntranceRoom() {
  const arch = useRef<THREE.Mesh>(null);
  const heart = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (arch.current) arch.current.rotation.z += delta * 0.035;
    if (heart.current) heart.current.scale.setScalar(1 + Math.sin(performance.now() * 0.002) * 0.055);
    if (orbit.current) orbit.current.rotation.y += delta * 0.12;
  });
  return <group>
    {/* Grand arrival runway */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.045, -5.2]}>
      <planeGeometry args={[7.2, 15]}/>
      <meshStandardMaterial color="#211332" metalness={0.62} roughness={0.24} emissive="#351653" emissiveIntensity={0.35}/>
    </mesh>
    {[-1.9, 1.9].map((x) => <group key={x} position={[x, 0.02, -5.2]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.045, 14]}/><meshBasicMaterial color="#e6b7ff"/></mesh>
      {[-5.8, -3.8, -1.8, 0.2, 2.2].map((z) => <mesh key={z} position={[0, 0.025, z]}><sphereGeometry args={[0.075, 16, 16]}/><meshBasicMaterial color="#ffe6ff"/></mesh>)}
    </group>)}
    {/* Monumental portal arch */}
    <group position={[0, 3.25, -9.2]}>
      <mesh ref={arch}><torusGeometry args={[3.15, 0.16, 24, 128]}/><meshStandardMaterial color="#e8c4ff" emissive="#a34dff" emissiveIntensity={2.7} metalness={0.72} roughness={0.16}/></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[2.82, 0.035, 12, 100]}/><meshBasicMaterial color="#fff0ff" transparent opacity={0.8}/></mesh>
      <mesh ref={heart} position={[0, 0, 0.18]}><octahedronGeometry args={[0.52, 2]}/><meshStandardMaterial color="#ffb5e8" emissive="#ff55c7" emissiveIntensity={3.2} metalness={0.25} roughness={0.12}/></mesh>
      <Text position={[0, -3.75, 0]} fontSize={0.28} color="#ffe8ff" anchorX="center" letterSpacing={0.16}>WELCOME TO YOUR UNIVERSE</Text>
      <Text position={[0, -4.18, 0]} fontSize={0.14} color="#cdb5ed" anchorX="center" letterSpacing={0.12}>A LOVE STORY WRITTEN IN THE STARS</Text>
      <pointLight position={[0, 0, 1]} color="#df8cff" intensity={28} distance={12}/>
      <Sparkles count={75} scale={[7, 7, 1]} size={3} speed={0.5} color="#f3c9ff"/>
    </group>
    {/* Tall illuminated columns */}
    {[-4.25, 4.25].map((x) => <group key={x} position={[x, 0, -5.7]}>
      <mesh position={[0, 1.85, 0]}><cylinderGeometry args={[0.22, 0.34, 3.7, 24]}/><meshStandardMaterial color="#39244f" metalness={0.78} roughness={0.2}/></mesh>
      <mesh position={[0, 3.75, 0]}><cylinderGeometry args={[0.42, 0.42, 0.16, 32]}/><meshStandardMaterial color="#d9a2ff" emissive="#a34dff" emissiveIntensity={2.4}/></mesh>
      <mesh position={[0, 0.08, 0]}><cylinderGeometry args={[0.52, 0.52, 0.18, 32]}/><meshStandardMaterial color="#a66bd1" metalness={0.7} roughness={0.25}/></mesh>
      <pointLight position={[0, 3.1, 0]} color={x < 0 ? '#d58cff' : '#8daaff'} intensity={9} distance={8}/>
      <Float speed={1.2} floatIntensity={0.5}><mesh position={[0, 4.35, 0]}><icosahedronGeometry args={[0.22, 1]}/><meshStandardMaterial color="#e6c4ff" emissive="#bd72ff" emissiveIntensity={2.5}/></mesh></Float>
    </group>)}
    {/* Floating planets and orbit rings */}
    <group ref={orbit} position={[0, 5.7, -7.5]}>
      <mesh><sphereGeometry args={[0.72, 40, 40]}/><meshStandardMaterial color="#8b6bd1" emissive="#47318e" emissiveIntensity={0.9} roughness={0.32}/></mesh>
      <mesh rotation={[0.8, 0.2, 0.35]}><torusGeometry args={[1.12, 0.035, 12, 100]}/><meshBasicMaterial color="#f5c9ff"/></mesh>
      <mesh position={[1.55, 0.25, 0.2]}><sphereGeometry args={[0.19, 24, 24]}/><meshStandardMaterial color="#ffb2d8" emissive="#e75aab" emissiveIntensity={1.8}/></mesh>
      <pointLight color="#b58aff" intensity={5} distance={8}/>
    </group>
    <Float speed={0.75} rotationIntensity={0.35} floatIntensity={0.8}><mesh position={[-6.2, 4.6, -3.5]}><dodecahedronGeometry args={[0.62, 0]}/><meshStandardMaterial color="#9b82e8" emissive="#6545b9" emissiveIntensity={1.5} metalness={0.4}/></mesh></Float>
    <Float speed={0.9} rotationIntensity={0.3} floatIntensity={0.9}><mesh position={[6.1, 4.1, -8.2]}><icosahedronGeometry args={[0.48, 1]}/><meshStandardMaterial color="#e18acb" emissive="#9a3e91" emissiveIntensity={1.7}/></mesh></Float>
    {/* Small light markers along the path */}
    {Array.from({ length: 18 }, (_, i) => <Float key={i} speed={0.5 + (i % 4) * 0.18} floatIntensity={0.18}>
      <mesh position={[(i % 2 ? 1 : -1) * (2.7 + (i % 3) * 0.42), 0.5 + (i % 4) * 0.48, -1.5 - i * 0.55]}>
        <octahedronGeometry args={[0.055 + (i % 3) * 0.018, 0]}/><meshBasicMaterial color={i % 2 ? '#a9baff' : '#ffc5f0'}/>
      </mesh>
    </Float>)}
    <pointLight position={[0, 2.5, -4]} color="#d18aff" intensity={15} distance={16}/>
    <pointLight position={[0, 1.2, 1]} color="#6e73ff" intensity={8} distance={10}/>
  </group>;
}


function UploadedPhoto({ src }: { src: string }) {
  const texture = useTexture(src);
  return <mesh position={[0, 0, 0.13]}>
    <planeGeometry args={[1.72, 2.08]} />
    <meshBasicMaterial map={texture} toneMapped={false} />
  </mesh>;
}

function BeginningPhotoFrame({ x, src, number }: { x: number; src?: string; number: number }) {
  return <group position={[x, 3.05, -10.72]}>
    <mesh position={[0, 0, -0.08]}><boxGeometry args={[2.25, 2.75, 0.28]} /><meshStandardMaterial color="#4a254d" metalness={0.72} roughness={0.24} /></mesh>
    <mesh position={[0, 0, 0.08]}><boxGeometry args={[2.08, 2.58, 0.12]} /><meshStandardMaterial color="#e8c47c" metalness={0.86} roughness={0.2} /></mesh>
    <mesh position={[0, 0, 0.15]}><boxGeometry args={[1.82, 2.32, 0.06]} /><meshStandardMaterial color="#25162e" roughness={0.45} /></mesh>
    {src ? <UploadedPhoto src={src} /> : <group position={[0, 0, 0.13]}>
      <mesh><planeGeometry args={[1.72, 2.08]} /><meshBasicMaterial color={number === 1 ? '#9b648f' : '#625b9e'} /></mesh>
      <mesh position={[0, 0.2, 0.015]}><torusGeometry args={[0.38, 0.045, 10, 48]} /><meshBasicMaterial color="#ffd9f0" /></mesh>
      <mesh position={[0, 0.2, 0.02]}><sphereGeometry args={[0.19, 24, 20]} /><meshBasicMaterial color="#ffb9df" /></mesh>
      <Text position={[0, -0.62, 0.03]} fontSize={0.13} color="#fff0fa" anchorX="center">YOUR PHOTO {number}</Text>
    </group>}
    <Text position={[0, -1.55, 0.2]} fontSize={0.16} color="#ffe6bd" anchorX="center" letterSpacing={0.1}>OUR FIRST MEMORY</Text>
    <pointLight position={[0, 0, 0.7]} color="#ffb9e8" intensity={2.2} distance={4} />
  </group>;
}

function BeginningRoom({ photos }: { photos: string[] }) {
  const chandelier = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (chandelier.current) chandelier.current.rotation.y += delta * 0.08; });
  return <group>
    {/* Large enclosed gallery: 22 wide x 24 deep, with a high ceiling */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
      <planeGeometry args={[22, 24]} />
      <meshStandardMaterial color="#21152d" metalness={0.42} roughness={0.3} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.095, 0]}>
      <planeGeometry args={[19.8, 21.8]} />
      <meshStandardMaterial color="#38203e" metalness={0.28} roughness={0.34} emissive="#28112f" emissiveIntensity={0.35} />
    </mesh>
    {/* luminous floor inlay */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}><ringGeometry args={[5.8, 5.88, 96]} /><meshBasicMaterial color="#d99bda" /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.055, 0]}><ringGeometry args={[8.6, 8.68, 96]} /><meshBasicMaterial color="#8f79c9" transparent opacity={0.8} /></mesh>
    {/* side and back walls */}
    <mesh position={[-10.85, 4, 0]}><boxGeometry args={[0.3, 8, 24]} /><meshStandardMaterial color="#30203c" metalness={0.28} roughness={0.5} /></mesh>
    <mesh position={[10.85, 4, 0]}><boxGeometry args={[0.3, 8, 24]} /><meshStandardMaterial color="#30203c" metalness={0.28} roughness={0.5} /></mesh>
    <mesh position={[0, 4, -11.85]}><boxGeometry args={[22, 8, 0.35]} /><meshStandardMaterial color="#3b2446" metalness={0.3} roughness={0.46} /></mesh>
    <mesh position={[0, 7.95, 0]}><boxGeometry args={[22, 0.25, 24]} /><meshStandardMaterial color="#160f22" metalness={0.3} roughness={0.52} /></mesh>
    {/* wall panel details */}
    {[-8.8, -6.2, 6.2, 8.8].map((x) => <group key={x} position={[x, 3.8, -11.62]}>
      <mesh><boxGeometry args={[1.35, 5.8, 0.12]} /><meshStandardMaterial color="#68446d" metalness={0.55} roughness={0.3} /></mesh>
      <mesh position={[0, 0, 0.075]}><boxGeometry args={[1.12, 5.55, 0.035]} /><meshStandardMaterial color="#26182f" /></mesh>
      <pointLight position={[0, 1.5, 0.5]} color="#dba4ff" intensity={1.1} distance={3.5} />
    </group>)}
    {/* exactly two prominent framed memories */}
    <BeginningPhotoFrame x={-3.35} src={photos[0]} number={1} />
    <BeginningPhotoFrame x={3.35} src={photos[1]} number={2} />
    {/* tall side columns and warm sconces */}
    {[-9.7, 9.7].map((x) => <group key={x} position={[x, 0, -3.2]}>
      <mesh position={[0, 3.2, 0]}><cylinderGeometry args={[0.22, 0.3, 6.4, 24]} /><meshStandardMaterial color="#68436e" metalness={0.72} roughness={0.24} /></mesh>
      <mesh position={[0, 6.45, 0]}><torusGeometry args={[0.34, 0.07, 12, 40]} /><meshStandardMaterial color="#f0ce91" emissive="#d995ff" emissiveIntensity={1.4} /></mesh>
      <pointLight position={[0, 4.6, 0.5]} color="#f2aeda" intensity={5} distance={8} />
    </group>)}
    {/* floating chandelier and heart centerpiece */}
    <group ref={chandelier} position={[0, 6.65, -2.5]}>
      <mesh><torusGeometry args={[1.45, 0.055, 12, 80]} /><meshStandardMaterial color="#e9c47f" metalness={0.86} roughness={0.18} emissive="#9b5cae" emissiveIntensity={0.65} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.95, 0.035, 10, 64]} /><meshBasicMaterial color="#ffd9f2" /></mesh>
      <mesh position={[0, -0.12, 0]}><octahedronGeometry args={[0.34, 2]} /><meshStandardMaterial color="#ff9bd3" emissive="#ff4cae" emissiveIntensity={2.4} /></mesh>
      {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 1.42, -0.38, Math.sin(a) * 1.42]}><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color="#ffe7b4" emissive="#ffb7e4" emissiveIntensity={1.8} /></mesh>; })}
      <pointLight position={[0, -0.5, 0]} color="#ffb7e8" intensity={12} distance={12} />
    </group>
    <Text position={[0, 5.55, -11.55]} fontSize={0.46} color="#ffe7f5" anchorX="center" letterSpacing={0.14}>THE BEGINNING</Text>
    <Text position={[0, 5.05, -11.54]} fontSize={0.17} color="#d8b9e9" anchorX="center" letterSpacing={0.12}>EVERY FOREVER STARTS SOMEWHERE</Text>
    <pointLight position={[0, 6.5, 1]} color="#b987ff" intensity={8} distance={18} />
    <pointLight position={[-6, 3.5, 2]} color="#ff9fce" intensity={5} distance={13} />
    <pointLight position={[6, 3.5, 2]} color="#9e9aff" intensity={5} distance={13} />
    <Sparkles count={95} scale={[18, 6, 20]} size={2} speed={0.28} color="#f5d6ff" />
  </group>;
}

function World({ activeRoom, photos, joystick }: { activeRoom: number; photos: string[]; joystick: React.MutableRefObject<{ x: number; y: number }> }) {
  const visiblePhotos = useMemo(() => photos.slice(0, 5), [photos]);
  return <>
    <color attach="background" args={['#070511']}/><fog attach="fog" args={['#070511', 18, 42]}/>
    <ambientLight intensity={0.62}/><hemisphereLight args={['#b9a3ff', '#12091e', 0.8]}/>
    <pointLight position={[0, 8, 0]} intensity={38} color="#a96cff" distance={34}/><pointLight position={[-9, 4, -5]} intensity={20} color="#ff7fc7" distance={18}/><pointLight position={[9, 4, -5]} intensity={20} color="#729cff" distance={18}/>
    <Stars radius={75} depth={50} count={3600} factor={3.5} saturation={0.45} fade speed={0.45}/><Sparkles count={150} scale={[28, 12, 28]} size={2.2} speed={0.25} color="#d9c0ff"/>
    {activeRoom === 0 ? <BeginningRoom photos={visiblePhotos} /> : <>
      <Architecture/>
      {roomPositions.map((position, i) => <Portal key={roomLabels[i]} position={[position[0], 2.25, position[2] - (i === 0 ? 5.8 : 0)]} label={roomLabels[i]} color={roomColors[i]} active={activeRoom === i}/>)}
      {activeRoom === 1 && visiblePhotos.map((src, i) => <MemoryFrame key={`${i}-${src.slice(0, 24)}`} src={src} index={i} total={visiblePhotos.length}/>) }
    </>}
    {activeRoom !== 0 && <>
      <Float speed={1.1} rotationIntensity={0.45} floatIntensity={0.7}><mesh position={[-4.2, 4.1, -5]}><icosahedronGeometry args={[0.58, 1]}/><meshStandardMaterial color="#a77ad8" emissive="#673c9b" emissiveIntensity={1.6} metalness={0.5}/></mesh></Float>
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.75}><mesh position={[4.8, 3.7, 4]}><dodecahedronGeometry args={[0.55, 0]}/><meshStandardMaterial color="#d77fb5" emissive="#7b326b" emissiveIntensity={1.5}/></mesh></Float>
      <Float speed={0.8} rotationIntensity={0.25} floatIntensity={0.6}><mesh position={[0, 5.6, -9]}><octahedronGeometry args={[0.65, 0]}/><meshStandardMaterial color="#88aaff" emissive="#385aaf" emissiveIntensity={1.5}/></mesh></Float>
    </>}
    <Couple activeRoom={activeRoom} joystick={joystick}/>
  </>;
}

export default function LoveMuseumWorld({ activeRoom, photos = [] }: { activeRoom: number; photos?: string[] }) {
  const joystick = useRef({ x: 0, y: 0 });
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const updateJoystick = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const radius = rect.width * 0.34;
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const length = Math.hypot(dx, dy) || 1;
    const scale = Math.min(1, radius / length);
    const x = (dx * scale) / radius;
    const y = (dy * scale) / radius;
    joystick.current = { x, y };
    setKnob({ x: x * radius, y: y * radius });
  };
  const releaseJoystick = () => { joystick.current = { x: 0, y: 0 }; setKnob({ x: 0, y: 0 }); };
  return <div className="love-world-canvas" style={{ position: 'relative', touchAction: 'none' }}>
    <Canvas camera={{ position: [0, 4.2, 10], fov: 49 }} dpr={[1, 1.5]} shadows gl={{ antialias: true, powerPreference: 'high-performance' }}><World activeRoom={activeRoom} photos={photos} joystick={joystick}/></Canvas>
    <div aria-label="Movement joystick" style={{ position: 'absolute', left: 22, bottom: 24, width: 116, height: 116, borderRadius: 999, background: 'rgba(22,12,40,0.48)', border: '1px solid rgba(235,190,255,0.55)', boxShadow: '0 0 24px rgba(183,105,255,0.22)', display: 'grid', placeItems: 'center', touchAction: 'none', userSelect: 'none' }} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); updateJoystick(e); }} onPointerMove={(e) => { if (e.buttons > 0) updateJoystick(e); }} onPointerUp={releaseJoystick} onPointerCancel={releaseJoystick}>
      <div style={{ position: 'absolute', width: 76, height: 76, borderRadius: 999, border: '1px solid rgba(255,255,255,0.16)' }}/>
      <div style={{ width: 48, height: 48, borderRadius: 999, background: 'linear-gradient(145deg,#f4d7ff,#a76bda)', border: '2px solid rgba(255,255,255,0.8)', boxShadow: '0 3px 16px rgba(0,0,0,0.4)', transform: `translate(${knob.x}px, ${knob.y}px)`, pointerEvents: 'none' }}/>
    </div>
    <div style={{ position: 'absolute', left: 25, bottom: 8, color: '#f4dfff', fontSize: 10, letterSpacing: 1.5, textShadow: '0 1px 5px #000', pointerEvents: 'none' }}>MOVE</div>
  </div>;
}
