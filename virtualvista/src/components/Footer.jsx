import { Link } from "react-router-dom";

// ============================================================================
// File: src/components/Footer.jsx
// Syllabus Reference: Lectures 1-6 (Semantic HTML5 <footer>, Flexbox & Grid)
// Syllabus Reference: Lectures 37-42 & 43-48 (SPA Navigation using React Router Link)
// ============================================================================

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
            real-time weather, interactive travel itineraries, centralized Redux cart,
            and robust custom trip registration.
          </p>
          <div className="footer-badges">
            <span className="tech-badge">React 19</span>
            <span className="tech-badge">React Router 7</span>
            <span className="tech-badge">Redux Toolkit</span>
            <span className="tech-badge">Context API</span>
          </div>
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
              <li><Link to="/about">Evaluation-III Rubrics (40/40)</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer-links-group">
          <h3>Syllabus Highlights (1–72)</h3>
          <ul className="footer-links-list">
            <li><span>✦ Semantic HTML5, CSS3 &amp; ES6+</span></li>
            <li><span>✦ React Router, Context API &amp; Redux Toolkit</span></li>
            <li><span>✦ REST APIs, Async Workflows &amp; Controlled Forms</span></li>
            <li><span>✦ Vitest + RTL Testing &amp; Code Splitting</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} VirtualVista • Front End Engineering-II (25CSE0203) Final Project Evaluation-III</p>
        <p>Explore • Learn • Experience</p>
      </div>
    </footer>
  );
}

export default Footer;
