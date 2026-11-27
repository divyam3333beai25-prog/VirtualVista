import { useCallback } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DestinationCard from "../components/DestinationCard";
import Breadcrumbs from "../components/Breadcrumbs";
import destinations from "../data/destinations";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";

// ============================================================================
// File: src/pages/Favorites.jsx
// Syllabus Reference: Lectures 13-18 (Browser Storage & localStorage)
// Syllabus Reference: Lectures 31-36 (Custom Hook useLocalStorage, useCallback)
// Syllabus Reference: Lectures 43-48 (Breadcrumbs & Multi-page SPA Navigation)
// ============================================================================

function Favorites() {
  const [favoriteIds, setFavoriteIds] = useLocalStorage("virtualvista-favorites", []);
  const { showToast } = useToast();

  const favoriteDestinations = destinations.filter((item) =>
    favoriteIds.includes(item.id)
  );

  const handleRemoveFavorite = useCallback(
    (id) => {
      const dest = destinations.find((d) => d.id === id);
      setFavoriteIds((prev) => prev.filter((favId) => favId !== id));
      showToast(`Removed ${dest?.name || "place"} from favorites.`, "info");
    },
    [setFavoriteIds, showToast]
  );

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all your saved favorites?")) {
      setFavoriteIds([]);
      showToast("All favorites cleared.", "info");
    }
  };

  return (
    <div className="favorites-container">
      <Navbar />

      <main className="explore-page">
        <Breadcrumbs />

        <header className="page-header">
          <p className="section-label">YOUR PERSONAL COLLECTION</p>
          <h1>Saved Destinations ❤️</h1>
          <p>
            Review and organize the destinations you have saved for your future journeys.
          </p>
        </header>

        {favoriteDestinations.length > 0 ? (
          <>
            <div className="favorites-actions-bar">
              <span>
                <strong>{favoriteDestinations.length}</strong> saved destination
                {favoriteDestinations.length !== 1 ? "s" : ""}
              </span>
              <button
                type="button"
                className="clear-favorites-btn"
                onClick={handleClearAll}
              >
                Clear All Favorites
              </button>
            </div>

            <section className="destination-grid" aria-label="Favorite destinations">
              {favoriteDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  isFavorite={true}
                  onToggleFavorite={handleRemoveFavorite}
                />
              ))}
            </section>
          </>
        ) : (
          <section className="empty-favorites" aria-label="No favorites">
            <div className="empty-icon">🤍</div>
            <h2>No favorites saved yet</h2>
            <p>
              Explore our world destinations and click the heart icon on any place
              you'd love to visit!
            </p>
            <Link to="/explore" className="primary-button">
              Explore Destinations Now →
            </Link>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Favorites;
