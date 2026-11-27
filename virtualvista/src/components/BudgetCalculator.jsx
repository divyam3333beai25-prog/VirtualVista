import { useState } from "react";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 19-24 (Handling Events, Forms & Controlled Components)
// SYLLABUS REFERENCE: Lectures 25-30 (State, Props, Conditional Rendering)
// Purpose: Interactive Travel Budget & Expense Calculator in Indian Rupees (₹)
// Demonstrates controlled inputs, form events, numeric state updates, and dynamic price estimations.
// ============================================================================

function BudgetCalculator({ destinationName, baseDailyCost = 8500 }) {
  const [travelers, setTravelers] = useState(2);
  const [days, setDays] = useState(5);
  const [stayType, setStayType] = useState("standard"); // budget (0.7x), standard (1x), luxury (2.2x)
  const [includeFlights, setIncludeFlights] = useState(true);

  // Cost multipliers based on stay type
  const stayMultipliers = {
    budget: 0.7,
    standard: 1.0,
    luxury: 2.2
  };

  const flightCostPerPerson = 28000;
  const dailyRate = Math.round(baseDailyCost * (stayMultipliers[stayType] || 1.0));
  const accommodationTotal = dailyRate * days;
  const foodAndActivities = 3500 * travelers * days;
  const flightsTotal = includeFlights ? flightCostPerPerson * travelers : 0;
  const grandTotal = accommodationTotal + foodAndActivities + flightsTotal;
  const costPerPerson = Math.round(grandTotal / (travelers || 1));

  return (
    <article className="budget-calculator">
      <div className="budget-header">
        <h3>💰 {destinationName} Trip Cost Estimator</h3>
        <p>Calculate your estimated travel expenses in Indian Rupees (₹) in real time</p>
      </div>

      <div className="calculator-grid">
        {/* Left column: Controlled form controls */}
        <div className="calculator-controls">
          <div className="control-group">
            <label htmlFor="travelers-count">
              👥 Travelers: <strong>{travelers}</strong>
            </label>
            <div className="counter-row">
              <button
                type="button"
                className="counter-btn"
                onClick={() => setTravelers((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease travelers"
              >
                -
              </button>
              <input
                id="travelers-count"
                type="number"
                min="1"
                max="20"
                value={travelers}
                onChange={(e) =>
                  setTravelers(Math.max(1, parseInt(e.target.value) || 1))
                }
                className="counter-input"
              />
              <button
                type="button"
                className="counter-btn"
                onClick={() => setTravelers((prev) => Math.min(20, prev + 1))}
                aria-label="Increase travelers"
              >
                +
              </button>
            </div>
          </div>

          <div className="control-group">
            <label htmlFor="days-count">
              📅 Trip Duration: <strong>{days} Days</strong>
            </label>
            <div className="counter-row">
              <button
                type="button"
                className="counter-btn"
                onClick={() => setDays((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease days"
              >
                -
              </button>
              <input
                id="days-count"
                type="number"
                min="1"
                max="60"
                value={days}
                onChange={(e) =>
                  setDays(Math.max(1, parseInt(e.target.value) || 1))
                }
                className="counter-input"
              />
              <button
                type="button"
                className="counter-btn"
                onClick={() => setDays((prev) => Math.min(60, prev + 1))}
                aria-label="Increase days"
              >
                +
              </button>
            </div>
          </div>

          <div className="control-group">
            <label htmlFor="stay-select">🏨 Accommodation Standard</label>
            <select
              id="stay-select"
              value={stayType}
              onChange={(e) => setStayType(e.target.value)}
              className="styled-select"
            >
              <option value="budget">Budget Hostels & Inns (~₹{Math.round(baseDailyCost * 0.7).toLocaleString()}/day)</option>
              <option value="standard">Standard Hotel (~₹{baseDailyCost.toLocaleString()}/day)</option>
              <option value="luxury">5-Star Luxury Resort (~₹{Math.round(baseDailyCost * 2.2).toLocaleString()}/day)</option>
            </select>
          </div>

          <div className="control-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeFlights}
                onChange={(e) => setIncludeFlights(e.target.checked)}
              />
              <span>Include round-trip flights (~₹{flightCostPerPerson.toLocaleString()}/person)</span>
            </label>
          </div>
        </div>

        {/* Right column: Calculated breakdown */}
        <div className="budget-summary">
          <div className="total-badge">
            <span className="total-label">Estimated Total</span>
            <span className="total-amount">₹{grandTotal.toLocaleString()}</span>
            <span className="total-sub">~₹{costPerPerson.toLocaleString()} per person</span>
          </div>

          <ul className="breakdown-list">
            <li>
              <span>Stay & Hotel ({days} nights)</span>
              <strong>₹{accommodationTotal.toLocaleString()}</strong>
            </li>
            <li>
              <span>Food & Activities</span>
              <strong>₹{foodAndActivities.toLocaleString()}</strong>
            </li>
            {includeFlights && (
              <li>
                <span>Round-trip Flights ({travelers} travelers)</span>
                <strong>₹{flightsTotal.toLocaleString()}</strong>
              </li>
            )}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default BudgetCalculator;
