'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text, OrbitControls } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Portal() {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => { if (ring.current) ring.current.rotation.z += delta * 0.12; });
  return <group position={[0, 1.65, -5.5]}>
    <mesh ref={ring}><torusGeometry args={[2.05, 0.12, 20, 100]}/><meshStandardMaterial color="#d8a8ff" emissive="#9b4dff" emissiveIntensity={2.2} metalness={0.6} roughness={0.2}/></mesh>
    <mesh><circleGeometry args={[1.9, 64]}/><meshBasicMaterial color="#271344" transparent opacity={0.72}/></mesh>
    <mesh position={[0,0,-0.05]}><ringGeometry args={[1.65,1.82,64]}/><meshBasicMaterial color="#ff9bd5"/></mesh>
    <Text position={[0,-2.55,0]} fontSize={0.22} color="#f3dcff" anchorX="center" letterSpacing={0.08}>OUR LITTLE UNIVERSE</Text>
  </group>;
}

function Frame({ position, rotation = 0, accent = '#ff9ed8', label = 'A MOMENT' }: {position:[number,number,number], rotation?:number, accent?:string, label?:string}) {
  return <group position={position} rotation={[0, rotation, 0]}>
    <mesh><boxGeometry args={[1.45,1.05,0.13]}/><meshStandardMaterial color="#231638" metalness={0.65} roughness={0.28}/></mesh>
    <mesh position={[0,0,0.075]}><planeGeometry args={[1.22,0.82]}/><meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.65}/></mesh>
    <Text position={[0,-0.64,0.1]} fontSize={0.105} color="#f7eaff" anchorX="center">{label}</Text>
    <mesh position={[0,0,0.1]}><ringGeometry args={[0.12,0.18,6]}/><meshBasicMaterial color="#fff0fb"/></mesh>
  </group>;
}

function Couple() {
  const group = useRef<THREE.Group>(null);
  useFrame(({clock}) => { if (group.current) group.current.position.y = 0.06 + Math.sin(clock.elapsedTime*2)*0.035; });
  return <group ref={group} position={[0,0,1.35]}>
    <group position={[-0.38,0,0]}>
      <mesh position={[0,1.13,0]}><sphereGeometry args={[0.28,24,24]}/><meshStandardMaterial color="#d9a47e"/></mesh>
      <mesh position={[0,0.62,0]}><capsuleGeometry args={[0.22,0.62,6,12]}/><meshStandardMaterial color="#d6b8ff"/></mesh>
      <mesh position={[0,1.32,-0.04]}><sphereGeometry args={[0.29,20,16,0,Math.PI*2,0,Math.PI*0.58]}/><meshStandardMaterial color="#28162d"/></mesh>
    </group>
    <group position={[0.38,0,0]}>
      <mesh position={[0,1.13,0]}><sphereGeometry args={[0.28,24,24]}/><meshStandardMaterial color="#bd886c"/></mesh>
      <mesh position={[0,0.62,0]}><capsuleGeometry args={[0.22,0.62,6,12]}/><meshStandardMaterial color="#8dc9df"/></mesh>
      <mesh position={[0,1.32,-0.04]}><sphereGeometry args={[0.29,20,16,0,Math.PI*2,0,Math.PI*0.58]}/><meshStandardMaterial color="#21192b"/></mesh>
    </group>
    <Text position={[0,1.85,0]} fontSize={0.16} color="#ffe5f5" anchorX="center">YOU + ME</Text>
  </group>;
}

function Galaxy() {
  const points = useMemo(() => {
    const arr = new Float32Array(1200 * 3);
    for (let i=0;i<1200;i++) { arr[i*3]=(Math.random()-0.5)*35; arr[i*3+1]=(Math.random()-0.5)*18; arr[i*3+2]=(Math.random()-0.5)*35; }
    return arr;
  }, []);
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[points,3]}/></bufferGeometry><pointsMaterial color="#e8d5ff" size={0.035} sizeAttenuation transparent opacity={0.85}/></points>;
}

function SceneContent() {
  return <>
    <color attach="background" args={['#090716']}/><fog attach="fog" args={['#090716', 10, 27]}/>
    <ambientLight intensity={0.8}/><pointLight position={[0,5,1]} intensity={36} color="#b77aff" distance={18}/><pointLight position={[-5,2,-3]} intensity={22} color="#ff78c8" distance={13}/><pointLight position={[5,3,-5]} intensity={18} color="#5d9fff" distance={15}/>
    <Stars radius={45} depth={25} count={1600} factor={3} saturation={0.3} fade speed={0.35}/><Galaxy/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.06,0]}><circleGeometry args={[13,80]}/><meshStandardMaterial color="#17102b" metalness={0.4} roughness={0.7}/></mesh>
    <gridHelper args={[24,32,'#53346d','#241a39']} position={[0,0,0]}/>
    <Portal/><Couple/>
    <Frame position={[-3.2,1.5,-2.6]} rotation={0.28} accent="#a66bca" label="OUR FIRST PHOTO"/><Frame position={[3.15,1.5,-2.4]} rotation={-0.28} accent="#d36a9e" label="FAVOURITE DAY"/><Frame position={[-4.2,1.4,1.2]} rotation={0.8} accent="#6b91c8" label="LITTLE MOMENTS"/><Frame position={[4.2,1.4,1.3]} rotation={-0.8} accent="#b77bca" label="ALWAYS US"/>
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}><mesh position={[-5,3,-5]}><icosahedronGeometry args={[0.65,1]}/><meshStandardMaterial color="#6f4d9d" emissive="#38205f" emissiveIntensity={1.1} roughness={0.3}/></mesh></Float>
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.7}><mesh position={[5,3,-6]}><dodecahedronGeometry args={[0.52,0]}/><meshStandardMaterial color="#a45e9b" emissive="#632d73" emissiveIntensity={1.2}/></mesh></Float>
    <OrbitControls enablePan={false} minDistance={4} maxDistance={12} maxPolarAngle={Math.PI/2.02} target={[0,1.1,-1]} />
  </>;
}

export default function MuseumScene() {
  return <div className="museum-canvas"><Canvas camera={{position:[0,3.2,9], fov:52}} dpr={[1,1.6]} gl={{antialias:true, alpha:false}}><SceneContent/></Canvas><div className="scene-hud"><span className="hud-pill">✦ LIVE 3D WORLD</span><span className="hud-pill">PREVIEW MODE</span></div><div className="scene-bottom-label">A shared universe <span>✧</span> made of memories</div></div>;
}
