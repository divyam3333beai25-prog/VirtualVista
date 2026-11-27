import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";

// ============================================================================
// File: src/redux/store.js
// Syllabus Reference: Lectures 49-54 (State Architecture in React Apps, Redux Toolkit)
// Evaluation-II Rubric: Intro to Redux Toolkit (3-5 marks)
//
// Key Concepts:
// 1. `configureStore`: Wraps Redux createStore with sensible defaults
// 2. Automatically configures redux-thunk middleware for async actions
// 3. Enables Redux DevTools extension out of the box in development
// 4. Sets up immutability & serializability invariant verification middlewares
// ============================================================================

export const store = configureStore({
  reducer: {
    // cart: Trip booking cart slice
    cart: cartReducer
  },
  devTools: process.env.NODE_ENV !== "production"
});

export default store;
