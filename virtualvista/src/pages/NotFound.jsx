import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function NotFound() {
  return (
    <div className="not-found-page-container">
      <Navbar />

      <main className="not-found-main">
        <section className="not-found-card" aria-label="404 Error Card">
          <span className="not-found-code">404</span>
          <span className="not-found-emoji">🗺️</span>
          <h1>Page Lost in Transit</h1>
          <p className="not-found-desc">
            The page or destination path you requested does not exist or may have
            been moved.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="primary-button">
              🏠 Return to Homepage
            </Link>
            <Link to="/explore" className="secondary-button">
              🔍 Explore Catalog
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default NotFound;
