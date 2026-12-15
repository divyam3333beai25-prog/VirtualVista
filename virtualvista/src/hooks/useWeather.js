import { useState, useEffect, useCallback } from "react";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 13-18 (Promises, async/await, fetch API)
// SYLLABUS REFERENCE: Lectures 31-36 (Custom Hooks, useEffect, useState, useCallback)
// Evaluation-III Rubric (Criterion 3): REST API Integration & Asynchronous Workflows
// Purpose: Custom hook that fetches real-time weather & 3-day outlook via Open-Meteo
// REST API with AbortController cleanup, explicit loading/success/empty/error states,
// and manual refetch support.
// ============================================================================

// Helper to map WMO weather codes to human-readable condition & emoji
export function getWeatherDescription(code) {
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
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "empty" | "error"
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const hasValidCoords =
      lat !== null &&
      lat !== undefined &&
      lng !== null &&
      lng !== undefined &&
      !Number.isNaN(Number(lat)) &&
      !Number.isNaN(Number(lng));

    if (!hasValidCoords) {
      setWeather(null);
      setError(null);
      setStatus("empty");
      return;
    }

    const controller = new AbortController();

    async function fetchWeatherData() {
      setStatus("loading");
      setError(null);

      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto`;
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (!data || !data.current_weather) {
          setWeather(null);
          setStatus("empty");
          return;
        }

        const condition = getWeatherDescription(data.current_weather.weathercode);
        const dailyTimes = data.daily?.time || [];
        const forecast = dailyTimes.slice(0, 3).map((dateStr, idx) => {
          const code = data.daily?.weathercode?.[idx];
          const dayCondition = getWeatherDescription(code);
          return {
            date: dateStr,
            emoji: dayCondition.emoji,
            condition: dayCondition.label,
            tempMax:
              data.daily?.temperature_2m_max?.[idx] !== undefined
                ? Math.round(data.daily.temperature_2m_max[idx])
                : null,
            tempMin:
              data.daily?.temperature_2m_min?.[idx] !== undefined
                ? Math.round(data.daily.temperature_2m_min[idx])
                : null
          };
        });

        setWeather({
          temperature: Math.round(data.current_weather.temperature),
          windSpeed: data.current_weather.windspeed,
          condition: condition.label,
          emoji: condition.emoji,
          tempMax:
            data.daily?.temperature_2m_max?.[0] !== undefined
              ? Math.round(data.daily.temperature_2m_max[0])
              : null,
          tempMin:
            data.daily?.temperature_2m_min?.[0] !== undefined
              ? Math.round(data.daily.temperature_2m_min[0])
              : null,
          time: data.current_weather.time,
          forecast
        });
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }
        console.error("Failed to fetch live weather data:", err);
        setWeather(null);
        setError("Unable to load live weather at this time.");
        setStatus("error");
      }
    }

    fetchWeatherData();

    return () => {
      controller.abort();
    };
  }, [lat, lng, reloadKey]);

  return {
    weather,
    loading: status === "loading",
    error,
    status,
    refetch
  };
}

export default useWeather;
