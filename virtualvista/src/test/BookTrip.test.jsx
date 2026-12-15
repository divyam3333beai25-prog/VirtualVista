import { describe, it, expect } from "vitest";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import BookTrip from "../pages/BookTrip";
import { renderWithProviders } from "./testUtils";

describe("BookTrip controlled form and validation", () => {
  it("shows required validation errors when submitting an empty form", async () => {
    renderWithProviders(<BookTrip />, { route: "/book-trip" });

    fireEvent.click(screen.getByRole("button", { name: /Confirm & Add to Trip Cart/i }));

    expect(await screen.findByText("Full name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email address is required.")).toBeInTheDocument();
    expect(screen.getByText("Phone number is required.")).toBeInTheDocument();
    expect(screen.getByText("Please select a destination from the catalog.")).toBeInTheDocument();
  });

  it("validates email, 10-digit phone, and cross-field return date on blur", async () => {
    renderWithProviders(<BookTrip />, { route: "/book-trip" });

    const emailInput = screen.getByLabelText(/Email Address/i);
    fireEvent.change(emailInput, { target: { value: "bad-email" } });
    fireEvent.blur(emailInput);
    expect(await screen.findByText(/valid email address/i)).toBeInTheDocument();

    const phoneInput = screen.getByLabelText(/Phone Number/i);
    fireEvent.change(phoneInput, { target: { value: "12345" } });
    fireEvent.blur(phoneInput);
    expect(await screen.findByText("Phone number must be exactly 10 digits.")).toBeInTheDocument();

    const depInput = screen.getByLabelText(/Departure Date/i);
    const retInput = screen.getByLabelText(/Return Date/i);
    fireEvent.change(depInput, { target: { value: "2027-05-10" } });
    fireEvent.change(retInput, { target: { value: "2027-05-05" } });
    fireEvent.blur(retInput);

    expect(
      await screen.findByText("Return date cannot be earlier than departure date.")
    ).toBeInTheDocument();
  });

  it("submits valid form and adds custom package to Redux cart", async () => {
    const { store } = renderWithProviders(<BookTrip />, { route: "/book-trip" });
    const initialCount = store.getState().cart.items.length;

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Aarav Sharma" }
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "aarav@chitkara.edu.in" }
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: "9876543210" }
    });
    fireEvent.change(screen.getByLabelText(/Select Destination/i), {
      target: { value: "paris" }
    });
    fireEvent.change(screen.getByLabelText(/Departure Date/i), {
      target: { value: "2027-06-01" }
    });
    fireEvent.change(screen.getByLabelText(/Return Date/i), {
      target: { value: "2027-06-04" }
    });
    fireEvent.click(
      screen.getByLabelText(/I understand the 48-hour cancellation terms/i)
    );

    fireEvent.click(screen.getByRole("button", { name: /Confirm & Add to Trip Cart/i }));

    await waitFor(
      () => {
        expect(screen.getByText("Reservation Package Configured!")).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    expect(store.getState().cart.items.length).toBe(initialCount + 1);
  });
});
