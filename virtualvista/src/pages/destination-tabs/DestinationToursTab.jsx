import { useState } from "react";
import { useOutletContext, Link } from "react-router-dom";
import { useAppDispatch } from "../../redux/hooks";
import { addToCart } from "../../redux/slices/cartSlice";
import { useToast } from "../../hooks/useToast";
import { getToursByDestinationId } from "../../data/toursData";

// ============================================================================
// File: src/pages/destination-tabs/DestinationToursTab.jsx
// Syllabus Reference: Lectures 37-42 (Nested Routes, useOutletContext)
// Syllabus Reference: Lectures 49-54 (Redux Toolkit Integration, Global Cart State)
// Evaluation-II Rubric: Intro to Redux Toolkit (3-5 marks)
// ============================================================================

function DestinationToursTab() {
  const { destination } = useOutletContext();
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  const tours = getToursByDestinationId(destination.id);
  const [quantities, setQuantities] = useState({});

  const getQuantity = (tourId) => quantities[tourId] || 1;

  const handleQuantityChange = (tourId, delta) => {
    setQuantities((prev) => {
      const current = prev[tourId] || 1;
      const next = Math.min(20, Math.max(1, current + delta));
      return { ...prev, [tourId]: next };
    });
  };

  const handleAddToCart = (tour) => {
    const qty = getQuantity(tour.id);
    dispatch(
      addToCart({
        id: tour.id,
        destinationId: tour.destinationId,
        destinationName: tour.destinationName,
        title: tour.title,
        price: tour.price,
        quantity: qty,
        image: tour.image
      })
    );

    showToast(`Added ${qty} ticket(s) for "${tour.title}" to your Trip Cart!`, "success");
  };

  return (
    <div className="tab-content destination-tours-tab">
      <div className="tab-intro-banner">
        <div>
          <h3>Curated Experiences & Guided Tours in {destination.name}</h3>
          <p>
            Book guided passes and VIP experiences directly into your centralized
            Redux Toolkit trip cart.
          </p>
        </div>

        <Link
          to={`/book-trip?destination=${destination.id}`}
          className="secondary-button"
        >
          Customize Full Multi-Day Package →
        </Link>
      </div>

      {tours.length > 0 ? (
        <div className="tours-grid-layout">
          {tours.map((tour) => {
            const qty = getQuantity(tour.id);
            return (
              <article key={tour.id} className="tour-package-card">
                <div className="tour-card-image-wrap">
                  <img src={tour.image} alt={tour.title} className="tour-card-img" />
                  {tour.badge && <span className="tour-badge-pill">{tour.badge}</span>}
                </div>

                <div className="tour-card-body">
                  <div className="tour-meta-header">
                    <span className="tour-duration">⏱ {tour.duration}</span>
                    <span className="tour-rating">★ {tour.rating} ({tour.reviewsCount})</span>
                  </div>

                  <h4 className="tour-title">{tour.title}</h4>

                  <ul className="tour-includes-list">
                    {tour.included.map((inc, i) => (
                      <li key={i}>✓ {inc}</li>
                    ))}
                  </ul>

                  <div className="tour-pricing-footer">
                    <div className="tour-price-box">
                      <span className="price-label">Price per person</span>
                      <strong className="tour-price-val">₹{tour.price.toLocaleString()}</strong>
                    </div>

                    <div className="tour-card-actions">
                      {/* Ticket Counter */}
                      <div className="qty-control-box compact">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => handleQuantityChange(tour.id, -1)}
                          disabled={qty <= 1}
                          aria-label="Decrease tickets"
                        >
                          –
                        </button>
                        <span className="qty-num">{qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => handleQuantityChange(tour.id, 1)}
                          disabled={qty >= 20}
                          aria-label="Increase tickets"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="primary-button add-cart-action-btn"
                        onClick={() => handleAddToCart(tour)}
                      >
                        Add to Cart (₹{(tour.price * qty).toLocaleString()})
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="no-tours-fallback">
          <p>
            No single-day passes listed yet for {destination.name}. You can build a custom multi-day package!
          </p>
          <Link
            to={`/book-trip?destination=${destination.id}`}
            className="primary-button"
          >
            Design Custom {destination.name} Trip →
          </Link>
        </div>
      )}
    </div>
  );
}

export default DestinationToursTab;
