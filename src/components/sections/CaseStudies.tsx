import { motion } from 'framer-motion';
import { RevealOnView } from '../ui/RevealOnView';
import { Eyebrow } from '../ui/Eyebrow';

const CASES = [
  {
    cls: 'bmw',
    tag: 'Trusted by the Best',
    title: 'BMW M Performance · Configurator',
    body: 'A real-time chrome configurator built in two weeks. 4M visitors and a 38% lift in test-drive bookings.',
  },
  {
    cls: 'dunes',
    tag: 'Top Web Design Trend 2025',
    title: 'Drumback the Old Beats',
    body: 'Audio-reactive sand dunes that ride the rhythm of an indie label’s single drop.',
  },
  {
    cls: 'nocode',
    tag: 'Built No-Code Site of the Month',
    title: 'Studio Aurora · Brand Portal',
    body: 'A design studio’s living wordmark — every visit renders a new variation in WebGL.',
  },
];

const MARQUEE = [
  'Ecommerce',
  'Creative Studios',
  'Storytelling',
  'Music + Audio',
  'Editorial',
  'Brand Worlds',
  'Configurators',
  'Game UI',
  'Portfolios',
  'Drops',
];

export default function CaseStudies() {
  return (
    <section className="case-studies" data-theme="dark">
      <div className="row">
        <RevealOnView>
          <Eyebrow>Live in the wild</Eyebrow>
          <h2 className="headline headline-lg" style={{ marginTop: 14 }}>
            Launch your Visually Stunning
            <br /> Interactive <em>3D Website</em>.
          </h2>
        </RevealOnView>

        <div className="case-grid" style={{ marginTop: 56 }}>
          {CASES.map((c, i) => (
            <motion.article
              key={c.title}
              className="case-card"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.08 * i }}
              viewport={{ once: true, margin: '-10%' }}
              whileHover={{ y: -6 }}
            >
              <div className={`thumb ${c.cls}`}>
                <span className="thumb-tag">{c.tag}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <a className="read" href="#">
                Read more
              </a>
            </motion.article>
          ))}
        </div>

        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="chip">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
