import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface JellyfishProps {
  position?: [number, number, number];
  scale?: number;
  color?: string;
}

const TENTACLE_COUNT = 8;

export function Jellyfish({ position = [0, 0, 0], scale = 1, color = '#ffd9ff' }: JellyfishProps) {
  const group = useRef<THREE.Group>(null);
  const start = useMemo(() => Math.random() * Math.PI * 2, []);

  const dome = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        transmission: 0.6,
        thickness: 0.6,
        roughness: 0.18,
        opacity: 0.85,
        transparent: true,
        ior: 1.3,
        clearcoat: 0.4,
        emissive: new THREE.Color(color).multiplyScalar(0.05),
      }),
    [color]
  );

  // Pre-build tentacle THREE.Line objects (avoids JSX <line> SVG-type conflict)
  const tentacles = useMemo(() => {
    const lineMat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.55,
    });
    const out: THREE.Line[] = [];
    for (let i = 0; i < TENTACLE_COUNT; i++) {
      const angle = (i / TENTACLE_COUNT) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      for (let j = 0; j < 18; j++) {
        const t = j / 17;
        pts.push(
          new THREE.Vector3(
            Math.cos(angle) * (0.35 + t * 0.15),
            -0.1 - t * 1.6,
            Math.sin(angle) * (0.35 + t * 0.15)
          )
        );
      }
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      out.push(new THREE.Line(geom, lineMat));
    }
    return out;
  }, [color]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime + start;
    group.current.position.y = position[1] + Math.sin(t * 0.6) * 0.35;
    group.current.rotation.y = Math.sin(t * 0.2) * 0.25;
    const s = 1 + Math.sin(t * 1.3) * 0.06;
    group.current.scale.set(scale * s, scale / s, scale * s);
  });

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh material={dome} position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.7, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.72, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} />
      </mesh>
      {tentacles.map((t, i) => (
        <primitive key={i} object={t} />
      ))}
    </group>
  );
}

export default Jellyfish;
