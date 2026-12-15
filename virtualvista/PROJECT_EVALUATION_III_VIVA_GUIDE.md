# VirtualVista — Final Project Evaluation-III & Viva Guide (40 Marks)
> **Course:** Front End Engineering-II (`25CSE0203`) — Chitkara University  
> **Evaluation:** Project Evaluation-III (Final Project Viva — 40 Marks Total)

---

## 1. Marks Breakdown (40 Marks)

### Component 1: Project Presentation (5 Marks)
1. **Understanding and Communication (2 Marks)**: Problem statement (virtual global tourism + trip planning), objectives, feature set, tech choices (React 19, Vite, React Router 7, Context API, Redux Toolkit, Vitest + RTL), and workflow.
2. **Clarity, Organization, and Demonstration (2 Marks)**: Structured live demo from `/` → `/explore` → `/destination/paris` (Overview, Tours, Live Weather, Itinerary, Budget) → `/cart` → `/book-trip` → `/about`.
3. **Engagement and Professionalism (1 Mark)**: Confident walkthrough and clear Q&A responses.

### Component 2: Project Work and Viva-Voce (35 Marks)
1. **UI Design, Responsive Styling & Core JavaScript (8 Marks)**
   - Semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) and ARIA attributes.
   - CSS3 Box Model, Flexbox, CSS Grid, mobile-first breakpoints, and CSS custom properties (`--bg-surface`, `--color-primary`, `[data-theme="dark"]`).
   - ES6+ modules, destructuring, spread/rest, arrow functions, `Promises` / `async` / `await`, and array methods (`map`, `filter`, `reduce`, `Set`).
2. **React Architecture, Components, Routing & State Management (10 Marks)**
   - Hooks: `useState`, `useEffect`, `useRef` (auto-focus search & chat scroll), `useMemo`, `useCallback`.
   - Routing: Dynamic `/destination/:id` and `/quiz/:id` (`useParams`), nested `<Outlet />` with `useOutletContext`, `useSearchParams` URL sync, `<ProtectedRoute />`, and `*` 404 fallback.
   - State Separation: Context API (`ThemeContext`, `AuthContext`, `ToastContext`) for low-frequency global UI state vs Redux Toolkit (`cartSlice` + Immer + selectors + `checkoutBooking` async thunk) for cart/checkout state.
   - Controlled Forms: `BookTrip.jsx` with reusable `InputField`, `SelectField`, `TextareaField`, `CheckboxField`, touched-on-blur validation, regex email/phone checks, and cross-field date comparison.
3. **REST API Integration & Asynchronous Workflows (5 Marks)**
   - `src/hooks/useWeather.js` fetches live weather + 3-day outlook from Open-Meteo (`https://api.open-meteo.com/v1/forecast`).
   - Cancels stale/unmounted requests using `AbortController`.
   - `src/components/WeatherWidget.jsx` renders all four explicit states:
     - **Loading** (`role="status"` spinner)
     - **Success** (current temperature, wind, high/low, 3-day forecast strip, Refresh button)
     - **Empty** (missing coordinates or empty payload with Refresh button)
     - **Error** (`role="alert"` message with Retry Forecast button)
4. **Testing, Code Quality, GitHub Practices & Deployment (7 Marks)**
   - **Automated Testing (`npm test`)**: Vitest + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`):
     - `src/test/cartSlice.test.js` — Redux reducers, promo codes, memoized selectors, `checkoutBooking` async thunk.
     - `src/test/WeatherWidget.test.jsx` — Mocked `fetch` verifying loading, success, empty, error, and retry transitions.
     - `src/test/BookTrip.test.jsx` — Empty submit validation, blur regex/date errors, valid submission dispatching to Redux.
     - `src/test/Explore.test.jsx` — Catalog rendering, category filter, and debounced search.
   - **Production Optimizations**:
     - Route & nested-tab **code splitting / lazy loading** via `React.lazy()` and `<Suspense fallback={<PageLoader />}>` in `src/App.jsx`.
     - **Component memoization** via `React.memo` on `DestinationCard`, `RatingStars`, and `WeatherWidget`.
   - **Deployment Config**: `vercel.json` and `public/_redirects` for clean SPA deep-link routing in production.
5. **Individual Technical Viva and Contribution (5 Marks)**
   - Be ready to explain the exact file(s) you authored, why each hook or state layer was chosen, and how tests and production chunks work.

---

## 2. Live Demo Checklist (Recommended Order)
1. **Home (`/`)**: Hero search, dynamic stats (`reduce`/`Set`), continent spotlight, quick Redux `Add to Cart` updating the Navbar badge.
2. **Explore (`/explore`)**: Debounced search (`useDebounce`), category filter, sort, URL query sync (`useSearchParams`), pagination.
3. **Destination (`/destination/paris`)**: Nested `<Outlet />` tabs — especially **Live Weather** (show network fetch + Refresh) and **Tours & Bookings** (Redux dispatch).
4. **Cart (`/cart`)**: Quantity controls, promo code (`VISTA20`, `CHITKARA15`), async thunk checkout (`checkoutBooking`).
5. **Book Trip (`/book-trip`)**: Show `onBlur` validation, invalid email/phone/date errors, and successful custom package submission into Redux cart.
6. **About (`/about`)**: Show the Evaluation-III (40 Marks) rubric mapping & architecture breakdown.
7. **Terminal Verification**: Run `npm test`, `npm run lint`, and `npm run build` to prove passing tests and code-split JS chunks.
