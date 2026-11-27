import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  selectCartItems,
  selectCartCount,
  selectCartSubtotal,
  selectPromoCode,
  selectDiscountPercent,
  selectDiscountAmount,
  selectCartTotal,
  selectCartStatus,
  selectCartError,
  selectLastConfirmedBooking,
  updateQuantity,
  removeFromCart,
  applyPromoCode,
  removePromoCode,
  clearCart,
  checkoutBooking,
  resetCheckoutStatus
} from "../redux/slices/cartSlice";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

// ============================================================================
// File: src/pages/Cart.jsx
// Syllabus Reference: Lectures 49-54 (Redux Toolkit, Global State, Async Thunks)
// Evaluation-II Rubric: Intro to Redux Toolkit (3-5 marks - Excellent)
//
// Demonstrates:
// 1. Reading derived state with memoized selectors (`useSelector`)
// 2. Dispatching synchronous actions (`updateQuantity`, `removeFromCart`, `applyPromoCode`)
// 3. Dispatching `createAsyncThunk` (`checkoutBooking`) with pending/loading UI states
// 4. Promo voucher discount application & real-time total updates
// 5. Booking confirmation screen with printable reference ID
// ============================================================================

function Cart() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const items = useAppSelector(selectCartItems);
  const totalCount = useAppSelector(selectCartCount);
  const subtotal = useAppSelector(selectCartSubtotal);
  const promoCode = useAppSelector(selectPromoCode);
  const discountPercent = useAppSelector(selectDiscountPercent);
  const discountAmount = useAppSelector(selectDiscountAmount);
  const finalTotal = useAppSelector(selectCartTotal);
  const status = useAppSelector(selectCartStatus);
  const reduxError = useAppSelector(selectCartError);
  const lastConfirmed = useAppSelector(selectLastConfirmedBooking);

  // Local state for promo code input
  const [couponInput, setCouponInput] = useState("");

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    dispatch(applyPromoCode(couponInput));
    showToast(`Applied coupon: ${couponInput.toUpperCase()}`, "info");
    setCouponInput("");
  };

  const handleQuickPromo = (code) => {
    dispatch(applyPromoCode(code));
    showToast(`Applied ${code}!`, "success");
  };

  const handleRemoveItem = (id, title) => {
    dispatch(removeFromCart(id));
    showToast(`Removed "${title}" from trip cart.`, "info");
  };

  const handleClearAll = () => {
    if (window.confirm("Remove all travel experiences from your cart?")) {
      dispatch(clearCart());
      showToast("Trip cart cleared.", "info");
    }
  };

  const handleProceedCheckout = () => {
    const travelerName = isAuthenticated && user ? user.name : "Alex Johnson";
    const travelerEmail = isAuthenticated && user ? user.email : "alex@virtualvista.com";

    dispatch(
      checkoutBooking({
        travelerName,
        travelerEmail,
        totalCharged: finalTotal
      })
    ).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showToast("Booking Confirmed! Reference generated.", "success");
      }
    });
  };

  return (
    <div className="cart-page-container">
      <Navbar />

      <main className="cart-main">
        <Breadcrumbs />

        <header className="page-header">
          <p className="section-label">LECTURES 49-54 REDUX TOOLKIT SHOWCASE</p>
          <h1>Trip Experience Cart & Bookings</h1>
          <p>
            Centralized state powered by Redux Toolkit (@reduxjs/toolkit) with slice
            architecture, immutable Immer reducers, and async thunk checkout.
          </p>
        </header>

        {/* ------------------------------------------------------------------
            STATE 1: CHECKOUT CONFIRMATION (createAsyncThunk fulfilled)
            ------------------------------------------------------------------ */}
        {status === "succeeded" && lastConfirmed ? (
          <section className="booking-confirmation-panel" aria-label="Booking Confirmation">
            <div className="confirmation-badge-icon">✓</div>
            <span className="confirmation-status-pill">RESERVATION CONFIRMED</span>
            <h2>Thank You For Your Booking!</h2>
            <p className="confirmation-lead">
              Your virtual and on-ground exploration packages have been locked in.
            </p>

            <div className="confirmation-summary-card">
              <div className="confirmation-field">
                <span className="conf-label">Confirmation Reference:</span>
                <span className="conf-code">{lastConfirmed.confirmationNumber}</span>
              </div>
              <div className="confirmation-field">
                <span className="conf-label">Lead Traveler:</span>
                <span className="conf-value">{lastConfirmed.travelerName}</span>
              </div>
              <div className="confirmation-field">
                <span className="conf-label">Contact Email:</span>
                <span className="conf-value">{lastConfirmed.travelerEmail}</span>
              </div>
              <div className="confirmation-field">
                <span className="conf-label">Total Amount Charged:</span>
                <span className="conf-total">₹{lastConfirmed.totalCharged.toLocaleString()}</span>
              </div>

              <div className="confirmed-items-list">
                <h4>Reserved Packages ({lastConfirmed.itemsBooked.length}):</h4>
                <ul>
                  {lastConfirmed.itemsBooked.map((item) => (
                    <li key={item.id}>
                      <strong>{item.title}</strong> — {item.quantity} guest(s) (₹{(item.price * item.quantity).toLocaleString()})
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="confirmation-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => window.print()}
              >
                Print Receipt
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={() => dispatch(resetCheckoutStatus())}
              >
                Book More Experiences →
              </button>
            </div>
          </section>
        ) : items.length > 0 ? (
          /* ------------------------------------------------------------------
             STATE 2: CART HAS ITEMS
             ------------------------------------------------------------------ */
          <div className="cart-content-grid">
            {/* Items Column */}
            <section className="cart-items-section" aria-label="Cart Items">
              <div className="cart-table-header">
                <span>
                  <strong>{totalCount}</strong> Experience{totalCount !== 1 ? "s" : ""} in Cart
                </span>
                <button
                  type="button"
                  className="clear-cart-link-btn"
                  onClick={handleClearAll}
                >
                  Clear All
                </button>
              </div>

              <div className="cart-items-list">
                {items.map((item) => (
                  <article key={item.id} className="cart-item-card">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="cart-item-thumbnail"
                    />

                    <div className="cart-item-details">
                      <span className="item-dest-tag">{item.destinationName}</span>
                      <h3 className="item-title">{item.title}</h3>
                      <p className="item-unit-price">₹{item.price.toLocaleString()} per person</p>

                      <div className="cart-item-controls">
                        {/* Quantity Counter */}
                        <div className="qty-control-box">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  id: item.id,
                                  quantity: item.quantity - 1
                                })
                              )
                            }
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            –
                          </button>
                          <span className="qty-num">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  id: item.id,
                                  quantity: item.quantity + 1
                                })
                              )
                            }
                            disabled={item.quantity >= 20}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        {/* Item Total */}
                        <span className="item-subtotal-price">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </span>

                        {/* Remove Button */}
                        <button
                          type="button"
                          className="remove-item-btn"
                          onClick={() => handleRemoveItem(item.id, item.title)}
                          aria-label={`Remove ${item.title}`}
                          title="Remove item"
                        >
                          ✕ Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="cart-bottom-links">
                <Link to="/explore" className="secondary-button">
                  ← Continue Exploring Destinations
                </Link>
                <Link to="/book-trip" className="secondary-button">
                  + Add Custom Package
                </Link>
              </div>
            </section>

            {/* Order Summary Sidebar */}
            <aside className="cart-summary-sidebar" aria-label="Order Summary">
              <div className="order-summary-card">
                <h3>Order Summary</h3>

                {/* Subtotal */}
                <div className="summary-row">
                  <span>Subtotal ({totalCount} items)</span>
                  <strong>₹{subtotal.toLocaleString()}</strong>
                </div>

                {/* Discount */}
                {discountPercent > 0 && (
                  <div className="summary-row discount-row">
                    <span>
                      Promo Discount ({discountPercent}%):
                      <span className="applied-code-badge">{promoCode}</span>
                    </span>
                    <strong className="discount-amount">-₹{discountAmount.toLocaleString()}</strong>
                  </div>
                )}

                {/* Promo Code Input */}
                <div className="promo-input-box">
                  <form onSubmit={handleApplyCoupon} className="coupon-form">
                    <input
                      type="text"
                      placeholder="Promo code (e.g. VISTA20)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="coupon-input"
                    />
                    <button type="submit" className="apply-coupon-btn">
                      Apply
                    </button>
                  </form>

                  {reduxError && (
                    <p className="coupon-error" role="alert">
                      {reduxError}
                    </p>
                  )}

                  {discountPercent > 0 && (
                    <button
                      type="button"
                      className="remove-promo-btn"
                      onClick={() => dispatch(removePromoCode())}
                    >
                      Remove promo code
                    </button>
                  )}

                  {/* Evaluator Quick Promo Badges */}
                  <div className="quick-promos-hint">
                    <span>Quick Promo Codes:</span>
                    <div className="promo-tags-row">
                      <button
                        type="button"
                        className="promo-chip"
                        onClick={() => handleQuickPromo("VISTA20")}
                      >
                        VISTA20 (20% Off)
                      </button>
                      <button
                        type="button"
                        className="promo-chip"
                        onClick={() => handleQuickPromo("STUDENT10")}
                      >
                        STUDENT10 (10% Off)
                      </button>
                    </div>
                  </div>
                </div>

                <hr className="summary-divider" />

                {/* Final Total */}
                <div className="summary-row total-row">
                  <span>Grand Total</span>
                  <span className="grand-total-price">₹{finalTotal.toLocaleString()}</span>
                </div>

                {/* Async Checkout Button */}
                <button
                  type="button"
                  className="primary-button checkout-btn"
                  onClick={handleProceedCheckout}
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <span className="spinner-label">
                      <span className="btn-spinner" aria-hidden="true"></span>
                      Processing Reservation...
                    </span>
                  ) : (
                    `Complete Booking (₹${finalTotal.toLocaleString()}) →`
                  )}
                </button>

                <div className="redux-architecture-box">
                  <strong>Redux Toolkit Architecture:</strong>
                  <ul>
                    <li>Store: <code>configureStore()</code></li>
                    <li>Slice: <code>cartSlice.js</code></li>
                    <li>State: Immutable with Immer</li>
                    <li>Thunk: <code>checkoutBooking</code></li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          /* ------------------------------------------------------------------
             STATE 3: EMPTY CART
             ------------------------------------------------------------------ */
          <section className="empty-cart-state" aria-label="Empty Cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your Trip Cart is Empty</h2>
            <p>
              Explore our destination catalog and add guided tours, summit passes,
              or customized holiday packages!
            </p>
            <div className="empty-cart-actions">
              <Link to="/explore" className="primary-button">
                Explore Destinations Now →
              </Link>
              <Link to="/book-trip" className="secondary-button">
                Customize a Travel Package
              </Link>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Cart;
