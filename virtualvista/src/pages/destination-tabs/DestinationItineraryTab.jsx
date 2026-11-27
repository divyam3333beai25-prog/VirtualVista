import { useOutletContext } from "react-router-dom";
import ItineraryPlanner from "../../components/ItineraryPlanner";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 37-42 (Nested Routes, useOutletContext)
// SYLLABUS REFERENCE: Lectures 13-18 & 19-24 (Interactive To-Do App, Forms)
// Purpose: Nested tab rendering interactive itinerary planner for this city.
// ============================================================================

function DestinationItineraryTab() {
  const { destination } = useOutletContext();

  return (
    <div className="tab-content destination-itinerary-tab">
      <ItineraryPlanner
        destinationId={destination.id}
        destinationName={destination.name}
      />
    </div>
  );
}

export default DestinationItineraryTab;
