import { describe, it, expect } from "vitest";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import Explore from "../pages/Explore";
import { renderWithProviders } from "./testUtils";

describe("Explore catalog filtering and search UI", () => {
  it("renders destination catalog and filters by category and search query", async () => {
    renderWithProviders(<Explore />, { route: "/explore" });

    expect(screen.getByRole("heading", { name: "Explore Destinations" })).toBeInTheDocument();
    expect(screen.getByText(/Showing/i)).toBeInTheDocument();

    // Filter by Asia category
    fireEvent.click(screen.getByRole("button", { name: "Asia" }));
    await waitFor(() => {
      expect(screen.getByText("Tokyo")).toBeInTheDocument();
      expect(screen.queryByText("Paris")).not.toBeInTheDocument();
    });

    // Search for Tokyo (debounced 250ms)
    const searchInput = screen.getByLabelText("Search destinations");
    fireEvent.change(searchInput, { target: { value: "Tokyo" } });

    await waitFor(
      () => {
        expect(screen.getByText("Tokyo")).toBeInTheDocument();
        expect(screen.queryByText("Taj Mahal")).not.toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  });
});
