import { Suspense, lazy, useMemo } from 'react';
import { RevealOnView } from '../ui/RevealOnView';
import { Eyebrow } from '../ui/Eyebrow';
import { Pill } from '../ui/Pill';
import { InViewMount } from '../ui/InViewMount';

const PastelScene = lazy(() => import('../../three/scenes/PastelScene'));

function CSSBubbles({ count = 14 }: { count?: number }) {
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = 12 + Math.random() * 22;
        return {
          left: `${Math.random() * 96}%`,
          width: `${size}px`,
          height: `${size}px`,
          delay: `${Math.random() * 12}s`,
          duration: `${12 + Math.random() * 10}s`,
          key: i,
        };
      }),
    [count]
  );
  return (
    <div className="bubbles" aria-hidden="true">
      {bubbles.map((b) => (
        <span
          key={b.key}
          className="bubble"
          style={{
            left: b.left,
            width: b.width,
            height: b.height,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}
    </div>
  );
}

export default function HeroPastel() {
  return (
    <section className="hero-pastel" data-theme="light">
      <div className="canvas-wrap">
        <InViewMount rootMargin="400px" fallback={<div style={{ inset: 0, position: 'absolute', background: 'linear-gradient(180deg,#F2EFE5 0%,#F2C6B4 50%,#C9A6D6 100%)' }} />}>
          <Suspense fallback={<div style={{ inset: 0, position: 'absolute', background: 'linear-gradient(180deg,#F2EFE5,#C9A6D6)' }} />}>
            <PastelScene />
          </Suspense>
        </InViewMount>
      </div>
      <CSSBubbles />
      <div className="overlay">
        <RevealOnView>
          <Eyebrow>peachweb · No-Code WebGL</Eyebrow>
        </RevealOnView>
        <div className="copy">
          <RevealOnView delay={0.05}>
            <h1 className="headline headline-xl">
              3D <em>Websites</em>
              <br /> in Minutes
            </h1>
          </RevealOnView>
          <RevealOnView delay={0.1}>
            <p className="lede">
              The no-code builder for award-winning interactive 3D websites. Drag, drop, ship —
              your visitors will think you hired a studio.
            </p>
          </RevealOnView>
          <RevealOnView delay={0.16}>
            <div className="actions">
              <Pill variant="primary">Start Free</Pill>
              <Pill variant="secondary">Watch the Demo →</Pill>
            </div>
          </RevealOnView>
        </div>
      </div>
      <RevealOnView delay={0.3}>
        <div className="badge-card">
          <div className="tag">Built No-Code Site of the Month</div>
          <p className="title">Drumback the Old Beats</p>
        </div>
      </RevealOnView>
    </section>
  );
}
