import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FishMascot } from '../objects/FishMascot';
import { Jellyfish } from '../objects/Jellyfish';

function WaterDome() {
  const tex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 8;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#7be3ff');
    grad.addColorStop(0.4, '#1e8fc0');
    grad.addColorStop(0.78, '#0c4b75');
    grad.addColorStop(1.0, '#04243d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 8, 256);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh scale={[1, -1, 1]}>
      <sphereGeometry args={[60, 32, 24]} />
      <meshBasicMaterial map={tex} side={THREE.BackSide} />
    </mesh>
  );
}

function GodRay({ x, z, hue }: { x: number; z: number; hue: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.35 + phase;
    ref.current.rotation.z = Math.sin(t) * 0.06;
    ref.current.position.x = x + Math.sin(t * 0.4) * 0.4;
  });
  return (
    <mesh ref={ref} position={[x, 5, z]} rotation={[0, 0, 0]}>
      <coneGeometry args={[1.8, 16, 6, 1, true]} />
      <meshBasicMaterial
        color={hue}
        transparent
        opacity={0.12}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Seabed() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.5, 0]}>
      <planeGeometry args={[80, 80, 32, 32]} />
      <meshStandardMaterial color="#15384d" roughness={1} metalness={0} />
    </mesh>
  );
}

function Coral({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]}>
        <coneGeometry args={[0.18, 0.85, 8]} />
        <meshStandardMaterial color="#ff6b8a" roughness={0.6} />
      </mesh>
      <mesh position={[0.3, 0.25, 0]}>
        <coneGeometry args={[0.12, 0.55, 8]} />
        <meshStandardMaterial color="#ff9b6e" roughness={0.6} />
      </mesh>
      <mesh position={[-0.25, 0.3, 0.1]}>
        <coneGeometry args={[0.14, 0.7, 8]} />
        <meshStandardMaterial color="#9c5dff" roughness={0.6} />
      </mesh>
    </group>
  );
}

export default function UnderwaterScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.8, 7], fov: 50 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: false }}
    >
      <fog attach="fog" args={['#1f77b0', 4, 26]} />
      <color attach="background" args={['#0a3a5c']} />
      <WaterDome />
      <Seabed />

      <ambientLight intensity={0.45} color="#a0e0ff" />
      <directionalLight position={[2, 8, 4]} intensity={1.4} color="#bfecff" />
      <pointLight position={[-3, 2, 2]} intensity={1.0} color="#34d6ff" distance={10} />
      <pointLight position={[3, -1, -2]} intensity={0.7} color="#ff6b8a" distance={10} />

      {/* God rays */}
      <GodRay x={-3} z={-2} hue="#cfeffd" />
      <GodRay x={-1.2} z={0} hue="#ffffff" />
      <GodRay x={1} z={-1} hue="#cfeffd" />
      <GodRay x={2.6} z={1} hue="#ffffff" />
      <GodRay x={-2} z={2} hue="#aeddf6" />

      {/* Plankton particles */}
      <Sparkles count={300} size={2.5} scale={[18, 12, 18]} speed={0.25} color="#ffffff" />
      <Sparkles count={80} size={5} scale={[12, 8, 12]} speed={0.15} color="#aeddf6" />

      {/* Jellyfish */}
      <Jellyfish position={[-2.4, 1.2, -1.5]} scale={1.4} color="#ffd3f4" />
      <Jellyfish position={[2.6, 0.5, -2.4]} scale={1.05} color="#cdeaff" />
      <Jellyfish position={[0.8, 2.0, -4]} scale={0.85} color="#ffe1c2" />

      {/* Fish mascot */}
      <FishMascot
        position={[-0.4, -0.4, 0.5]}
        scale={1.2}
        rotation={[0, -0.4, 0.05]}
        color="#fff"
        spotColor="#ff6b2c"
      />

      {/* Coral on the seabed */}
      <Coral position={[-2.5, -4.5, 1.5]} />
      <Coral position={[2.2, -4.5, 0.8]} />
      <Coral position={[3.6, -4.5, 2.4]} />
      <Coral position={[-3.5, -4.5, 2]} />
      <Coral position={[0.5, -4.5, 2.8]} />

      <EffectComposer multisampling={0}>
        <Bloom intensity={1.0} luminanceThreshold={0.5} luminanceSmoothing={0.2} mipmapBlur />
        <ChromaticAberration
          offset={[0.0009, 0.0009] as any}
          blendFunction={BlendFunction.NORMAL}
          radialModulation={false}
          modulationOffset={0}
        />
      </EffectComposer>
    </Canvas>
  );
}
