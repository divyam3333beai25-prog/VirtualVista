import { useOutletContext } from "react-router-dom";
import WeatherWidget from "../../components/WeatherWidget";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 37-42 (Nested Routes, useOutletContext)
// SYLLABUS REFERENCE: Lectures 13-18 & 31-36 (Live Weather API & Custom Hooks)
// Purpose: Nested tab showing live weather forecast and travel season advice.
// ============================================================================

function DestinationWeatherTab() {
  const { destination } = useOutletContext();

  return (
    <div className="tab-content destination-weather-tab">
      {/* Live REST API Weather Widget using destination latitude & longitude */}
      <WeatherWidget
        lat={destination.coordinates.lat}
        lng={destination.coordinates.lng}
        cityName={destination.name}
      />

      <section className="seasonal-advice-card">
        <h3>🌤️ Optimal Travel Season</h3>
        <p className="best-time-text">
          <strong>Recommended Window:</strong> {destination.bestTime}
        </p>
        <p className="advice-description">
          During these months, weather conditions in {destination.name} are typically
          most favorable for outdoor sightseeing, photography, and cultural walking tours.
        </p>
      </section>
    </div>
  );
}

export default DestinationWeatherTab;
