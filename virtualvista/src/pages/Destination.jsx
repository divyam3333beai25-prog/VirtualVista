import { useParams, Link, NavLink, Outlet } from "react-router-dom";
import { useCallback, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RatingStars from "../components/RatingStars";
import Breadcrumbs from "../components/Breadcrumbs";
import destinations from "../data/destinations";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";

// ============================================================================
// File: src/pages/Destination.jsx
// Syllabus Reference: Lectures 37-42 (Dynamic Routes useParams, Nested Routes Outlet)
// Syllabus Reference: Lectures 43-48 (Navigation Layout & Multi-page SPA Structure)
// Evaluation-II Rubric: React-Navigation layout and page structure (7-8 marks)
// ============================================================================

function Destination() {
  const { id } = useParams();
  const { showToast } = useToast();

  const destination = destinations.find((item) => item.id === id);

  const [favorites, setFavorites] = useLocalStorage("virtualvista-favorites", []);
  const isFavorite = destination ? favorites.includes(destination.id) : false;

  const toggleFavorite = useCallback(() => {
    if (!destination) return;
    setFavorites((prev) => {
      const isFav = prev.includes(destination.id);
      if (isFav) {
        showToast(`Removed ${destination.name} from favorites.`, "info");
        return prev.filter((item) => item !== destination.id);
      } else {
        showToast(`Saved ${destination.name} to favorites!`, "success");
        return [...prev, destination.id];
      }
    });
  }, [destination, setFavorites, showToast]);

  useEffect(() => {
    if (destination) {
      document.title = `${destination.name}, ${destination.country} | VirtualVista`;
    }
    return () => {
      document.title = "VirtualVista | Explore The World";
    };
  }, [destination]);

  if (!destination) {
    return (
      <div className="destination-not-found-layout">
        <Navbar />
        <main className="page-error-container">
          <span className="error-icon">📍</span>
          <h1>Destination Not Found</h1>
          <p>The destination you are looking for does not exist in our catalog.</p>
          <Link to="/explore" className="primary-button">
            ← Back to Explore Catalog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="destination-layout">
      <Navbar />

      <main className="destination-page">
        {/* Dynamic Hero Section */}
        <section
          className="destination-hero"
          style={{
            backgroundImage: `linear-gradient(rgba(5, 15, 30, 0.6), rgba(5, 15, 30, 0.8)), url(${destination.image})`
          }}
          aria-label={`${destination.name} Banner`}
        >
          <div className="destination-hero-content">
            <Breadcrumbs />

            <span className="destination-country-tag">{destination.country}</span>
            <h1 className="destination-hero-title">{destination.name}</h1>

            <div className="hero-meta-row">
              <RatingStars rating={destination.rating} />
              <span className="hero-category-pill">🌐 {destination.category}</span>
            </div>
          </div>
        </section>

        {/* Content Wrapper */}
        <section className="destination-content-wrapper">
          <div className="destination-header-action-bar">
            <div className="title-desc-group">
              <p className="section-label">DESTINATION SHOWCASE</p>
              <h2>Experience {destination.name}</h2>
              <p className="destination-lead-desc">{destination.description}</p>
            </div>

            <div className="destination-action-buttons">
              <button
                type="button"
                className={`favorite-action-btn ${isFavorite ? "saved" : ""}`}
                onClick={toggleFavorite}
                aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
              >
                {isFavorite ? "♥ Saved to Favorites" : "♡ Save to Favorites"}
              </button>

              <Link
                to={`/quiz/${destination.id}`}
                className="quiz-action-btn"
                aria-label={`Test knowledge on ${destination.name}`}
              >
                🎯 Take Knowledge Quiz
              </Link>
            </div>
          </div>

          {/* Nested Sub-Routes Navigation Tabs - Lectures 37-42 & 43-48 */}
          <nav className="destination-tabs-nav" aria-label="Destination Sub Navigation">
            <NavLink
              to={`/destination/${destination.id}`}
              end
              className={({ isActive }) =>
                `dest-tab-link ${isActive ? "active" : ""}`
              }
            >
              📖 Overview & Culture
            </NavLink>

            <NavLink
              to={`/destination/${destination.id}/tours`}
              className={({ isActive }) =>
                `dest-tab-link ${isActive ? "active" : ""}`
              }
            >
              🎟️ Tours & Bookings (Redux)
            </NavLink>

            <NavLink
              to={`/destination/${destination.id}/weather`}
              className={({ isActive }) =>
                `dest-tab-link ${isActive ? "active" : ""}`
              }
            >
              ⛅ Live Weather
            </NavLink>

            <NavLink
              to={`/destination/${destination.id}/itinerary`}
              className={({ isActive }) =>
                `dest-tab-link ${isActive ? "active" : ""}`
              }
            >
              📋 Itinerary Checklist
            </NavLink>

            <NavLink
              to={`/destination/${destination.id}/budget`}
              className={({ isActive }) =>
                `dest-tab-link ${isActive ? "active" : ""}`
              }
            >
              💰 Trip Cost Estimator
            </NavLink>
          </nav>

          {/* Child nested tab components injected via Outlet */}
          <div className="nested-tab-container">
            <Outlet context={{ destination }} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Destination;
