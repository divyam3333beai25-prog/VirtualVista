import { describe, it, expect } from "vitest";
import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyPromoCode,
  removePromoCode,
  clearCart,
  checkoutBooking,
  selectCartCount,
  selectCartSubtotal,
  selectDiscountAmount,
  selectCartTotal
} from "../redux/slices/cartSlice";
import { configureStore } from "@reduxjs/toolkit";

describe("cartSlice Redux Toolkit unit tests", () => {
  const sampleTour = {
    id: "tour-tokyo-1",
    destinationId: "tokyo",
    destinationName: "Tokyo, Japan",
    title: "Mount Fuji Day Tour",
    price: 8000,
    quantity: 1,
    image: "https://example.com/fuji.jpg"
  };

  it("adds a new item and increments quantity when added again", () => {
    let state = cartReducer(undefined, clearCart());
    state = cartReducer(state, addToCart(sampleTour));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);

    state = cartReducer(state, addToCart(sampleTour));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it("updates quantity within valid bounds (1 to 20) and removes items", () => {
    let state = cartReducer(undefined, clearCart());
    state = cartReducer(state, addToCart(sampleTour));

    state = cartReducer(state, updateQuantity({ id: sampleTour.id, quantity: 30 }));
    expect(state.items[0].quantity).toBe(20);

    state = cartReducer(state, removeFromCart(sampleTour.id));
    expect(state.items).toHaveLength(0);
  });

  it("applies valid promo codes, rejects invalid codes, and computes selectors accurately", () => {
    let state = cartReducer(undefined, clearCart());
    state = cartReducer(state, addToCart({ ...sampleTour, quantity: 2 }));
    state = cartReducer(state, applyPromoCode("CHITKARA15"));

    expect(state.promoCode).toBe("CHITKARA15");
    expect(state.discountPercent).toBe(15);
    expect(state.error).toBeNull();

    const rootState = { cart: state };
    expect(selectCartCount(rootState)).toBe(2);
    expect(selectCartSubtotal(rootState)).toBe(16000);
    expect(selectDiscountAmount(rootState)).toBe(2400);
    expect(selectCartTotal(rootState)).toBe(13600);

    state = cartReducer(state, applyPromoCode("INVALID99"));
    expect(state.error).toContain("Invalid promo code");

    state = cartReducer(state, removePromoCode());
    expect(state.discountPercent).toBe(0);
  });

  it("handles checkoutBooking async thunk lifecycle (fulfilled and rejected)", async () => {
    const store = configureStore({ reducer: { cart: cartReducer } });

    const result = await store.dispatch(
      checkoutBooking({
        travelerName: "Divyam",
        travelerEmail: "divyam@chitkara.edu.in",
        totalCharged: 5599
      })
    );

    expect(result.meta.requestStatus).toBe("fulfilled");
    expect(result.payload.confirmationNumber).toMatch(/^VV-\d{4}-\d{6}$/);
    expect(store.getState().cart.items).toHaveLength(0);
    expect(store.getState().cart.status).toBe("succeeded");

    const emptyResult = await store.dispatch(
      checkoutBooking({ travelerName: "Divyam", totalCharged: 0 })
    );
    expect(emptyResult.meta.requestStatus).toBe("rejected");
    expect(store.getState().cart.status).toBe("failed");
  });
});
