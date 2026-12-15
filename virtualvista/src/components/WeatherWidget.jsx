import { memo } from "react";
import { useWeather } from "../hooks/useWeather";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 13-18 (fetch API, Promises, async/await)
// SYLLABUS REFERENCE: Lectures 25-30 (Props, Conditional Rendering, State)
// SYLLABUS REFERENCE: Lectures 31-36 (Custom Hooks, useEffect, Mini Weather App)
// Evaluation-III Rubric (Criterion 3): Loading, Success, Empty & Error REST states
// Purpose: Fetches and displays live weather data and 3-day outlook for coordinates.
// ============================================================================

function formatForecastDay(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function WeatherWidget({ lat, lng, cityName }) {
  const { weather, status, error, refetch } = useWeather(lat, lng);

  if (status === "loading") {
    return (
      <div className="weather-widget loading" role="status" aria-live="polite">
        <div className="weather-spinner" aria-hidden="true">🌀</div>
        <p>Fetching live weather for {cityName}...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="weather-widget error" role="alert">
        <span className="weather-icon" aria-hidden="true">⚠️</span>
        <div className="weather-state-body">
          <h4>Weather Unavailable</h4>
          <p>{error || "Could not retrieve live forecast."}</p>
          <button type="button" className="secondary-button weather-retry-btn" onClick={refetch}>
            ↻ Retry Forecast
          </button>
        </div>
      </div>
    );
  }

  if (status === "empty" || !weather) {
    return (
      <div className="weather-widget empty" role="status" aria-live="polite">
        <span className="weather-icon" aria-hidden="true">🛰️</span>
        <div className="weather-state-body">
          <h4>No Weather Data Available</h4>
          <p>Live atmospheric data is currently empty for {cityName}.</p>
          <button type="button" className="secondary-button weather-retry-btn" onClick={refetch}>
            ↻ Refresh Weather
          </button>
        </div>
      </div>
    );
  }

  return (
    <article className="weather-widget">
      <div className="weather-header">
        <div>
          <span className="weather-badge">LIVE WEATHER</span>
          <h3>{cityName} Current Conditions</h3>
        </div>
        <div className="weather-header-actions">
          <button
            type="button"
            className="weather-refresh-btn"
            onClick={refetch}
            aria-label={`Refresh weather for ${cityName}`}
            title="Refresh live forecast"
          >
            ↻ Refresh
          </button>
          <span className="weather-main-emoji" aria-hidden="true">{weather.emoji}</span>
        </div>
      </div>

      <div className="weather-metrics">
        <div className="weather-temp-box">
          <span className="weather-temp">{weather.temperature}°C</span>
          <span className="weather-condition">{weather.condition}</span>
        </div>

        <div className="weather-details-grid">
          <div className="weather-detail-item">
            <span className="detail-label">💨 Wind Speed</span>
            <span className="detail-val">{weather.windSpeed} km/h</span>
          </div>

          {weather.tempMax !== null && (
            <div className="weather-detail-item">
              <span className="detail-label">🔺 Today&apos;s High</span>
              <span className="detail-val">{weather.tempMax}°C</span>
            </div>
          )}

          {weather.tempMin !== null && (
            <div className="weather-detail-item">
              <span className="detail-label">🔻 Today&apos;s Low</span>
              <span className="detail-val">{weather.tempMin}°C</span>
            </div>
          )}

          <div className="weather-detail-item">
            <span className="detail-label">🌐 Coordinates</span>
            <span className="detail-val">
              {Number(lat).toFixed(2)}°, {Number(lng).toFixed(2)}°
            </span>
          </div>
        </div>
      </div>

      {weather.forecast && weather.forecast.length > 0 && (
        <div className="weather-forecast-strip" aria-label="3-Day Forecast">
          {weather.forecast.map((day) => (
            <div key={day.date} className="forecast-day-card">
              <span className="forecast-date">{formatForecastDay(day.date)}</span>
              <span className="forecast-emoji" aria-hidden="true">{day.emoji}</span>
              <span className="forecast-cond">{day.condition}</span>
              {day.tempMax !== null && day.tempMin !== null && (
                <span className="forecast-range">
                  {day.tempMax}° / {day.tempMin}°
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default memo(WeatherWidget);
