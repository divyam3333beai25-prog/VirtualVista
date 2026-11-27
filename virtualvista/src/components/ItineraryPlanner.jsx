import { useState, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 13-18 (Interactive To-Do App, Browser Storage, Forms)
// SYLLABUS REFERENCE: Lectures 19-24 (Controlled Components, Event Handling)
// SYLLABUS REFERENCE: Lectures 31-36 (useLocalStorage, useMemo, State Management)
// Purpose: Interactive Travel Itinerary Planner / To-Do App allowing users
// to add, toggle, delete, and filter travel plans with localStorage persistence.
// ============================================================================

const defaultPlans = {
  paris: [
    { id: 1, text: "Visit the Eiffel Tower summit at sunset", completed: false, category: "Sightseeing" },
    { id: 2, text: "Explore the Mona Lisa at Louvre Museum", completed: true, category: "Museum" },
    { id: 3, text: "Taste authentic French croissants at a local bakery", completed: false, category: "Food" }
  ],
  tokyo: [
    { id: 1, text: "Experience the bustling Shibuya Crossing", completed: true, category: "Sightseeing" },
    { id: 2, text: "Visit the historic Senso-ji Temple", completed: false, category: "Culture" },
    { id: 3, text: "Try freshly made ramen in Shinjuku", completed: false, category: "Food" }
  ]
};

function ItineraryPlanner({ destinationId, destinationName }) {
  // Use custom hook for persistent storage tied to this specific destination
  const storageKey = `virtualvista-itinerary-${destinationId}`;
  const initialItems = defaultPlans[destinationId] || [
    { id: 1, text: `Explore the top landmarks of ${destinationName}`, completed: false, category: "General" }
  ];

  const [itinerary, setItinerary] = useLocalStorage(storageKey, initialItems);

  // Controlled form state
  const [taskText, setTaskText] = useState("");
  const [taskCategory, setTaskCategory] = useState("Sightseeing");
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'

  // Form submit handler to add a new itinerary item
  const handleAddItem = (e) => {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newItem = {
      id: Date.now(),
      text: trimmed,
      completed: false,
      category: taskCategory
    };

    setItinerary((prev) => [newItem, ...prev]);
    setTaskText("");
  };

  // Toggle item completed status
  const toggleItem = (id) => {
    setItinerary((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Delete an item
  const deleteItem = (id) => {
    setItinerary((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear all completed items
  const clearCompleted = () => {
    setItinerary((prev) => prev.filter((item) => !item.completed));
  };

  // useMemo to optimize filtering of the itinerary list
  const filteredItinerary = useMemo(() => {
    if (filter === "active") return itinerary.filter((i) => !i.completed);
    if (filter === "completed") return itinerary.filter((i) => i.completed);
    return itinerary;
  }, [itinerary, filter]);

  // Calculate statistics (ES6 reduce/filter)
  const totalCount = itinerary.length;
  const completedCount = itinerary.filter((i) => i.completed).length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section className="itinerary-planner">
      <div className="itinerary-header">
        <div>
          <h3>{destinationName} Travel Itinerary</h3>
          <p className="itinerary-subtitle">
            Plan your day-by-day activities and bucket list items
          </p>
        </div>

        <div className="itinerary-progress-box">
          <span className="progress-label">{completedCount}/{totalCount} Completed ({progressPercent}%)</span>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Controlled Form for adding new itinerary items */}
      <form onSubmit={handleAddItem} className="itinerary-form">
        <input
          type="text"
          placeholder={`Add a plan for ${destinationName}... (e.g. Visit local museum)`}
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          className="itinerary-input"
          aria-label="New itinerary item description"
        />

        <select
          value={taskCategory}
          onChange={(e) => setTaskCategory(e.target.value)}
          className="itinerary-select"
          aria-label="Select category"
        >
          <option value="Sightseeing">Sightseeing</option>
          <option value="Food">Food & Dining</option>
          <option value="Culture">Culture & History</option>
          <option value="Adventure">Adventure</option>
          <option value="Shopping">Shopping</option>
        </select>

        <button type="submit" className="primary-button" disabled={!taskText.trim()}>
          + Add Plan
        </button>
      </form>

      {/* Filter and action buttons */}
      <div className="itinerary-controls">
        <div className="filter-buttons">
          {["all", "active", "completed"].map((type) => (
            <button
              key={type}
              type="button"
              className={`filter-btn ${filter === type ? "active" : ""}`}
              onClick={() => setFilter(type)}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {completedCount > 0 && (
          <button
            type="button"
            className="clear-btn"
            onClick={clearCompleted}
          >
            Clear Completed
          </button>
        )}
      </div>

      {/* List rendering with conditional rendering */}
      <ul className="itinerary-list">
        {filteredItinerary.length > 0 ? (
          filteredItinerary.map((item) => (
            <li
              key={item.id}
              className={`itinerary-item ${item.completed ? "completed" : ""}`}
            >
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                />
                <span className="checkmark"></span>
              </label>

              <div className="itinerary-text-group">
                <span className="itinerary-text">{item.text}</span>
                <span className="itinerary-badge">{item.category}</span>
              </div>

              <button
                type="button"
                className="delete-item-btn"
                onClick={() => deleteItem(item.id)}
                aria-label={`Delete ${item.text}`}
              >
                ✕
              </button>
            </li>
          ))
        ) : (
          <li className="itinerary-empty">
            <p>No plans found in this category. Add your first travel stop above!</p>
          </li>
        )}
      </ul>
    </section>
  );
}

export default ItineraryPlanner;
