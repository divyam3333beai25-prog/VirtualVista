import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">
            Virtual<span>Vista</span>
          </h2>
          <p>
            Explore the world without leaving your home. Discover iconic destinations,
            live weather, interactive itineraries, and curated travel packages.
          </p>
        </div>

        <div className="footer-links-group">
          <h3>Quick Links</h3>
          <nav aria-label="Footer Navigation">
            <ul className="footer-links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/explore">Explore Catalog</Link></li>
              <li><Link to="/book-trip">Book Custom Trip</Link></li>
              <li><Link to="/cart">Trip Cart & Checkout</Link></li>
              <li><Link to="/favorites">Saved Favorites</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer-links-group">
          <h3>Explore With Us</h3>
          <ul className="footer-links-list">
            <li><span>✦ 360° virtual landmark tours</span></li>
            <li><span>✦ Live destination weather</span></li>
            <li><span>✦ Curated tours &amp; custom packages</span></li>
            <li><span>✦ VistaAI travel assistant</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} VirtualVista. All rights reserved.</p>
        <p>Explore • Learn • Experience</p>
      </div>
    </footer>
  );
}

export default Footer;
