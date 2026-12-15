import { memo } from "react";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 25-30 (Components, Props, Conditional Rendering)
// SYLLABUS REFERENCE: Lectures 1-6 (Accessibility & Semantic UI)
// Purpose: Renders a star rating with numeric score and ARIA accessibility.
// ============================================================================

function RatingStars({ rating = 5.0, maxStars = 5 }) {
  // Array generation for star icons
  const stars = Array.from({ length: maxStars }, (_, index) => {
    const starValue = index + 1;
    return starValue <= Math.round(rating) ? "★" : "☆";
  });

  return (
    <div
      className="rating-stars"
      aria-label={`Rating ${rating} out of ${maxStars} stars`}
      title={`${rating} out of ${maxStars} stars`}
    >
      <span className="stars-icon">{stars.join(" ")}</span>
      <span className="rating-number">{rating.toFixed(1)}</span>
    </div>
  );
}

export default memo(RatingStars);
