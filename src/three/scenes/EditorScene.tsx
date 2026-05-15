import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, TransformControls, Edges } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function DiscoBall() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += dt * 0.18;
    mesh.current.rotation.x += dt * 0.04;
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.05, 1]} />
      <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.18} envMapIntensity={1.4} />
      <Edges color="#34D6FF" linewidth={1} threshold={1} />
    </mesh>
  );
}

function LaserProbes() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.4;
  });
  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        const x = Math.cos(a) * 2.2;
        const z = Math.sin(a) * 2.2;
        return (
          <mesh key={i} position={[x, 0, z]} rotation={[0, -a + Math.PI / 2, 0]}>
            <boxGeometry args={[1.6, 0.02, 0.02]} />
            <meshBasicMaterial color="#FF3DA0" />
          </mesh>
        );
      })}
    </group>
  );
}

function FloorGrid() {
  return (
    <gridHelper
      args={[14, 28, '#34D6FF', '#1a2a35']}
      position={[0, -1.2, 0]}
    />
  );
}

export default function EditorScene() {
  return (
    <Canvas
      camera={{ position: [3.4, 1.6, 3.4], fov: 38 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 3]} intensity={1.4} color="#fff" />
        <pointLight position={[-3, 2, -2]} intensity={1.4} color="#FF3DA0" distance={10} />
        <pointLight position={[2, -1, 3]} intensity={1.2} color="#34D6FF" distance={10} />
        <Environment preset="studio" environmentIntensity={0.6} />
        <FloorGrid />
        <LaserProbes />
        <TransformControls mode="rotate" size={0.85}>
          <DiscoBall />
        </TransformControls>
      </Suspense>
    </Canvas>
  );
}
