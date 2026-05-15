import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { FishMascot } from '../objects/FishMascot';

export default function DarkMascotScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 5], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.18} />
      {/* Fuchsia rim */}
      <pointLight position={[4, 2, 3]} intensity={2.4} color="#FF3DA0" distance={14} />
      {/* Cyan rim */}
      <pointLight position={[-4, 1, -1]} intensity={2.2} color="#34D6FF" distance={14} />
      {/* Soft fill */}
      <directionalLight position={[0, 3, 5]} intensity={0.6} color="#ffffff" />

      <FishMascot
        position={[0, 0, 0]}
        scale={1.6}
        rotation={[0, -0.6, 0.04]}
        color="#ffffff"
        spotColor="#FF3DA0"
        spin
      />

      <EffectComposer multisampling={0}>
        <Bloom intensity={1.1} luminanceThreshold={0.55} luminanceSmoothing={0.2} mipmapBlur />
        <ChromaticAberration offset={[0.0007, 0.0007] as any} blendFunction={BlendFunction.NORMAL} radialModulation={false} modulationOffset={0} />
      </EffectComposer>
    </Canvas>
  );
}
