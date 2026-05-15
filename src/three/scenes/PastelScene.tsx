import { Canvas, useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FishMascot } from '../objects/FishMascot';

function SkyDome() {
  const tex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 8;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#F2EFE5');
    grad.addColorStop(0.45, '#F2C6B4');
    grad.addColorStop(0.78, '#C9A6D6');
    grad.addColorStop(1.0, '#7F6BAA');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 8, 256);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  return (
    <mesh scale={[1, -1, 1]}>
      <sphereGeometry args={[80, 32, 24]} />
      <meshBasicMaterial map={tex} side={THREE.BackSide} />
    </mesh>
  );
}

function MountainsLayer({ z, color, height = 1, scaleX = 30 }: { z: number; color: string; height?: number; scaleX?: number }) {
  // Wavy plane silhouette
  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(scaleX, height * 4, 90, 8);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const wave = Math.sin(x * 0.35 + z * 1.7) * 0.5 + Math.cos(x * 0.62) * 0.3 + Math.sin(x * 1.1) * 0.18;
      pos.setY(i, y + (y > 0 ? wave * height : 0));
    }
    g.computeVertexNormals();
    return g;
  }, [z, height, scaleX]);

  return (
    <mesh geometry={geom} position={[0, -1.6 + height * 0.4, z]}>
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function Bubble({ start, offsetX }: { start: number; offsetX: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime + start) % 8;
    ref.current.position.y = -1 + (t / 8) * 6;
    ref.current.position.x = offsetX + Math.sin(t * 1.5) * 0.2;
    const opacity = Math.max(0, Math.sin((t / 8) * Math.PI));
    (ref.current.material as THREE.MeshPhysicalMaterial).opacity = opacity;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.18, 12, 12]} />
      <meshPhysicalMaterial
        transmission={0.9}
        thickness={0.2}
        roughness={0.15}
        ior={1.2}
        color="#ffffff"
        transparent
      />
    </mesh>
  );
}

export default function PastelScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.2, 6], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={['#F2EFE5']} />
      <SkyDome />

      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 6, 4]} intensity={1.1} color="#fff1da" />
      <directionalLight position={[-4, 2, -3]} intensity={0.4} color="#c9a6d6" />

      {/* Mountain silhouettes */}
      <MountainsLayer z={-12} color="#7F6BAA" height={1.8} scaleX={42} />
      <MountainsLayer z={-8} color="#9C82BD" height={1.4} scaleX={36} />
      <MountainsLayer z={-5} color="#C9A6D6" height={1.1} scaleX={30} />
      <MountainsLayer z={-2.5} color="#E3B7C7" height={0.7} scaleX={24} />

      {/* Sparkles */}
      <Sparkles count={120} size={3} scale={[20, 8, 20]} speed={0.4} color="#ffffff" />

      {/* Mascot fish above the water */}
      <FishMascot position={[1.2, 0.6, 1]} scale={1.05} rotation={[0, -0.4, 0]} color="#ffffff" />

      {/* Bubbles */}
      <Bubble start={0} offsetX={1.0} />
      <Bubble start={2.5} offsetX={1.3} />
      <Bubble start={4.8} offsetX={0.7} />
      <Bubble start={6.1} offsetX={1.6} />

      {/* Mirror water */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
        <planeGeometry args={[40, 40]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={1024}
          mixBlur={1}
          mixStrength={2}
          roughness={0.85}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#f2c6b4"
          metalness={0.4}
          mirror={0.5}
        />
      </mesh>

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.55} luminanceThreshold={0.55} luminanceSmoothing={0.18} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.55} />
      </EffectComposer>
    </Canvas>
  );
}
