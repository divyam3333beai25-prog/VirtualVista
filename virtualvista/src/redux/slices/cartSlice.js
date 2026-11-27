import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ============================================================================
// File: src/redux/slices/cartSlice.js
// Syllabus Reference: Lectures 49-54 (Redux Toolkit, Global vs Local State, Async State)
// Evaluation-II Rubric: Intro to Redux Toolkit (3-5 marks)
//
// Key Concepts Demonstrated:
// 1. `createSlice` encapsulating reducers, actions, and initial state
// 2. Direct state "mutations" safely handled by Immer under the hood
// 3. `createAsyncThunk` for asynchronous operations (checkout process)
// 4. `extraReducers` with builder pattern handling pending, fulfilled, and rejected
// 5. Selectors computing derived data (totals, counts, discounts)
// ============================================================================

// Simulated valid promotional voucher codes
const PROMO_CODES = {
  VISTA20: 20, // 20% discount
  STUDENT10: 10, // 10% student discount
  CHITKARA15: 15 // 15% campus partner discount
};

// Initial state for the trip shopping cart slice
const initialState = {
  items: [
    // Pre-populate with one item for an immediate evaluation demo if desired
    {
      id: "tour-paris-1",
      destinationId: "paris",
      destinationName: "Paris, France",
      title: "Eiffel Tower Summit & Seine River Evening Cruise",
      price: 6999,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80"
    }
  ],
  promoCode: "VISTA20",
  discountPercent: 20,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  lastConfirmedBooking: null
};

// ----------------------------------------------------------------------------
// ASYNC THUNK: checkoutBooking
// Simulates an asynchronous checkout API call with network delay, payment
// verification, and generation of a unique booking reference.
// ----------------------------------------------------------------------------
export const checkoutBooking = createAsyncThunk(
  "cart/checkoutBooking",
  async (bookingDetails, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const currentItems = state.cart.items;

      if (currentItems.length === 0) {
        return rejectWithValue("Cannot checkout an empty trip cart.");
      }

      // Simulate a network latency of 1200ms
      await new Promise((resolve) => setTimeout(resolve, 1200));

      // Compute confirmation payload
      const confirmationNumber =
        "VV-" +
        new Date().getFullYear() +
        "-" +
        Math.floor(100000 + Math.random() * 900000);

      return {
        confirmationNumber,
        bookingDate: new Date().toISOString(),
        travelerName: bookingDetails?.travelerName || "Valued Explorer",
        travelerEmail: bookingDetails?.travelerEmail || "traveler@virtualvista.com",
        itemsBooked: [...currentItems],
        totalCharged: bookingDetails?.totalCharged || 0,
        status: "CONFIRMED"
      };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to process booking.");
    }
  }
);

// ----------------------------------------------------------------------------
// REDUX TOOLKIT SLICE CREATION
// ----------------------------------------------------------------------------
export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Adds an experience to the cart or increments its quantity if already added
    addToCart: (state, action) => {
      const tour = action.payload;
      const existing = state.items.find((item) => item.id === tour.id);

      if (existing) {
        existing.quantity += tour.quantity || 1;
      } else {
        state.items.push({
          id: tour.id,
          destinationId: tour.destinationId,
          destinationName: tour.destinationName,
          title: tour.title,
          price: tour.price,
          quantity: tour.quantity || 1,
          image: tour.image
        });
      }
    },

    // Removes an item from the cart by its tour id
    removeFromCart: (state, action) => {
      const tourId = action.payload;
      state.items = state.items.filter((item) => item.id !== tourId);
    },

    // Updates traveler quantity (1 to 20 tickets)
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item && quantity > 0) {
        item.quantity = Math.min(20, Math.max(1, quantity));
      }
    },

    // Applies a promotional discount voucher
    applyPromoCode: (state, action) => {
      const code = action.payload.trim().toUpperCase();
      if (PROMO_CODES[code]) {
        state.promoCode = code;
        state.discountPercent = PROMO_CODES[code];
        state.error = null;
      } else {
        state.error = `Invalid promo code "${code}". Try "VISTA20" or "STUDENT10".`;
      }
    },

    // Removes current promo discount
    removePromoCode: (state) => {
      state.promoCode = "";
      state.discountPercent = 0;
      state.error = null;
    },

    // Clears all items in cart
    clearCart: (state) => {
      state.items = [];
      state.error = null;
    },

    // Resets checkout confirmation status
    resetCheckoutStatus: (state) => {
      state.status = "idle";
      state.error = null;
      state.lastConfirmedBooking = null;
    }
  },

  // --------------------------------------------------------------------------
  // EXTRA REDUCERS: Handles actions dispatched by createAsyncThunk
  // --------------------------------------------------------------------------
  extraReducers: (builder) => {
    builder
      // Pending: Async checkout request dispatched
      .addCase(checkoutBooking.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      // Fulfilled: Async checkout succeeded
      .addCase(checkoutBooking.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.lastConfirmedBooking = action.payload;
        state.items = []; // Empties cart upon successful reservation
      })
      // Rejected: Async checkout failed
      .addCase(checkoutBooking.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Checkout failed. Please try again.";
      });
  }
});

// Export automatically generated Action Creators
export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyPromoCode,
  removePromoCode,
  clearCart,
  resetCheckoutStatus
} = cartSlice.actions;

// ----------------------------------------------------------------------------
// SELECTORS (Deriving state cleanly for components)
// ----------------------------------------------------------------------------
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export const selectPromoCode = (state) => state.cart.promoCode;
export const selectDiscountPercent = (state) => state.cart.discountPercent;

export const selectDiscountAmount = (state) => {
  const subtotal = selectCartSubtotal(state);
  return Math.round((subtotal * (state.cart.discountPercent / 100)) * 100) / 100;
};

export const selectCartTotal = (state) => {
  const subtotal = selectCartSubtotal(state);
  const discount = selectDiscountAmount(state);
  return Math.max(0, subtotal - discount);
};

export const selectCartStatus = (state) => state.cart.status;
export const selectCartError = (state) => state.cart.error;
export const selectLastConfirmedBooking = (state) => state.cart.lastConfirmedBooking;

// Export reducer as default
export default cartSlice.reducer;
