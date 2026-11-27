import { useWeather } from "../hooks/useWeather";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 13-18 (fetch API, Promises, async/await)
// SYLLABUS REFERENCE: Lectures 25-30 (Props, Conditional Rendering, State)
// SYLLABUS REFERENCE: Lectures 31-36 (Custom Hooks, useEffect, Mini Weather App)
// Purpose: Fetches and displays live weather data for a destination coordinate.
// ============================================================================

function WeatherWidget({ lat, lng, cityName }) {
  const { weather, loading, error } = useWeather(lat, lng);

  if (loading) {
    return (
      <div className="weather-widget loading" aria-live="polite">
        <div className="weather-spinner">🌀</div>
        <p>Fetching live weather for {cityName}...</p>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="weather-widget error">
        <span className="weather-icon">⚠️</span>
        <div>
          <h4>Weather Unavailable</h4>
          <p>{error || "Could not retrieve live forecast."}</p>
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
        <span className="weather-main-emoji">{weather.emoji}</span>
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
              <span className="detail-label">🔺 Today's High</span>
              <span className="detail-val">{weather.tempMax}°C</span>
            </div>
          )}

          {weather.tempMin !== null && (
            <div className="weather-detail-item">
              <span className="detail-label">🔻 Today's Low</span>
              <span className="detail-val">{weather.tempMin}°C</span>
            </div>
          )}

          <div className="weather-detail-item">
            <span className="detail-label">🌐 Coordinates</span>
            <span className="detail-val">
              {lat.toFixed(2)}°, {lng.toFixed(2)}°
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default WeatherWidget;
