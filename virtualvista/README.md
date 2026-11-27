# 🌍 VirtualVista - Virtual Tourism & Travel Exploration Platform
> **Chitkara University • Front End Engineering-II (25CSE0203)**
> **Project-Based Evaluation-II (Lectures 1–72 Comprehensive Architecture)**

VirtualVista is a production-quality, responsive React Single Page Application (SPA) designed to demonstrate mastery across the entire 72-lecture frontend engineering curriculum. It combines responsive semantic design, live REST API integration, state management across Context API and Redux Toolkit, reusable form input controls with real-time validation, dynamic budget calculations, nested routes with `<Outlet />`, route guards, breadcrumb navigation, and an AI travel assistant.

---

## 🎯 Evaluation-II Rubrics Matrix (30 Marks Total)

### Evaluation Component 1: Presentation (5 Marks)
- **Understanding and Communication (2 Marks)**: Clear articulation of project goals, technical choices, and state architecture.
- **Clarity and Organization (2 Marks)**: Structured presentation flow from exploration to Redux shopping cart and form validation.
- **Engagement and Enthusiasm (1 Mark)**: Confident delivery with deep insights into modern React best practices.

### Evaluation Component 2: Project Work & Viva (25 Marks)

| Criteria | Max Score | Implementation Highlights | Code Files |
| :--- | :---: | :--- | :--- |
| **1. React-Navigation layout & page structure** | **7–8 Marks** | React Router 7, SPA layout shell, dynamic routes (`/destination/:id`, `/quiz/:id`), nested sub-routes (`<Outlet />`), route guards (`<ProtectedRoute>`), breadcrumbs navigation, query param sync (`useSearchParams`), 404 wildcard. | `src/App.jsx`<br>`src/components/Breadcrumbs.jsx`<br>`src/pages/Destination.jsx`<br>`src/components/Navbar.jsx` |
| **2. Context API & State architecture in React apps** | **6–8 Marks** | Multi-tier state architecture: local state (`useState`), Context API for low-frequency global state (`AuthContext`, `ThemeContext`, `ToastContext`), custom hook abstractions (`useAuth`, `useTheme`, `useToast`), and clean separation from Redux. | `src/context/AuthContext.jsx`<br>`src/context/ThemeContext.jsx`<br>`src/context/ToastContext.jsx`<br>`src/hooks/use*.js` |
| **3. Intro to Redux Toolkit (RTK)** | **3–5 Marks** | Centralized store via `configureStore()`, `cartSlice` with `createSlice()`, immutable state via Immer, promo voucher logic, memoized selectors, and asynchronous thunk `checkoutBooking` handling pending, fulfilled, and rejected states. | `src/redux/store.js`<br>`src/redux/slices/cartSlice.js`<br>`src/redux/hooks.js`<br>`src/pages/Cart.jsx`<br>`src/pages/destination-tabs/DestinationToursTab.jsx` |
| **4. Form handling in React** | **3–4 Marks** | Reusable input components (`InputField`, `SelectField`, `TextareaField`, `CheckboxField`), touched validation on blur, regex verification (email, 10-digit phone), cross-field departure/return date validation, and auto-dispatch to Redux store. | `src/pages/BookTrip.jsx`<br>`src/components/forms/*` |

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Run Linter
```bash
npm run lint
```

---

## 📑 72-Lecture Curriculum-to-Code Matrix

| Module | Lectures | Curriculum Topics | VirtualVista Code Implementation |
| :--- | :---: | :--- | :--- |
| **Module 1** | **1–6** | HTML5 Semantic tags, ARIA, CSS3 Box Model, Flexbox, Grid, Media Queries, Dark/Light mode | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, CSS Grid, Flexbox in `src/index.css` |
| **Module 2** | **7–12** | JS Fundamentals (`let`/`const`, arrays, objects, `map`/`filter`/`reduce`), DevTools, Git | `src/data/destinations.js`, statistical aggregations in `src/pages/Home.jsx` |
| **Module 3** | **13–18** | ES6+, Promises, `async`/`await`, `fetch()` API, Browser Storage (`localStorage`) | Open-Meteo REST API in `src/hooks/useWeather.js`, Itinerary checklist in `src/components/ItineraryPlanner.jsx`, `useLocalStorage.js` |
| **Module 4** | **19–24** | Handling Events, Forms, Controlled Components, Vite setup, Counter UI | `src/components/BudgetCalculator.jsx`, controlled search & filters in `src/pages/Explore.jsx` |
| **Module 5** | **25–30** | React Architecture, JSX, Props, State (`useState`), List Rendering with Keys, Conditional Rendering | Reusable component tree, `.map()` with unique keys, ternary & logical rendering |
| **Module 6** | **31–36** | `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, Custom Hooks, Lifting State | `useWeather.js`, `useLocalStorage.js`, `useDebounce.js`, `useRef` auto-focus & chat scroll, `useMemo` filter/sort, `useCallback` favorite toggler |
| **Module 7** | **37–42** | React Router 7, `BrowserRouter`, Dynamic Routes (`useParams`), Nested Routes (`<Outlet />`), Protected Routes, 404 | Dynamic routing in `src/App.jsx`, nested tabs in `src/pages/destination-tabs/`, `<ProtectedRoute>` in `src/components/ProtectedRoute.jsx` |
| **Module 8** | **43–48** | Navigation layout, Multi-page SPA design, Breadcrumbs, Route transitions | `src/components/Navbar.jsx`, `src/components/Breadcrumbs.jsx`, `src/components/ScrollToTop.jsx` |
| **Module 9** | **49–54** | Context API, State architecture, Redux Toolkit, Async state & error handling | `src/redux/store.js`, `src/redux/slices/cartSlice.js`, `AuthContext.jsx`, `ThemeContext.jsx`, `ToastContext.jsx` |
| **Module 10** | **55–60** | Form handling in React, Validation strategies, Reusable input components | Reusable component library in `src/components/forms/`, touched validation on blur, regex patterns in `src/pages/BookTrip.jsx` |
| **Module 11** | **61–66** | Modals, tabs, dropdowns, toast notifications, search/filter/sort patterns | Accessible `Modal.jsx`, `ToastContainer.jsx`, nested tabs, sort & category filters |
| **Module 12** | **67–72** | REST APIs, Debounce, Pagination, loading & error states | `src/hooks/useDebounce.js`, Open-Meteo REST API, catalog pagination bar in `src/pages/Explore.jsx` |

---

## 🎓 Viva Preparation & Evaluator Guide
For complete lecture explanations, state architecture diagrams, presentation script, and 30+ model viva questions & answers, refer to:
- **[PROJECT_EVALUATION_II_VIVA_GUIDE.md](./PROJECT_EVALUATION_II_VIVA_GUIDE.md)**
