'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text } from '@react-three/drei';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const roomPositions: [number, number, number][] = [[0, 0, 0], [-5, 0, -5], [5, 0, -5], [-5, 0, 5], [5, 0, 5]];

function Couple({ activeRoom }: { activeRoom: number }) {
  const group = useRef<THREE.Group>(null);
  const keys = useRef<Record<string, boolean>>({});
  const target = useRef(new THREE.Vector3(0, 0, 1));
  const cameraTarget = useRef(new THREE.Vector3());

  useEffect(() => {
    const down = (e: KeyboardEvent) => { if (['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) { keys.current[e.key.toLowerCase()] = true; } };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  useEffect(() => { target.current.set(...roomPositions[activeRoom]); }, [activeRoom]);

  useFrame(({ camera }, delta) => {
    if (!group.current) return;
    const k = keys.current;
    const moving = k.w || k.s || k.a || k.d || k.arrowup || k.arrowdown || k.arrowleft || k.arrowright;
    if (moving) {
      const speed = 3.2 * delta;
      if (k.w || k.arrowup) group.current.position.z -= speed;
      if (k.s || k.arrowdown) group.current.position.z += speed;
      if (k.a || k.arrowleft) group.current.position.x -= speed;
      if (k.d || k.arrowright) group.current.position.x += speed;
      group.current.position.x = THREE.MathUtils.clamp(group.current.position.x, -9, 9);
      group.current.position.z = THREE.MathUtils.clamp(group.current.position.z, -9, 9);
    } else {
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, target.current.x, 1.2, delta);
      group.current.position.z = THREE.MathUtils.damp(group.current.position.z, target.current.z, 1.2, delta);
    }
    group.current.position.y = 0.05 + Math.sin(performance.now() * 0.002) * 0.035;
    cameraTarget.current.set(group.current.position.x, 2.9, group.current.position.z + 7.8);
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-2.2 * delta));
    camera.lookAt(group.current.position.x, 1.1, group.current.position.z - 1.5);
  });

  return <group ref={group} position={[0, 0, 1]}>
    <group position={[-0.42, 0, 0]}>
      <mesh position={[0, 1.45, 0]}><sphereGeometry args={[0.28, 24, 24]}/><meshStandardMaterial color="#d9a47e" roughness={0.75}/></mesh>
      <mesh position={[0, 0.88, 0]}><capsuleGeometry args={[0.25, 0.75, 6, 12]}/><meshStandardMaterial color="#d6b8ff"/></mesh>
      <mesh position={[0, 1.62, -0.04]}><sphereGeometry args={[0.29, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]}/><meshStandardMaterial color="#28162d"/></mesh>
    </group>
    <group position={[0.42, 0, 0]}>
      <mesh position={[0, 1.45, 0]}><sphereGeometry args={[0.28, 24, 24]}/><meshStandardMaterial color="#bd886c" roughness={0.75}/></mesh>
      <mesh position={[0, 0.88, 0]}><capsuleGeometry args={[0.25, 0.75, 6, 12]}/><meshStandardMaterial color="#8dc9df"/></mesh>
      <mesh position={[0, 1.62, -0.04]}><sphereGeometry args={[0.29, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]}/><meshStandardMaterial color="#21192b"/></mesh>
    </group>
    <Text position={[0, 2.15, 0]} fontSize={0.22} color="#ffe5f5" anchorX="center">YOU + ME</Text>
  </group>;
}

function Portal({ position, label, color }: { position: [number, number, number]; label: string; color: string }) {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => { if (ring.current) ring.current.rotation.z += delta * 0.16; });
  return <group position={position}>
    <mesh ref={ring}><torusGeometry args={[1.25, 0.09, 16, 80]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} metalness={0.5}/></mesh>
    <mesh position={[0, 0, -0.06]}><circleGeometry args={[1.17, 48]}/><meshBasicMaterial color="#25143c" transparent opacity={0.75}/></mesh>
    <Text position={[0, -1.65, 0]} fontSize={0.19} color="#f5e4ff" anchorX="center">{label}</Text>
    <pointLight color={color} intensity={9} distance={5}/>
  </group>;
}

function World({ activeRoom }: { activeRoom: number }) {
  return <>
    <color attach="background" args={['#080612']}/><fog attach="fog" args={['#080612', 13, 32]}/>
    <ambientLight intensity={0.8}/><pointLight position={[0, 8, 0]} intensity={25} color="#b77aff" distance={30}/>
    <Stars radius={70} depth={45} count={2600} factor={3} saturation={0.35} fade speed={0.4}/>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]}><circleGeometry args={[14, 96]}/><meshStandardMaterial color="#17102b" metalness={0.45} roughness={0.72}/></mesh>
    <gridHelper args={[28, 42, '#68428b', '#241934']} position={[0, 0, 0]}/>
    <Portal position={[0, 1.9, -7]} label="THE BEGINNING" color="#c58aff"/>
    <Portal position={[-7, 1.9, -3]} label="OUR MEMORIES" color="#ff9ed8"/>
    <Portal position={[7, 1.9, -3]} label="LOVE UNIVERSE" color="#9eafff"/>
    <Portal position={[-7, 1.9, 5]} label="SECRET LETTER" color="#ffc1e7"/>
    <Portal position={[7, 1.9, 5]} label="FOREVER" color="#b58cff"/>
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.5}><mesh position={[-4, 3.4, -5]}><icosahedronGeometry args={[0.55, 1]}/><meshStandardMaterial color="#9a6ac8" emissive="#512879" emissiveIntensity={1.2}/></mesh></Float>
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}><mesh position={[4, 3.2, 4]}><dodecahedronGeometry args={[0.5, 0]}/><meshStandardMaterial color="#d36a9e" emissive="#632d73" emissiveIntensity={1.2}/></mesh></Float>
    <Couple activeRoom={activeRoom}/>
  </>;
}

export default function LoveMuseumWorld({ activeRoom }: { activeRoom: number }) {
  return <div className="love-world-canvas"><Canvas camera={{ position: [0, 3, 9], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: true }}><World activeRoom={activeRoom}/></Canvas></div>;
}
