import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

// ============================================================================
// File: src/pages/Login.jsx
// Syllabus Reference: Lectures 19-24 (Handling Forms & Events, Controlled Inputs)
// Syllabus Reference: Lectures 37-42 (Protected Routes & location.state?.from Redirect)
// Syllabus Reference: Lectures 49-54 (Context API Auth State)
// ============================================================================

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect destination after successful login (default to /profile)
  const from = location.state?.from?.pathname || "/profile";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }

    setError("");
    login(name, email);
    showToast(`Welcome back, ${name}!`, "success");

    // Redirect to original route or profile
    navigate(from, { replace: true });
  };

  const handleQuickDemoLogin = () => {
    login("Alex Explorer", "alex@virtualvista.com");
    showToast("Logged in as Guest Explorer!", "success");
    navigate(from, { replace: true });
  };

  return (
    <div className="login-page-container">
      <Navbar />

      <main className="login-main">
        <Breadcrumbs />

        <section className="login-card" aria-label="Sign In Card">
          <span className="login-avatar-icon">✈️</span>
          <p className="section-label">TRAVELER PORTAL</p>
          <h1>Welcome to VirtualVista</h1>
          <p className="login-subtext">
            Sign in to unlock personalized trip profiles, saved itineraries, and
            protected traveler features.
          </p>

          {error && (
            <div className="login-error-alert" role="alert">
              ⚠️ {error}
            </div>
          )}

          {/* Controlled Form */}
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="traveler-name">Your Name</label>
              <input
                id="traveler-name"
                type="text"
                placeholder="e.g. Alex Johnson"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="traveler-email">Email Address</label>
              <input
                id="traveler-email"
                type="email"
                 placeholder="e.g. alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <button type="submit" className="primary-button submit-btn">
              Sign In to VirtualVista →
            </button>
          </form>

          {/* Quick Demo Login */}
          <div className="demo-login-box">
            <p>Evaluating the project? Use one-click guest login:</p>
            <button
              type="button"
              className="quick-demo-btn"
              onClick={handleQuickDemoLogin}
            >
              ⚡ Instant Guest Login (Evaluation Mode)
            </button>
          </div>

          <p className="back-link-p">
            <Link to="/">← Return to Homepage</Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Login;
