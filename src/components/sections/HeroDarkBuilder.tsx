import { Suspense, lazy } from 'react';
import { RevealOnView } from '../ui/RevealOnView';
import { Eyebrow } from '../ui/Eyebrow';
import { Pill } from '../ui/Pill';
import { InViewMount } from '../ui/InViewMount';

const DarkMascotScene = lazy(() => import('../../three/scenes/DarkMascotScene'));

export default function HeroDarkBuilder() {
  return (
    <section className="hero-dark-builder" data-theme="dark">
      <div className="overlay">
        <div>
          <RevealOnView>
            <Eyebrow>Built for designers, not coders</Eyebrow>
          </RevealOnView>
          <RevealOnView delay={0.05}>
            <h1 className="headline headline-xl" style={{ marginTop: 14 }}>
              No-Code Builder for
              <br /> WebGL <em>3D Websites</em>.
            </h1>
          </RevealOnView>
          <RevealOnView delay={0.1}>
            <p className="lede">
              A real-time editor with layers, lights, and physics. Animate everything. Hit publish.
              That's it.
            </p>
          </RevealOnView>
          <RevealOnView delay={0.16}>
            <div className="actions">
              <Pill variant="primary">Open the Editor</Pill>
              <Pill variant="secondary">See Templates →</Pill>
            </div>
          </RevealOnView>
        </div>
        <RevealOnView delay={0.2}>
          <div className="canvas-side">
            <InViewMount rootMargin="300px">
              <Suspense fallback={null}>
                <DarkMascotScene />
              </Suspense>
            </InViewMount>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}
