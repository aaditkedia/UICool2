import { Suspense, lazy, useMemo } from 'react';
import { RevealOnView } from '../ui/RevealOnView';
import { Eyebrow } from '../ui/Eyebrow';
import { Pill } from '../ui/Pill';
import { InViewMount } from '../ui/InViewMount';

const UnderwaterScene = lazy(() => import('../../three/scenes/UnderwaterScene'));

function Bubbles({ count = 22 }: { count?: number }) {
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = 8 + Math.random() * 28;
        return {
          key: i,
          left: `${Math.random() * 98}%`,
          width: `${size}px`,
          height: `${size}px`,
          delay: `${Math.random() * 18}s`,
          duration: `${14 + Math.random() * 14}s`,
        };
      }),
    [count]
  );
  return (
    <div className="bubbles-uw" aria-hidden="true">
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

export default function Underwater() {
  return (
    <section className="underwater" data-theme="dark">
      <div className="canvas-wrap">
        <InViewMount rootMargin="600px" fallback={<div style={{ inset: 0, position: 'absolute', background: 'linear-gradient(180deg,#0a3a5c,#04243d)' }} />}>
          <Suspense fallback={<div style={{ inset: 0, position: 'absolute', background: 'linear-gradient(180deg,#0a3a5c,#04243d)' }} />}>
            <UnderwaterScene />
          </Suspense>
        </InViewMount>
      </div>
      <div className="god-rays" />
      <Bubbles />
      <div className="overlay">
        <RevealOnView>
          <Eyebrow>An entire world. In a browser.</Eyebrow>
        </RevealOnView>
        <RevealOnView delay={0.05}>
          <h2 className="headline headline-xl" style={{ marginTop: 14 }}>
            Build worlds, not pages.
            <br />
            Welcome to <em>3D space</em>.
          </h2>
        </RevealOnView>
        <RevealOnView delay={0.1}>
          <p className="lede">
            Drop a scene. Add light. Add life. Your users will scroll, swim, and stay 4× longer
            than they would on a flat page.
          </p>
        </RevealOnView>
        <RevealOnView delay={0.18}>
          <div className="actions">
            <Pill variant="primary">Start Building</Pill>
            <Pill variant="secondary">Watch the Reel →</Pill>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}
