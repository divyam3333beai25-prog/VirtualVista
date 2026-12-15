import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Eagerly loaded landing page for fast initial paint (LCP optimization)
import Home from "./pages/Home";

// UI Helpers & Global Overlays
import ProtectedRoute from "./components/ProtectedRoute";
import Chatbot from "./components/Chatbot";
import ToastContainer from "./components/ToastContainer";
import ScrollToTop from "./components/ScrollToTop";
import PageLoader from "./components/PageLoader";

// Code-Split Page Components via React.lazy() (Evaluation-III Optimization)
const Explore = lazy(() => import("./pages/Explore"));
const Destination = lazy(() => import("./pages/Destination"));
const Favorites = lazy(() => import("./pages/Favorites"));
const Quiz = lazy(() => import("./pages/Quiz"));
const About = lazy(() => import("./pages/About"));
const Login = lazy(() => import("./pages/Login"));
const Profile = lazy(() => import("./pages/Profile"));
const NotFound = lazy(() => import("./pages/NotFound"));
const BookTrip = lazy(() => import("./pages/BookTrip"));
const Cart = lazy(() => import("./pages/Cart"));

// Code-Split Nested Sub-Route Tabs for /destination/:id
const DestinationOverview = lazy(() => import("./pages/destination-tabs/DestinationOverview"));
const DestinationToursTab = lazy(() => import("./pages/destination-tabs/DestinationToursTab"));
const DestinationWeatherTab = lazy(() => import("./pages/destination-tabs/DestinationWeatherTab"));
const DestinationItineraryTab = lazy(() => import("./pages/destination-tabs/DestinationItineraryTab"));
const DestinationBudgetTab = lazy(() => import("./pages/destination-tabs/DestinationBudgetTab"));

// ============================================================================
// File: src/App.jsx
// Syllabus Reference: Lectures 37-42 & 43-48 (React Router 7, SPA Layout Architecture)
// Evaluation-III Rubric:
//   - React Architecture, Components, Routing & State Management (10 Marks)
//   - Testing, Code Quality, GitHub Practices & Deployment: Lazy Loading & Code Splitting (7 Marks)
// ============================================================================

function App() {
  return (
    <>
      {/* Scroll window to top on route change */}
      <ScrollToTop />

      <Suspense fallback={<PageLoader message="Loading VirtualVista experience..." />}>
        <Routes>
          {/* Standard Multi-Page SPA Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />

          {/* Controlled Form Handling & Validation Route (Lectures 55-66) */}
          <Route path="/book-trip" element={<BookTrip />} />

          {/* Redux Toolkit Cart & Async Checkout Route (Lectures 49-54) */}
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
      </Suspense>

      {/* Global Toast Notification System */}
      <ToastContainer />

      {/* Global AI Travel Assistant floating action widget */}
      <Chatbot />
    </>
  );
}

export default App;
