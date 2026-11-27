import { useOutletContext, Link } from "react-router-dom";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 37-42 (Nested Routes, useOutletContext)
// SYLLABUS REFERENCE: Lectures 1-6 (Semantic HTML5 <article>, <section>)
// Purpose: Overview nested tab displaying history, cultural background,
// attractions, and 360° tour preview.
// ============================================================================

function DestinationOverview() {
  // Access shared destination data passed down by parent Destination layout via Outlet
  const { destination } = useOutletContext();

  return (
    <div className="tab-content destination-overview-tab">
      <section className="info-block">
        <h3 className="tab-heading">📜 History & Origins</h3>
        <p>{destination.history}</p>
      </section>

      <section className="info-block">
        <h3 className="tab-heading">🎭 Cultural Highlights</h3>
        <p>{destination.culture}</p>
      </section>

      <section className="info-block">
        <h3 className="tab-heading">📍 Must-Visit Attractions</h3>
        <div className="attractions-tags">
          {destination.attractions.map((attraction) => (
            <span key={attraction} className="attraction-chip">
              🏛 {attraction}
            </span>
          ))}
        </div>
      </section>

      <section className="virtual-tour-card">
        <div className="tour-info">
          <span className="badge-highlight">IMMERSIVE EXPERIENCE</span>
          <h3>Explore {destination.name} in 360° Panoramic View</h3>
          <p>
            Experience realistic panoramic views and walk through the historic
            streets virtually before packing your bags.
          </p>
          <div style={{ marginTop: "1rem" }}>
            <Link
              to={`/destination/${destination.id}/tours`}
              className="primary-button"
              style={{ display: "inline-block", fontSize: "0.9rem" }}
            >
              View Bookable Tours & Experiences →
            </Link>
          </div>
        </div>
        <div className="tour-display">
          <span className="tour-icon">🌐</span>
          <p>360° Panoramic Viewer</p>
          <small>Interactive Street View Active</small>
        </div>
      </section>
    </div>
  );
}

export default DestinationOverview;
