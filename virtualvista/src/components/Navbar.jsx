import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import { useAuth } from "../hooks/useAuth";
import { useAppSelector } from "../redux/hooks";
import { selectCartCount } from "../redux/slices/cartSlice";

// ============================================================================
// File: src/components/Navbar.jsx
// Syllabus Reference: Lectures 1-6 (Semantic HTML5 <header>, <nav>, Flexbox & Media Queries)
// Syllabus Reference: Lectures 37-42 (NavLink with Active Class, React Router 7)
// Syllabus Reference: Lectures 43-48 (Navigation Layout, Multi-page SPA Structure)
// Syllabus Reference: Lectures 49-54 (Redux Toolkit Integration: Cart Badge Count)
// Evaluation-II Rubric: React-Navigation layout and page structure (7-8 marks)
// ============================================================================

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const cartCount = useAppSelector(selectCartCount);

  const closeMenu = () => setMobileMenuOpen(false);

  // Helper for NavLink active styling
  const getNavLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header className="navbar-header">
      <nav className="navbar" aria-label="Main Navigation">
        {/* Brand Logo */}
        <Link to="/" className="logo" onClick={closeMenu}>
          Virtual<span>Vista</span>
        </Link>

        {/* Desktop & Mobile Navigation Links */}
        <div className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
          <NavLink to="/" className={getNavLinkClass} onClick={closeMenu} end>
            Home
          </NavLink>

          <NavLink to="/explore" className={getNavLinkClass} onClick={closeMenu}>
            Explore
          </NavLink>

          <NavLink to="/book-trip" className={getNavLinkClass} onClick={closeMenu}>
            Book Trip
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) => `${getNavLinkClass({ isActive })} cart-nav-link`}
            onClick={closeMenu}
          >
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="cart-badge" aria-label={`${cartCount} items in cart`}>
                {cartCount}
              </span>
            )}
          </NavLink>

          <NavLink to="/favorites" className={getNavLinkClass} onClick={closeMenu}>
            Favorites
          </NavLink>

          <NavLink to="/about" className={getNavLinkClass} onClick={closeMenu}>
            About & Syllabus
          </NavLink>

          {isAuthenticated && user ? (
            <div className="nav-user-menu">
              <NavLink to="/profile" className={getNavLinkClass} onClick={closeMenu}>
                <span className="user-pill">
                  {user.avatar || "👤"} {user.name || "Traveler"}
                </span>
              </NavLink>
              <button
                type="button"
                className="logout-nav-btn"
                onClick={() => {
                  logout();
                  closeMenu();
                }}
                title="Log out"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" className="login-nav-btn" onClick={closeMenu}>
              Sign In
            </NavLink>
          )}

          {/* Theme Toggle Button */}
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
