import { memo } from "react";
import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 1-6 (Semantic HTML5 <article>, <figure>, Accessibility)
// SYLLABUS REFERENCE: Lectures 25-30 (Component Architecture, Props Destructuring)
// SYLLABUS REFERENCE: Lectures 37-42 (Dynamic Routing with Link)
// Purpose: Reusable destination card displaying destination details, rating,
// category badge, and interactive links to detail and quiz pages.
// ============================================================================

function DestinationCard({
  destination,
  isFavorite = false,
  onToggleFavorite = null
}) {
  const { id, name, country, category, rating, image, description } = destination;

  return (
    <article className="destination-card" aria-labelledby={`card-title-${id}`}>
      <figure className="destination-image-wrapper">
        <img
          src={image}
          alt={`Scenic view of ${name}, ${country}`}
          loading="lazy"
          className="destination-img"
        />
        <span className="destination-category-badge">{category}</span>

        {/* Favorite heart toggle button if handler passed */}
        {onToggleFavorite && (
          <button
            type="button"
            className={`card-favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite(id);
            }}
            aria-label={isFavorite ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        )}
      </figure>

      <div className="destination-info">
        <div className="destination-title-row">
          <div>
            <h3 id={`card-title-${id}`} className="destination-card-name">
              {name}
            </h3>
            <p className="destination-card-country">{country}</p>
          </div>
          <RatingStars rating={rating} />
        </div>

        <p className="destination-description">{description}</p>

        <div className="card-actions-row">
          <Link
            to={`/destination/${id}`}
            className="card-explore-btn"
            aria-label={`Explore details about ${name}`}
          >
            Explore →
          </Link>
          <Link
            to={`/quiz/${id}`}
            className="card-quiz-link"
            aria-label={`Take quiz on ${name}`}
          >
            🧠 Quiz
          </Link>
        </div>
      </div>
    </article>
  );
}

export default memo(DestinationCard);