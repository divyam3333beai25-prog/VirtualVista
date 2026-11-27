import { useState, useEffect } from "react";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 13-18 (Promises, async/await, fetch API)
// SYLLABUS REFERENCE: Lectures 31-36 (Custom Hooks, useEffect, useState)
// Purpose: Custom hook that fetches real-time weather information for any
// geographic coordinate using the free Open-Meteo REST API.
// ============================================================================

// Helper to map weather codes to human-readable condition & emoji
function getWeatherDescription(code) {
  if (code === 0) return { label: "Clear Sky", emoji: "☀️" };
  if (code >= 1 && code <= 3) return { label: "Partly Cloudy", emoji: "⛅" };
  if (code >= 45 && code <= 48) return { label: "Foggy", emoji: "🌫️" };
  if (code >= 51 && code <= 67) return { label: "Rain Showers", emoji: "🌧️" };
  if (code >= 71 && code <= 77) return { label: "Snow", emoji: "❄️" };
  if (code >= 80 && code <= 82) return { label: "Heavy Rain", emoji: "⛈️" };
  if (code >= 95) return { label: "Thunderstorm", emoji: "⚡" };
  return { label: "Pleasant Weather", emoji: "🌤️" };
}

export function useWeather(lat, lng) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If coordinates are missing, exit early
    if (!lat || !lng) {
      setLoading(false);
      return;
    }

    let isMounted = true; // Flag to prevent state updates if component unmounts

    async function fetchWeatherData() {
      setLoading(true);
      setError(null);

      try {
        // Asynchronous HTTP request using native fetch API
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (isMounted && data.current_weather) {
          const condition = getWeatherDescription(data.current_weather.weathercode);

          setWeather({
            temperature: Math.round(data.current_weather.temperature),
            windSpeed: data.current_weather.windspeed,
            condition: condition.label,
            emoji: condition.emoji,
            tempMax: data.daily?.temperature_2m_max?.[0]
              ? Math.round(data.daily.temperature_2m_max[0])
              : null,
            tempMin: data.daily?.temperature_2m_min?.[0]
              ? Math.round(data.daily.temperature_2m_min[0])
              : null,
            time: data.current_weather.time
          });
        }
      } catch (err) {
        if (isMounted) {
          console.error("Failed to fetch live weather data:", err);
          setError("Unable to load live weather at this time.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchWeatherData();

    // Cleanup function when coordinates change or component unmounts
    return () => {
      isMounted = false;
    };
  }, [lat, lng]);

  return { weather, loading, error };
}

export default useWeather;
