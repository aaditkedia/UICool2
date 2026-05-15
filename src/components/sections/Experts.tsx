import { RevealOnView } from '../ui/RevealOnView';
import { Eyebrow } from '../ui/Eyebrow';
import { Pill } from '../ui/Pill';

const PANELS = [
  { cls: 'p1', tag: 'Racing', title: 'BMW M Series' },
  { cls: 'p2', tag: 'Audio', title: 'Soundwave' },
  { cls: 'p3', tag: 'Fashion', title: 'Aurora Drop' },
  { cls: 'p4', tag: 'Studio', title: 'Concrete Form' },
  { cls: 'p5', tag: 'Light', title: 'Glass Cube' },
  { cls: 'p6', tag: 'Editorial', title: 'Index 01' },
];

export default function Experts() {
  return (
    <section className="experts" data-theme="dark">
      <div className="row">
        <RevealOnView>
          <Eyebrow>Award-winning craft</Eyebrow>
          <h2 className="headline headline-lg" style={{ marginTop: 14 }}>
            Get your 3D Website
            <br /> with our <em>Experts</em>.
          </h2>
          <p className="lede">
            Need something bespoke? Our in-house WebGL designers build, animate, and ship
            on-brand 3D experiences in under three weeks — and you keep editing it.
          </p>
          <div className="actions">
            <Pill variant="primary">Talk to an Expert</Pill>
            <Pill variant="secondary">See the Work →</Pill>
          </div>
        </RevealOnView>

        <RevealOnView delay={0.15}>
          <div className="panel-stack-3d" aria-hidden="true">
            <div className="panel-deck">
              {PANELS.map((p) => (
                <div key={p.cls} className={`panel ${p.cls}`}>
                  <div className="panel-face" />
                  <div className="panel-overlay">
                    <span className="top">{p.tag}</span>
                    <span className="bot">{p.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}
