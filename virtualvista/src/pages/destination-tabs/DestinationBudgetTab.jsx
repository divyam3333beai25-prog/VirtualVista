import { useOutletContext } from "react-router-dom";
import BudgetCalculator from "../../components/BudgetCalculator";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 37-42 (Nested Routes, useOutletContext)
// SYLLABUS REFERENCE: Lectures 19-24 (Controlled Components, Form Events)
// Purpose: Nested tab rendering interactive cost and budget estimator in Indian Rupees (₹).
// ============================================================================

function DestinationBudgetTab() {
  const { destination } = useOutletContext();

  // Base daily accommodation costs in Indian Rupees (₹)
  const baseCostMap = {
    paris: 12000,
    tokyo: 10500,
    "taj-mahal": 3500,
    dubai: 14000,
    london: 13500,
    "new-york": 16000,
    rome: 9500,
    switzerland: 17500,
    bali: 4500,
    "machu-picchu": 8500,
    "cape-town": 7500,
    sydney: 12500,
    barcelona: 9500,
    maldives: 19000,
    kyoto: 9800,
    santorini: 14500
  };

  const baseCost = baseCostMap[destination.id] || 8500;

  return (
    <div className="tab-content destination-budget-tab">
      <BudgetCalculator
        destinationName={destination.name}
        baseDailyCost={baseCost}
      />
    </div>
  );
}

export default DestinationBudgetTab;
