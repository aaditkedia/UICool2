import { Suspense, lazy } from 'react';
import { RevealOnView } from '../ui/RevealOnView';
import { Pill } from '../ui/Pill';
import { Eyebrow } from '../ui/Eyebrow';
import { InViewMount } from '../ui/InViewMount';

const FishFloatCanvas = lazy(() => import('../../three/scenes/FishFloatScene'));

export default function CTAMagic() {
  return (
    <section className="cta-magic" data-theme="light">
      <div className="glow" />
      <div className="overlay">
        <RevealOnView>
          <Eyebrow>Ready when you are</Eyebrow>
        </RevealOnView>
        <RevealOnView delay={0.05}>
          <h2 className="headline" style={{ marginTop: 14 }}>
            Start building <em>magic</em> today.
          </h2>
        </RevealOnView>
        <RevealOnView delay={0.1}>
          <p className="lede">
            Sign up free, drop into the editor, and your first 3D site is live before your
            coffee gets cold.
          </p>
        </RevealOnView>

        <div className="fish-spot">
          <div className="canvas-wrap">
            <InViewMount rootMargin="500px">
              <Suspense fallback={null}>
                <FishFloatCanvas color="#ff8a5a" />
              </Suspense>
            </InViewMount>
          </div>
        </div>

        <RevealOnView delay={0.18}>
          <div className="actions">
            <Pill variant="primary">Start Free</Pill>
            <Pill variant="secondary">Book a Demo →</Pill>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}
