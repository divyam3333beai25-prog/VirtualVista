import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";

// ============================================================================
// File: src/pages/About.jsx
// Syllabus Reference: Lectures 1-72 Full Alignment & Architecture Documentation
// Chitkara University Front End Engineering-II (25CSE0203)
// Final Project Evaluation-III Rubrics (Total: 40 Marks):
//   Component 1: Project Presentation — 5 Marks
//   Component 2: Project Work and Viva-Voce — 35 Marks:
//     1. UI Design, Responsive Styling & Core JavaScript (Max: 8 Marks)
//     2. React Architecture, Components, Routing & State Management (Max: 10 Marks)
//     3. REST API Integration & Asynchronous Workflows (Max: 5 Marks)
//     4. Testing, Code Quality, GitHub Practices & Deployment (Max: 7 Marks)
//     5. Individual Technical Viva and Contribution (Max: 5 Marks)
// ============================================================================

const evaluationIIIRubrics = [
  {
    criteria: "1. UI Design, Responsive Styling & Core JavaScript",
    marks: "7–8 Marks (Max: 8)",
    description:
      "Semantic HTML5 (<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>) and CSS3 (Box Model, Flexbox, CSS Grid, mobile-first media queries, dark/light theme variables). Strong ES6+ fundamentals: ESM modules, arrow functions, destructuring, spread/rest, Promises, async/await, array methods (map/filter/reduce/Set), and clean DOM/event handling.",
    files: "index.html, src/index.css, src/pages/Home.jsx, src/data/destinations.js"
  },
  {
    criteria: "2. React Architecture, Components, Routing & State Management",
    marks: "8–10 Marks (Max: 10)",
    description:
      "Functional components, JSX, props composition, and core/performance hooks (useState, useEffect, useRef, useMemo, useCallback). Dynamic & nested routing (/destination/:id with <Outlet /> & useOutletContext, /quiz/:id, <ProtectedRoute />, useSearchParams, 404). Multi-tier state: Context API (AuthContext, ThemeContext, ToastContext) + Redux Toolkit (cartSlice with Immer & checkoutBooking thunk) + controlled forms with touched/regex/date validation.",
    files: "src/App.jsx, src/context/*, src/redux/*, src/pages/Destination.jsx, src/pages/BookTrip.jsx, src/components/forms/*"
  },
  {
    criteria: "3. REST API Integration & Asynchronous Workflows",
    marks: "4–5 Marks (Max: 5)",
    description:
      "Live Open-Meteo REST API integration using native fetch() with async/await and AbortController cleanup. Clearly handles all four UI states—loading, success (current conditions + 3-day outlook), empty (missing coordinates or empty payload), and error—with interactive Retry/Refresh support.",
    files: "src/hooks/useWeather.js, src/components/WeatherWidget.jsx, src/pages/destination-tabs/DestinationWeatherTab.jsx"
  },
  {
    criteria: "4. Testing, Code Quality, GitHub Practices & Deployment",
    marks: "6–7 Marks (Max: 7)",
    description:
      "Automated unit, integration, and UI tests using Vitest + React Testing Library (cartSlice reducers/selectors/async thunk, WeatherWidget REST states, BookTrip validation, Explore filtering). Production optimizations via React.lazy() + <Suspense> route code splitting, React.memo component memoization, oxlint checks, modular folder structure, GitHub history, and Vercel/Netlify SPA deployment config.",
    files: "src/test/*.test.js(x), src/App.jsx, src/components/PageLoader.jsx, vercel.json, public/_redirects"
  },
  {
    criteria: "5. Individual Technical Viva and Contribution",
    marks: "4–5 Marks (Max: 5)",
    description:
      "Every team member independently explains their assigned modules, architectural trade-offs (Context API vs Redux Toolkit, lazy loading vs eager landing, AbortController cleanup), and live code workflow during the viva-voce.",
    files: "PROJECT_EVALUATION_III_VIVA_GUIDE.md, README.md"
  }
];

const fullSyllabusModules = [
  {
    lectures: "Lectures 1–6",
    title: "HTML5, CSS3 Fundamentals & Responsive Design",
    topics:
      "Semantic tags (<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>), Accessibility (ARIA), CSS Box Model, Flexbox, CSS Grid, Media Queries, Dark/Light theme CSS variables."
  },
  {
    lectures: "Lectures 7–12",
    title: "JavaScript Fundamentals & Git Basics",
    topics:
      "let/const, arrays, objects, higher-order functions (map, filter, reduce), DevTools debugging, Git version control, static landing page architecture."
  },
  {
    lectures: "Lectures 13–18",
    title: "ES6+, Async/Await & Browser Storage",
    topics:
      "Destructuring, spread/rest, arrow functions, ESM modules, Promises, async/await, native fetch() with AbortController for Open-Meteo REST API, localStorage synchronization, interactive checklist."
  },
  {
    lectures: "Lectures 19–24",
    title: "Forms, Events & Controlled Components",
    topics:
      "Controlled inputs (value & onChange), event handling (onSubmit, onBlur, onKeyDown), Vite project bundling, interactive counter components."
  },
  {
    lectures: "Lectures 25–30",
    title: "React Fundamentals & Component Architecture",
    topics:
      "JSX syntax, functional component composition, props destructuring, useState, list rendering with unique key props, ternary and conditional rendering."
  },
  {
    lectures: "Lectures 31–36",
    title: "React Hooks, Custom Hooks & Optimization",
    topics:
      "useState, useEffect (REST fetching & cleanup), useRef (DOM focus & scroll), useMemo, useCallback, React.memo, custom hooks (useLocalStorage, useWeather, useDebounce)."
  },
  {
    lectures: "Lectures 37–42",
    title: "React Router Basics, Dynamic & Nested Routes",
    topics:
      "BrowserRouter, Routes, Route, Link, NavLink, dynamic route params (:id with useParams), nested sub-routes (<Outlet />), protected routes (<ProtectedRoute />), 404 catch-all."
  },
  {
    lectures: "Lectures 43–48",
    title: "Navigation Layout, Page Structure & Code Splitting",
    topics:
      "Multi-page SPA architecture, React.lazy() & <Suspense> route code splitting, persistent layout shell, active route highlights, breadcrumbs (Breadcrumbs.jsx), scroll-to-top restoration."
  },
  {
    lectures: "Lectures 49–54",
    title: "Context API, State Architecture & Redux Toolkit",
    topics:
      "Global vs local state, Context API (AuthContext, ThemeContext, ToastContext), Redux Toolkit (@reduxjs/toolkit, configureStore, createSlice, Immer, createAsyncThunk, selectors)."
  },
  {
    lectures: "Lectures 55–60",
    title: "Form Handling & Validation Strategies",
    topics:
      "Controlled forms, reusable form components (InputField, SelectField, TextareaField, CheckboxField), touched validation on blur, regex validation (email, phone), cross-field date validation."
  },
  {
    lectures: "Lectures 61–66",
    title: "Modals, Tabs, Dropdowns & Toast Notifications",
    topics:
      "Accessible Modal component, nested tabbed navigation, dropdown selectors, global Toast notification alert system, registration form with validation."
  },
  {
    lectures: "Lectures 67–72",
    title: "REST APIs, Testing, Debounce, Pagination & Deployment",
    topics:
      "Open-Meteo REST API (loading/success/empty/error + retry), search debouncing (useDebounce), catalog pagination, Vitest + React Testing Library test suite, Vercel/Netlify SPA deployment."
  }
];

function About() {
  const [activeTab, setActiveTab] = useState("rubrics"); // "rubrics" | "architecture" | "syllabus"

  return (
    <div className="about-page-container">
      <Navbar />

      <main className="about-page">
        <Breadcrumbs />

        <header className="page-header">
          <p className="section-label">CHITKARA UNIVERSITY • 25CSE0203 • FINAL EVALUATION</p>
          <h1>Project Evaluation-III Guide (40 Marks)</h1>
          <p>
            VirtualVista is engineered for the Final Project Viva (Evaluation-III), covering all
            5 Project Work &amp; Viva rubrics (35 Marks) and Presentation rubrics (5 Marks).
          </p>
        </header>

        {/* Tab Switcher for Evaluator */}
        <div className="evaluator-tabs-nav" role="tablist">
          <button
            type="button"
            className={`evaluator-tab-btn ${activeTab === "rubrics" ? "active" : ""}`}
            onClick={() => setActiveTab("rubrics")}
            role="tab"
            aria-selected={activeTab === "rubrics"}
          >
            📋 Evaluation-III Rubrics (40 Marks)
          </button>
          <button
            type="button"
            className={`evaluator-tab-btn ${activeTab === "architecture" ? "active" : ""}`}
            onClick={() => setActiveTab("architecture")}
            role="tab"
            aria-selected={activeTab === "architecture"}
          >
            🏛️ Architecture, Testing &amp; Optimization
          </button>
          <button
            type="button"
            className={`evaluator-tab-btn ${activeTab === "syllabus" ? "active" : ""}`}
            onClick={() => setActiveTab("syllabus")}
            role="tab"
            aria-selected={activeTab === "syllabus"}
          >
            📚 72-Lecture Syllabus Mapping
          </button>
        </div>

        {/* TAB 1: RUBRICS (COMPONENT 1: 5 MARKS + COMPONENT 2: 35 MARKS = 40 MARKS) */}
        {activeTab === "rubrics" && (
          <section className="rubrics-section" aria-label="Evaluation-III Rubrics">
            <div className="rubrics-intro-banner">
              <div>
                <h2>Evaluation Component 2: Project Work and Viva-Voce (35 Marks)</h2>
                <p>
                  Every criterion from the Final Project Evaluation-III rubric mapped directly to
                  VirtualVista&apos;s verified implementation:
                </p>
              </div>
              <div className="total-marks-badge">
                <span>Final Total</span>
                <strong>40 Marks (35 + 5)</strong>
              </div>
            </div>

            <div className="rubrics-cards-grid">
              {evaluationIIIRubrics.map((r, idx) => (
                <article key={idx} className="rubric-card">
                  <div className="rubric-header">
                    <h3>{r.criteria}</h3>
                    <span className="rubric-score-tag">{r.marks}</span>
                  </div>
                  <p className="rubric-desc">{r.description}</p>
                  <div className="rubric-files">
                    <strong>Code Implementation:</strong>
                    <code>{r.files}</code>
                  </div>
                </article>
              ))}
            </div>

            <div className="presentation-rubric-card">
              <h3>Evaluation Component 1: Project Presentation (5 Marks)</h3>
              <div className="presentation-criteria-row">
                <div className="pres-item">
                  <strong>Understanding &amp; Communication (Max: 2 Marks)</strong>
                  <p>
                    Clearly explains problem statement, objectives, major features, technology
                    choices, and workflow; answers technical questions accurately.
                  </p>
                </div>
                <div className="pres-item">
                  <strong>Clarity, Organization &amp; Demonstration (Max: 2 Marks)</strong>
                  <p>
                    Logical live walkthrough: Home → Explore → Destination &amp; Live Weather →
                    Redux Cart → Validated Booking Form → Tests &amp; Build.
                  </p>
                </div>
                <div className="pres-item">
                  <strong>Engagement &amp; Professionalism (Max: 1 Mark)</strong>
                  <p>
                    Confident delivery, active audience engagement, and professional conduct.
                  </p>
                </div>
              </div>
            </div>

            <div className="eval-notes-card">
              <h3>Important Evaluation-III Guidelines</h3>
              <div className="eval-notes-grid">
                <div className="eval-note-item">
                  <strong>Team-Based Evaluation</strong>
                  Project remains team-based with clear individual ownership of assigned modules.
                </div>
                <div className="eval-note-item">
                  <strong>Mandatory GitHub Repository</strong>
                  Regular semester commits, clean folder structure, and deployment readiness.
                </div>
                <div className="eval-note-item">
                  <strong>Attendance &amp; Originality</strong>
                  Lab attendance is mandatory; every member must explain their code independently.
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: ARCHITECTURE, TESTING & PRODUCTION OPTIMIZATION */}
        {activeTab === "architecture" && (
          <section className="architecture-section" aria-label="Technical Architecture">
            <h2>React Architecture, Testing &amp; Production Optimizations</h2>
            <p className="arch-subtext">
              Demonstrating separation of concerns across local state, Context API, Redux Toolkit,
              code-split routing, REST API state handling, and automated testing:
            </p>

            <div className="architecture-comparison-grid">
              <div className="arch-card">
                <div className="arch-badge badge-local">Local State &amp; Memoization</div>
                <h3>Hooks &amp; Render Optimization</h3>
                <ul>
                  <li>Controlled form inputs &amp; validation in <code>BookTrip.jsx</code></li>
                  <li>DOM focus &amp; auto-scroll via <code>useRef</code></li>
                  <li><code>useMemo</code> &amp; <code>useCallback</code> for filtered/sorted lists</li>
                  <li><code>React.memo</code> on <code>DestinationCard</code>, <code>RatingStars</code>, <code>WeatherWidget</code></li>
                </ul>
              </div>

              <div className="arch-card">
                <div className="arch-badge badge-context">Context API &amp; REST</div>
                <h3>Global UI + Async Weather</h3>
                <ul>
                  <li><strong>ThemeContext:</strong> Light/Dark CSS variable toggle</li>
                  <li><strong>AuthContext:</strong> Session persistence &amp; <code>ProtectedRoute</code></li>
                  <li><strong>ToastContext:</strong> Accessible global alerts</li>
                  <li><strong>useWeather:</strong> Open-Meteo <code>fetch</code>, <code>AbortController</code>, loading/success/empty/error &amp; retry</li>
                </ul>
              </div>

              <div className="arch-card">
                <div className="arch-badge badge-redux">Redux Toolkit &amp; Testing</div>
                <h3>Store, Splitting &amp; Vitest + RTL</h3>
                <ul>
                  <li><strong>cartSlice:</strong> Immer reducers, selectors &amp; <code>checkoutBooking</code> thunk</li>
                  <li><strong>Code Splitting:</strong> <code>React.lazy()</code> + <code>&lt;Suspense&gt;</code> route chunks in <code>App.jsx</code></li>
                  <li><strong>Testing:</strong> Vitest + React Testing Library (<code>npm test</code>)</li>
                  <li><strong>Deployment:</strong> SPA fallback rules in <code>vercel.json</code> &amp; <code>_redirects</code></li>
                </ul>
              </div>
            </div>

            <div className="routing-architecture-card">
              <h3>React Router 7 Code-Split Navigation Architecture</h3>
              <p>
                VirtualVista lazy-loads secondary routes and nested tabs on demand via{" "}
                <code>React.lazy()</code> while keeping <code>/</code> eager for fast initial paint:
              </p>
              <div className="route-tree-display">
                <div className="tree-node">/ (Home - Hero, Highlights, Platform Stats)</div>
                <div className="tree-node">├── /explore (Lazy: Catalog, Debounce, Filter, Sort, Pagination)</div>
                <div className="tree-node">├── /book-trip (Lazy: Reusable Forms, Validation, Quote Estimator)</div>
                <div className="tree-node">├── /cart (Lazy: Redux Toolkit Shopping Cart &amp; Async Checkout)</div>
                <div className="tree-node">├── /favorites (Lazy: Saved Destinations with localStorage)</div>
                <div className="tree-node">├── /quiz/:id (Lazy: Dynamic Knowledge Quiz with Timer)</div>
                <div className="tree-node">├── /destination/:id (Lazy Layout with Nested &lt;Outlet /&gt;)</div>
                <div className="tree-child">├── index (Lazy: Overview &amp; 360° Tour)</div>
                <div className="tree-child">├── /tours (Lazy: Curated Packages &amp; Redux Cart Action)</div>
                <div className="tree-child">├── /weather (Lazy: Live Open-Meteo REST API + 3-Day Forecast)</div>
                <div className="tree-child">├── /itinerary (Lazy: Interactive Travel Checklist)</div>
                <div className="tree-child">└── /budget (Lazy: Trip Cost Estimator)</div>
                <div className="tree-node">├── /profile (Lazy + Protected via &lt;ProtectedRoute /&gt;)</div>
                <div className="tree-node">└── * (Lazy: Wildcard 404 Catch-All Page)</div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: 72-LECTURE SYLLABUS MATRIX */}
        {activeTab === "syllabus" && (
          <section className="syllabus-section" aria-label="Curriculum Matrix">
            <div className="section-title-box">
              <p className="section-label">COMPLETE CURRICULUM</p>
              <h2>72-Lecture Frontend Engineering-II Alignment</h2>
              <p>
                Mapping every lecture from the syllabus to its exact implementation in VirtualVista:
              </p>
            </div>

            <div className="syllabus-table-wrapper">
              <table className="syllabus-table">
                <thead>
                  <tr>
                    <th scope="col">Lectures</th>
                    <th scope="col">Curriculum Topics</th>
                    <th scope="col">VirtualVista Implementation</th>
                  </tr>
                </thead>
                <tbody>
                  {fullSyllabusModules.map((m, idx) => (
                    <tr key={idx}>
                      <td className="lectures-cell">
                        <strong>{m.lectures}</strong>
                      </td>
                      <td className="title-cell">
                        <strong>{m.title}</strong>
                      </td>
                      <td className="topics-cell">{m.topics}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default About;
