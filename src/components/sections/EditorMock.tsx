import { Suspense, lazy, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RevealOnView } from '../ui/RevealOnView';
import { Eyebrow } from '../ui/Eyebrow';
import { InViewMount } from '../ui/InViewMount';

const EditorScene = lazy(() => import('../../three/scenes/EditorScene'));

const LAYERS = [
  { name: 'Asset Library', children: ['Materials', 'Models', 'HDRIs'] },
  { name: 'Point Lights', active: true, children: ['Light · Fuchsia', 'Light · Cyan'] },
  { name: 'Sun Family' },
  { name: 'Particles' },
  { name: 'Camera Rig' },
  { name: 'Postprocessing' },
];

export default function EditorMock() {
  const [intensity, setIntensity] = useState(78);
  const [roughness, setRoughness] = useState(18);
  const [bloom, setBloom] = useState(62);
  const [color, setColor] = useState(1);

  // Subtle idle animation — drift the bloom slider gently to make panel feel alive
  useEffect(() => {
    const id = setInterval(() => {
      setBloom((b) => 55 + Math.round(Math.sin(Date.now() / 1500) * 12));
    }, 80);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="editor-mock" data-theme="dark">
      <div className="row">
        <div className="heading-row">
          <RevealOnView>
            <div>
              <Eyebrow>Made for serious play</Eyebrow>
              <h2 className="headline headline-lg" style={{ marginTop: 14 }}>
                Real <em>editor</em>. Real-time.
              </h2>
            </div>
          </RevealOnView>
          <RevealOnView delay={0.1}>
            <p className="lede">
              Layer tree on the left, scene in the center, every property on the right. It feels
              like a 3D app because it is one — only no shader code required.
            </p>
          </RevealOnView>
        </div>

        <RevealOnView delay={0.15}>
          <div className="editor-window">
            <div className="editor-titlebar">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <span className="title">peachweb — studio-aurora.peach</span>
            </div>
            <div className="editor-grid">
              {/* Left pane: layers */}
              <aside className="editor-pane">
                <h5>Scene Layers</h5>
                <ul className="layers-list">
                  {LAYERS.map((l) => (
                    <li key={l.name} className={l.active ? 'active' : ''}>
                      <span className="ico" />
                      <span>{l.name}</span>
                    </li>
                  ))}
                  {LAYERS[1].children?.map((c) => (
                    <li key={c} className="child">
                      <span className="ico" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </aside>

              {/* Center: 3D viewport */}
              <div className="editor-viewport">
                <div className="vp-toolbar">
                  <button className="active">⟲</button>
                  <button>⇄</button>
                  <button>⤡</button>
                </div>
                <div className="vp-canvas">
                  <InViewMount rootMargin="400px">
                    <Suspense fallback={null}>
                      <EditorScene />
                    </Suspense>
                  </InViewMount>
                </div>
                <div className="vp-footer">
                  <span>1280 × 800 · 60fps</span>
                  <span>Render · physical</span>
                </div>
              </div>

              {/* Right pane: properties */}
              <aside className="editor-pane">
                <h5>Properties · Light · Fuchsia</h5>
                <div className="prop-block">
                  <label>
                    Intensity <span className="val">{(intensity / 30).toFixed(2)}</span>
                  </label>
                  <input
                    className="prop-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={intensity}
                    onChange={(e) => setIntensity(+e.target.value)}
                  />
                </div>
                <div className="prop-block">
                  <label>
                    Roughness <span className="val">0.{roughness.toString().padStart(2, '0')}</span>
                  </label>
                  <input
                    className="prop-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={roughness}
                    onChange={(e) => setRoughness(+e.target.value)}
                  />
                </div>
                <div className="prop-block">
                  <label>
                    Bloom <span className="val">{(bloom / 100).toFixed(2)}</span>
                  </label>
                  <motion.input
                    className="prop-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={bloom}
                    onChange={(e) => setBloom(+e.target.value)}
                  />
                </div>
                <div className="prop-block">
                  <label>Color</label>
                  <div className="color-swatches">
                    {['#FF3DA0', '#34D6FF', '#3FE3A3', '#FF6B2C', '#ffffff'].map((c, i) => (
                      <button
                        key={c}
                        className={`color-swatch ${color === i ? 'active' : ''}`}
                        style={{ background: c }}
                        onClick={() => setColor(i)}
                      />
                    ))}
                  </div>
                </div>
                <div className="prop-block">
                  <label>
                    Position X <span className="val">+0.42</span>
                  </label>
                  <input className="prop-slider" type="range" min={0} max={100} defaultValue={62} />
                </div>
              </aside>
            </div>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}
