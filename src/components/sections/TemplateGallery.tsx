import { useState } from 'react';
import { RevealOnView } from '../ui/RevealOnView';
import { Eyebrow } from '../ui/Eyebrow';
import { Pill } from '../ui/Pill';

const THEMES = [
  { cls: 't1', label: 'Sunset' },
  { cls: 't2', label: 'Aqua' },
  { cls: 't3', label: 'Glass' },
  { cls: 't4', label: 'Rainbow' },
];

export default function TemplateGallery() {
  const [picked, setPicked] = useState<string>('t2');

  return (
    <section className="template-gallery" data-theme="dark">
      <div className="row">
        <RevealOnView>
          <Eyebrow>How it works</Eyebrow>
          <h2 className="headline headline-lg" style={{ marginTop: 14, maxWidth: '22ch' }}>
            Three steps. <em>One</em> impossibly beautiful website.
          </h2>
        </RevealOnView>

        <div className="gallery-grid" style={{ marginTop: 56 }}>
          {/* Column 1 — Tell us about Yourself */}
          <RevealOnView delay={0.05}>
            <div className="tg-col">
              <Eyebrow>Step 01</Eyebrow>
              <h3>Tell us about Yourself</h3>
              <p className="sub">A few quick questions. We'll prefill the design with your voice.</p>
              <form className="tg-form" onSubmit={(e) => e.preventDefault()}>
                <input placeholder="Brand or project name" defaultValue="Studio Aurora" />
                <input placeholder="What do you make?" defaultValue="Generative wordmarks" />
                <input placeholder="One adjective" defaultValue="Iridescent" />
                <textarea placeholder="One sentence about the vibe" defaultValue="Soft, dreamy, and a little bit weird." />
                <div className="submit-row">
                  <span className="count">4 / 4 done</span>
                  <Pill variant="primary">Continue →</Pill>
                </div>
              </form>
            </div>
          </RevealOnView>

          {/* Column 2 — Pick Your Theme */}
          <RevealOnView delay={0.12}>
            <div className="tg-col">
              <Eyebrow>Step 02</Eyebrow>
              <h3>Pick Your Theme</h3>
              <p className="sub">Each theme is a real WebGL scene — swap any time.</p>
              <div className="theme-grid">
                {THEMES.map((t) => (
                  <button
                    key={t.cls}
                    className={`theme-card ${t.cls} ${picked === t.cls ? 'selected' : ''}`}
                    onClick={() => setPicked(t.cls)}
                    aria-label={`Pick ${t.label}`}
                  >
                    <span className="swatch" />
                    <span className="label">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </RevealOnView>

          {/* Column 3 — Hit Launch (audio-visualizer) */}
          <RevealOnView delay={0.2}>
            <div className="tg-col tg-launch">
              <Eyebrow>Step 03</Eyebrow>
              <h3>Hit Launch</h3>
              <p className="sub">We render, optimize, and ship in under 90 seconds.</p>
              <div className="viz">
                <div className="viz-cylinder">
                  <span className="viz-core" />
                </div>
              </div>
              <p className="quote">
                Design meets <em>intelligence</em> in 3D space.
              </p>
              <div className="footer-row">
                <span style={{ fontSize: 11.5, opacity: 0.55 }}>render · 84% complete</span>
                <Pill variant="primary">Launch site</Pill>
              </div>
            </div>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}
