import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import WeatherWidget from "../components/WeatherWidget";

describe("WeatherWidget REST API states", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("renders loading state and then success state with 3-day forecast", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        current_weather: {
          temperature: 22.4,
          windspeed: 11.5,
          weathercode: 0,
          time: "2026-12-15T12:00"
        },
        daily: {
          time: ["2026-12-15", "2026-12-16", "2026-12-17"],
          weathercode: [0, 2, 61],
          temperature_2m_max: [24, 21, 18],
          temperature_2m_min: [14, 12, 10]
        }
      })
    });

    render(<WeatherWidget lat={48.8566} lng={2.3522} cityName="Paris" />);

    expect(screen.getByText(/Fetching live weather for Paris/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Paris Current Conditions")).toBeInTheDocument();
    });

    expect(screen.getByText("22°C")).toBeInTheDocument();
    expect(screen.getAllByText("Clear Sky").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("11.5 km/h")).toBeInTheDocument();
    expect(screen.getByLabelText("3-Day Forecast")).toBeInTheDocument();
  });

  it("renders empty state when coordinates are missing or API returns empty weather", async () => {
    render(<WeatherWidget lat={null} lng={null} cityName="Atlantis" />);

    expect(screen.getByText("No Weather Data Available")).toBeInTheDocument();
    expect(screen.getByText(/currently empty for Atlantis/i)).toBeInTheDocument();

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({})
    });

    render(<WeatherWidget lat={10} lng={20} cityName="Nowhere" />);
    await waitFor(() => {
      expect(screen.getByText(/currently empty for Nowhere/i)).toBeInTheDocument();
    });
  });

  it("renders error state on network failure and recovers when clicking Retry Forecast", async () => {
    globalThis.fetch = vi
      .fn()
      .mockRejectedValueOnce(new Error("Network failure"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          current_weather: {
            temperature: 19,
            windspeed: 8,
            weathercode: 1,
            time: "2026-12-15T12:00"
          },
          daily: {
            time: ["2026-12-15"],
            weathercode: [1],
            temperature_2m_max: [21],
            temperature_2m_min: [13]
          }
        })
      });

    render(<WeatherWidget lat={35.6762} lng={139.6503} cityName="Tokyo" />);

    await waitFor(() => {
      expect(screen.getByText("Weather Unavailable")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Retry Forecast/i }));

    await waitFor(() => {
      expect(screen.getByText("Tokyo Current Conditions")).toBeInTheDocument();
    });
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });
});
