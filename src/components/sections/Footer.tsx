export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <span className="nav-brand-glyph" />
            peachweb
          </div>
          <p className="footer-brand-copy">
            The no-code WebGL builder for 3D websites. Launch beautifully strange interactive
            worlds in minutes — no shader code required.
          </p>
        </div>
        <div className="footer-col">
          <h4>Product</h4>
          <a href="#">Editor</a>
          <a href="#">Templates</a>
          <a href="#">Pricing</a>
          <a href="#">Changelog</a>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-col">
          <h4>Resources</h4>
          <a href="#">Docs</a>
          <a href="#">Community</a>
          <a href="#">Showcase</a>
          <a href="#">Status</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} peachweb. All rights reserved.</span>
        <span>Made with WebGL · Manrope · Instrument Serif</span>
      </div>
    </footer>
  );
}
