import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import { useAuth } from "../hooks/useAuth";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useAppSelector } from "../redux/hooks";
import { selectCartCount, selectCartItems } from "../redux/slices/cartSlice";
import destinations from "../data/destinations";
import { useToast } from "../hooks/useToast";

// ============================================================================
// File: src/pages/Profile.jsx
// Syllabus Reference: Lectures 37-42 (Protected Routes, Route Guards)
// Syllabus Reference: Lectures 49-54 (Context API Auth & Redux Toolkit Cart State)
// ============================================================================

function Profile() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [favoriteIds] = useLocalStorage("virtualvista-favorites", []);

  const cartCount = useAppSelector(selectCartCount);
  const cartItems = useAppSelector(selectCartItems);

  const favoriteDestinations = destinations.filter((d) =>
    favoriteIds.includes(d.id)
  );

  const handleLogout = () => {
    logout();
    showToast("Signed out successfully.", "info");
    navigate("/");
  };

  return (
    <div className="profile-page-container">
      <Navbar />

      <main className="profile-main">
        <Breadcrumbs />

        <header className="page-header">
          <p className="section-label">PROTECTED TRAVELER DASHBOARD</p>
          <h1>Welcome, {user?.name}!</h1>
          <p>
            This page is protected by React Router Route Guards. Only authenticated
            users can access this dashboard.
          </p>
        </header>

        <div className="profile-grid">
          {/* User Info Card */}
          <section className="profile-card user-info-card" aria-label="User Information">
            <div className="profile-avatar-large">{user?.avatar || "👤"}</div>
            <h2>{user?.name}</h2>
            <p className="profile-email">{user?.email}</p>
            <span className="member-badge">Member since {user?.joinedDate}</span>

            <div className="profile-actions">
              <button
                type="button"
                className="logout-btn-full"
                onClick={handleLogout}
              >
                Sign Out
              </button>
            </div>
          </section>

          {/* Stats Overview */}
          <section className="profile-card stats-overview-card" aria-label="Travel Stats">
            <h3>📊 Your Virtual Tourism Activity</h3>
            <div className="profile-stats-grid">
              <div className="profile-stat-item">
                <span className="stat-big-num">{favoriteIds.length}</span>
                <span className="stat-name">Saved Favorites</span>
              </div>

              <div className="profile-stat-item">
                <span className="stat-big-num">{cartCount}</span>
                <span className="stat-name">Cart Experiences</span>
              </div>

              <div className="profile-stat-item">
                <span className="stat-big-num">{destinations.length}</span>
                <span className="stat-name">Total Destinations</span>
              </div>
            </div>

            <div className="profile-quick-links">
              <h4>Quick Navigation</h4>
              <div className="quick-links-row">
                <Link to="/explore" className="secondary-button">
                  Browse Catalog →
                </Link>
                <Link to="/cart" className="secondary-button">
                  Trip Cart ({cartCount}) →
                </Link>
                <Link to="/book-trip" className="secondary-button">
                  Book Custom Trip →
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Redux Cart Active Items Preview */}
        {cartItems.length > 0 && (
          <section className="profile-cart-preview" style={{ marginTop: "2rem" }}>
            <h3>🛒 Active Experiences in Cart ({cartItems.length})</h3>
            <div className="preview-pills">
              {cartItems.map((item) => (
                <Link key={item.id} to="/cart" className="preview-pill-link">
                  🎟️ {item.title} ({item.quantity}x) — ₹{(item.price * item.quantity).toLocaleString()} →
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Favorites Preview */}
        {favoriteDestinations.length > 0 && (
          <section className="profile-favorites-preview" style={{ marginTop: "2rem" }}>
            <h3>❤️ Your Top Saved Places</h3>
            <div className="preview-pills">
              {favoriteDestinations.map((d) => (
                <Link
                  key={d.id}
                  to={`/destination/${d.id}`}
                  className="preview-pill-link"
                >
                  📍 {d.name} ({d.country}) →
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Profile;
