import { useNavTheme } from '../../lib/useNavTheme';

const LINKS = ['Pricing', 'Solutions', 'Resources', 'Showcase'];

export default function Nav() {
  const theme = useNavTheme((s) => s.theme);
  const onLight = theme === 'light';

  return (
    <div className={`nav-root ${onLight ? 'on-light' : ''}`}>
      <div className="nav-bar">
        <a className="nav-brand" href="#">
          <span className="nav-brand-glyph" />
          <span>peachweb</span>
        </a>
        <nav className="nav-pills">
          {LINKS.map((label, i) => (
            <a key={label} href="#" className={i === 0 ? 'active' : ''}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <a href="#" className="login">
            Login
          </a>
          <a href="#" className="pill primary">
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
}
