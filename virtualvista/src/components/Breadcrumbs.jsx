import { Link, useLocation } from "react-router-dom";
import destinations from "../data/destinations";

// ============================================================================
// File: src/components/Breadcrumbs.jsx
// Syllabus Reference: Lectures 43-48 (Navigation Layout & Page Structure)
// Evaluation-II Rubric: React-Navigation layout and page structure (7-8 marks)
//
// Purpose: Automatically generates hierarchical breadcrumb navigation from the current
// URL pathname, enhancing accessibility and UX across multi-page SPAs.
// ============================================================================

function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  // If on homepage, don't show breadcrumbs
  if (pathnames.length === 0) return null;

  // Custom human-friendly label mapping for route segments
  const getSegmentLabel = (segment, index, fullArray) => {
    // Check if the previous segment was 'destination'
    if (index > 0 && fullArray[index - 1] === "destination") {
      const dest = destinations.find((d) => d.id === segment);
      if (dest) return dest.name;
    }

    switch (segment) {
      case "explore":
        return "Explore Destinations";
      case "favorites":
        return "Saved Favorites";
      case "about":
        return "About & Syllabus";
      case "login":
        return "Sign In";
      case "profile":
        return "Traveler Profile";
      case "book-trip":
        return "Book Custom Trip";
      case "cart":
        return "Trip Cart & Bookings";
      case "destination":
        return "Destinations";
      case "weather":
        return "Live Weather";
      case "itinerary":
        return "Itinerary Planner";
      case "budget":
        return "Budget Calculator";
      case "booking":
        return "Experience Booking";
      case "quiz":
        return "Travel Quiz";
      default:
        // Capitalize default segment
        return segment.charAt(0).toUpperCase() + segment.slice(1);
    }
  };

  return (
    <nav className="breadcrumbs-nav" aria-label="Breadcrumb">
      <ol className="breadcrumbs-list">
        <li className="breadcrumb-item">
          <Link to="/" className="breadcrumb-link">
            Home
          </Link>
          <span className="breadcrumb-separator" aria-hidden="true">/</span>
        </li>

        {pathnames.map((segment, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;
          const label = getSegmentLabel(segment, index, pathnames);

          return (
            <li
              key={routeTo}
              className={`breadcrumb-item ${isLast ? "active" : ""}`}
              aria-current={isLast ? "page" : undefined}
            >
              {isLast ? (
                <span className="breadcrumb-current">{label}</span>
              ) : (
                <>
                  <Link to={routeTo} className="breadcrumb-link">
                    {label}
                  </Link>
                  <span className="breadcrumb-separator" aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
