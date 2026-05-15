import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface FishMascotProps {
  position?: [number, number, number];
  scale?: number;
  rotation?: [number, number, number];
  color?: string;
  spotColor?: string;
  spin?: boolean;
}

/**
 * Procedural fish mascot — white koi/clownfish hybrid.
 * Body (stretched sphere), tail (cone), top fin, side fins, spots, big eyes, mouth.
 * Wrapped in Float for gentle bob.
 */
export function FishMascot({
  position = [0, 0, 0],
  scale = 1,
  rotation = [0, 0, 0],
  color = '#ffffff',
  spotColor = '#FF6B2C',
  spin = false,
}: FishMascotProps) {
  const group = useRef<THREE.Group>(null);

  const bodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.32,
        metalness: 0.08,
      }),
    [color]
  );
  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: spotColor,
        roughness: 0.4,
        metalness: 0.05,
      }),
    [spotColor]
  );
  const darkMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1416',
        roughness: 0.3,
      }),
    []
  );
  const eyeWhiteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fff',
        roughness: 0.2,
      }),
    []
  );

  useFrame((_, dt) => {
    if (!group.current) return;
    if (spin) group.current.rotation.y += dt * 0.18;
  });

  return (
    <Float speed={1.3} rotationIntensity={0.35} floatIntensity={0.65}>
      <group ref={group} position={position} rotation={rotation} scale={scale}>
        {/* Body — stretched sphere */}
        <mesh material={bodyMat} scale={[1.45, 1, 0.9]}>
          <sphereGeometry args={[1, 32, 24]} />
        </mesh>

        {/* Tail */}
        <mesh material={accentMat} position={[-1.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.7, 1.1, 12]} />
        </mesh>

        {/* Top fin */}
        <mesh material={accentMat} position={[-0.1, 0.85, 0]} rotation={[0, 0, -0.3]}>
          <coneGeometry args={[0.4, 0.85, 4, 1, false, Math.PI / 4]} />
        </mesh>

        {/* Side fins (left + right) */}
        <mesh material={accentMat} position={[0.1, -0.05, 0.7]} rotation={[Math.PI / 2, 0, 0.4]}>
          <coneGeometry args={[0.32, 0.55, 4]} />
        </mesh>
        <mesh material={accentMat} position={[0.1, -0.05, -0.7]} rotation={[-Math.PI / 2, 0, 0.4]}>
          <coneGeometry args={[0.32, 0.55, 4]} />
        </mesh>

        {/* Spots */}
        <mesh material={accentMat} position={[0.3, 0.3, 0.7]}>
          <sphereGeometry args={[0.18, 12, 12]} />
        </mesh>
        <mesh material={accentMat} position={[-0.4, 0.4, 0.5]}>
          <sphereGeometry args={[0.13, 12, 12]} />
        </mesh>
        <mesh material={accentMat} position={[0.6, -0.1, 0.55]}>
          <sphereGeometry args={[0.1, 12, 12]} />
        </mesh>

        {/* Right eye (white + pupil) */}
        <group position={[0.92, 0.18, 0.55]}>
          <mesh material={eyeWhiteMat}>
            <sphereGeometry args={[0.22, 18, 18]} />
          </mesh>
          <mesh material={darkMat} position={[0.05, 0, 0.16]}>
            <sphereGeometry args={[0.11, 16, 16]} />
          </mesh>
        </group>

        {/* Left eye */}
        <group position={[0.92, 0.18, -0.55]}>
          <mesh material={eyeWhiteMat}>
            <sphereGeometry args={[0.22, 18, 18]} />
          </mesh>
          <mesh material={darkMat} position={[0.05, 0, -0.16]}>
            <sphereGeometry args={[0.11, 16, 16]} />
          </mesh>
        </group>

        {/* Mouth — tiny torus */}
        <mesh material={accentMat} position={[1.32, -0.15, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.12, 0.05, 10, 18]} />
        </mesh>
      </group>
    </Float>
  );
}

export default FishMascot;
