import { Canvas } from '@react-three/fiber';
import { FishMascot } from '../objects/FishMascot';

export default function FishFloatScene({ color = '#ffffff' }: { color?: string }) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 4.5], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} color="#fff" />
      <directionalLight position={[-3, 1, 2]} intensity={0.45} color="#ffb89a" />
      <FishMascot
        position={[0, 0, 0]}
        scale={1.2}
        rotation={[0, -0.5, 0.05]}
        color={color}
        spotColor="#ff3da0"
      />
    </Canvas>
  );
}
