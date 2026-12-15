# 🌍 VirtualVista - Virtual Tourism & Travel Exploration Platform
> **Chitkara University • Front End Engineering-II (25CSE0203)**  
> **Final Project Evaluation-III (40 Marks Total • Component 1: 5 Marks + Component 2: 35 Marks)**

VirtualVista is a production-ready, responsive React Single Page Application (SPA) built for the 72-lecture Front End Engineering-II curriculum. It integrates semantic HTML5/CSS3, ES6+ modular JavaScript, React Router 7 nested & protected routes, Context API + Redux Toolkit state management, live Open-Meteo REST API integration with full async state handling, controlled forms with multi-layer validation, route-level code splitting (`React.lazy` + `Suspense`), component memoization (`React.memo`), automated tests (Vitest + React Testing Library), and SPA deployment configuration.

---

## 🎯 Final Evaluation-III Rubrics Matrix (40 Marks Total)

### Component 1: Project Presentation (5 Marks)
- **Understanding and Communication (Max: 2 Marks)**: Explains problem, objectives, features, technology choices, and workflow clearly; answers questions accurately.
- **Clarity, Organization, and Demonstration (Max: 2 Marks)**: Logical live demo flow across Explore, Destination tabs, Weather API, Redux Cart, Validated Form, and Test/Build verification.
- **Engagement and Professionalism (Max: 1 Mark)**: Confident delivery and professional conduct.

### Component 2: Project Work and Viva-Voce (35 Marks)

| Criteria | Max Score | Implementation Highlights | Key Files |
| :--- | :---: | :--- | :--- |
| **1. UI Design, Responsive Styling & Core JavaScript** | **8 Marks** | Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), CSS3 Flexbox/Grid, responsive breakpoints, dark/light theme variables, ES6+ modules, destructuring, spread/rest, `map`/`filter`/`reduce`/`Set`. | `index.html`, `src/index.css`, `src/pages/Home.jsx`, `src/data/destinations.js` |
| **2. React Architecture, Components, Routing & State Management** | **10 Marks** | Functional components, `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, dynamic & nested routing (`<Outlet />`), `<ProtectedRoute>`, `useSearchParams`, Context API (`AuthContext`, `ThemeContext`, `ToastContext`), Redux Toolkit (`cartSlice`, `checkoutBooking`), controlled forms with validation. | `src/App.jsx`, `src/context/*`, `src/redux/*`, `src/pages/Destination.jsx`, `src/pages/BookTrip.jsx` |
| **3. REST API Integration & Asynchronous Workflows** | **5 Marks** | Live Open-Meteo REST API with `fetch()`, `async/await`, `AbortController` cleanup, explicit **loading, success, empty, and error** states, 3-day outlook, and manual Retry/Refresh. | `src/hooks/useWeather.js`, `src/components/WeatherWidget.jsx` |
| **4. Testing, Code Quality, GitHub Practices & Deployment** | **7 Marks** | Vitest + React Testing Library unit/integration/UI tests, `React.lazy()` + `<Suspense>` code splitting, `React.memo`, `oxlint`, clean folder structure, GitHub commits, Vercel/Netlify SPA rewrites. | `src/test/*.test.js(x)`, `src/App.jsx`, `src/components/PageLoader.jsx`, `vercel.json`, `public/_redirects` |
| **5. Individual Technical Viva and Contribution** | **5 Marks** | Individual code walkthrough, architecture justification, and technical viva readiness. | `PROJECT_EVALUATION_III_VIVA_GUIDE.md` |

---

## 🚀 Quick Start & Verification Commands

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Run Automated Tests (Vitest + React Testing Library)
```bash
npm test
```

### 4. Run Linter
```bash
npm run lint
```

### 5. Build Code-Split Production Bundle
```bash
npm run build
npm run preview
```

---

## 🎓 Viva Preparation & Evaluator Guide
For the complete Evaluation-III rubric breakdown, presentation flow, and viva Q&A, refer to:
- **[PROJECT_EVALUATION_III_VIVA_GUIDE.md](./PROJECT_EVALUATION_III_VIVA_GUIDE.md)**
