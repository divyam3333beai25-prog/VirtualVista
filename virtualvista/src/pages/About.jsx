import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-page-container">
      <Navbar />

      <main className="about-page">
        <Breadcrumbs />

        <header className="page-header">
          <p className="section-label">OUR STORY</p>
          <h1>About VirtualVista</h1>
          <p>
            VirtualVista is a virtual tourism platform that lets you explore world-famous
            landmarks, check live weather, and book curated travel experiences — all from home.
          </p>
        </header>

        <section className="architecture-section" aria-label="What we offer">
          <div className="architecture-comparison-grid">
            <div className="arch-card">
              <div className="arch-badge badge-local">Explore</div>
              <h3>16 Iconic Destinations</h3>
              <p>
                Browse Paris, Tokyo, the Taj Mahal, Santorini, and more with 360° views,
                culture notes, quizzes, and itineraries.
              </p>
            </div>

            <div className="arch-card">
              <div className="arch-badge badge-context">Plan</div>
              <h3>Weather &amp; Itineraries</h3>
              <p>
                See live forecasts, sketch a day-by-day checklist, and estimate trip costs
                before you commit.
              </p>
            </div>

            <div className="arch-card">
              <div className="arch-badge badge-redux">Book</div>
              <h3>Tours &amp; Custom Packages</h3>
              <p>
                Add guided experiences to your cart, apply promo codes, or design a custom
                multi-day package with your preferred dates and stay.
              </p>
            </div>
          </div>
        </section>

        <section className="rubrics-intro-banner" aria-label="VistaAI">
          <div>
            <h2>Meet VistaAI</h2>
            <p>
              Our in-app travel assistant recommends destinations, answers weather questions,
              and can add a tour to your cart when you are ready to book.
            </p>
          </div>
          <Link to="/explore" className="primary-button">
            Start Exploring →
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default About;
