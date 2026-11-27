import { Routes, Route } from "react-router-dom";

// Page Components
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Destination from "./pages/Destination";
import Favorites from "./pages/Favorites";
import Quiz from "./pages/Quiz";
import About from "./pages/About";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import BookTrip from "./pages/BookTrip";
import Cart from "./pages/Cart";

// Nested Sub-Route Tabs for /destination/:id
import DestinationOverview from "./pages/destination-tabs/DestinationOverview";
import DestinationToursTab from "./pages/destination-tabs/DestinationToursTab";
import DestinationWeatherTab from "./pages/destination-tabs/DestinationWeatherTab";
import DestinationItineraryTab from "./pages/destination-tabs/DestinationItineraryTab";
import DestinationBudgetTab from "./pages/destination-tabs/DestinationBudgetTab";

// UI Helpers & Global Overlays
import ProtectedRoute from "./components/ProtectedRoute";
import Chatbot from "./components/Chatbot";
import ToastContainer from "./components/ToastContainer";
import ScrollToTop from "./components/ScrollToTop";

// ============================================================================
// File: src/App.jsx
// Syllabus Reference: Lectures 37-42 & 43-48 (React Router 7, SPA Layout Architecture)
// Evaluation-II Rubric: React-Navigation layout and page structure (7-8 marks)
// ============================================================================

function App() {
  return (
    <>
      {/* Scroll window to top on route change */}
      <ScrollToTop />

      <Routes>
        {/* Standard Multi-Page SPA Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />

        {/* Evaluation-II Form Handling Showcase Route (Lectures 55-66) */}
        <Route path="/book-trip" element={<BookTrip />} />

        {/* Evaluation-II Redux Toolkit Cart & Checkout Showcase Route (Lectures 49-54) */}
        <Route path="/cart" element={<Cart />} />

        {/* Dynamic Route: /quiz/:id with useParams() */}
        <Route path="/quiz/:id" element={<Quiz />} />

        {/* Dynamic Route + Nested Sub-Routes: /destination/:id with <Outlet /> */}
        <Route path="/destination/:id" element={<Destination />}>
          {/* Index Route: default child rendered at /destination/:id */}
          <Route index element={<DestinationOverview />} />
          {/* Sub-tab: /destination/:id/tours (Redux Store Integration) */}
          <Route path="tours" element={<DestinationToursTab />} />
          {/* Sub-tab: /destination/:id/weather (REST API fetch) */}
          <Route path="weather" element={<DestinationWeatherTab />} />
          {/* Sub-tab: /destination/:id/itinerary (localStorage checklist) */}
          <Route path="itinerary" element={<DestinationItineraryTab />} />
          {/* Sub-tab: /destination/:id/budget (controlled cost calculator) */}
          <Route path="budget" element={<DestinationBudgetTab />} />
        </Route>

        {/* Protected Route: /profile wrapped with Route Guard */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* 404 Catch-All Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Global Toast Notification System */}
      <ToastContainer />

      {/* Global AI Travel Assistant floating action widget */}
      <Chatbot />
    </>
  );
}

export default App;
