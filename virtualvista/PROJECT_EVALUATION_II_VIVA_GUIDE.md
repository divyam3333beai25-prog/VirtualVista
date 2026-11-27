# 🎓 VirtualVista - Project-Based Evaluation-II (Viva & Rubrics Guide)
> **Chitkara University • Front End Engineering-II (25CSE0203)**  
> **Course Weightage: 30 Marks (Presentation: 5 Marks | Project Work & Viva: 25 Marks)**  
> **Evaluation Period: 26th – 30th August 2026**

---

## 📌 Executive Summary

VirtualVista is a production-grade React Single Page Application (SPA) designed to demonstrate complete mastery across all **72 lectures** of the Front End Engineering-II curriculum.

This guide provides everything needed to score **30/30 (Excellent across all rubrics)**:
1. **Component 1 (5 Marks):** Presentation structure, live demo script, and pitch tips.
2. **Component 2 (25 Marks):** In-depth technical breakdown of all 4 evaluated rubrics.
3. **Lectures 1–72 Mapping:** Direct file-to-syllabus reference table.
4. **Top 30 Viva Questions & Model Answers:** Evaluator-proven technical responses.

---

## 🏆 Evaluation Component 1: Presentation (5 Marks Guide)

### Rubric Breakdown:
- **Understanding and Communication (2 Marks):** Clear, structured articulation of the problem, technical stack, state architecture, and user workflows.
- **Clarity and Organization (2 Marks):** Well-paced presentation flow, using the live application as a visual aid to prove each concept.
- **Engagement and Enthusiasm (1 Mark):** Confident delivery, proactive defense of architectural trade-offs (e.g. Context API vs Redux Toolkit).

### ⏱️ Recommended 5-Minute Live Presentation Script

#### Minute 0:00 – 1:00 | Project Overview & Navigation (Rubric 1)
> *"Good morning/afternoon, professors. Today I am presenting **VirtualVista**, a virtual tourism and trip booking platform engineered in React 19, React Router 7, and Redux Toolkit.  
> As you can see on the screen, VirtualVista is a complete multi-page Single Page Application. Notice our dynamic navigation bar: active routes are styled via `NavLink`, and we have breadcrumb navigation that dynamically traces our location across deep route hierarchies."*
- **Action:** Open Home page `http://localhost:5173/`, click **Explore**, show URL query params updating (`/explore?category=Europe`), and point out the Breadcrumbs (`Home / Explore Destinations`).

#### Minute 1:00 – 2:15 | Routing, Nested Routes & REST API (Rubrics 1 & 2)
> *"Let's explore a destination, for example, Paris. When I click Paris, React Router extracts the dynamic URL parameter `:id` using `useParams()`.  
> Inside `/destination/paris`, notice we have nested sub-routes rendered via `<Outlet />`:
> 1. The default Overview with 360° tour preview.
> 2. The **Tours & Bookings tab**, integrated with our Redux store.
> 3. The **Live Weather tab**, which makes an asynchronous REST API call to Open-Meteo using `fetch()` and `async/await`.
> 4. The **Itinerary Checklist**, which persists to browser `localStorage` via a custom hook.
> 5. The **Trip Budget Estimator**, utilizing controlled numeric inputs."*
- **Action:** Click Paris → click **Live Weather** (show real-time temperature loading) → click **Tours & Bookings**.

#### Minute 2:15 – 3:30 | Redux Toolkit Centralized Store (Rubric 3)
> *"Now let's examine our **Redux Toolkit** implementation. In our Tours tab, we have curated travel experiences. When I select 2 guests for the 'Eiffel Tower Summit Tour' and click 'Add to Cart', an action is dispatched to our centralized Redux store (`cartSlice.js`).  
> Notice that the Navbar cart badge immediately updates to 2 items, and a toast notification appears via our Context API.  
> Let's go to `/cart`. Here in our Redux Trip Cart:
> - Derived totals are computed using memoized Redux selectors.
> - We can update ticket counts or apply promo codes like `VISTA20` for an immediate 20% discount.
> - When I click 'Complete Booking', an asynchronous thunk (`checkoutBooking`) is dispatched using `createAsyncThunk`. Notice the pending loading state while it simulates network latency, followed by the fulfilled state displaying a confirmed booking reference number."*
- **Action:** Add tour to cart → show Navbar badge → go to `/cart` → apply `VISTA20` promo → click Complete Booking → show confirmation reference code.

#### Minute 3:30 – 4:30 | Form Handling & Validation Strategies (Rubric 4)
> *"Next, let's examine our advanced form handling in `/book-trip`.  
> We implemented a reusable form component library: `InputField`, `SelectField`, `TextareaField`, and `CheckboxField`.  
> We use a 3-layer validation strategy:
> 1. **Touched Validation on Blur:** Input errors only appear after the user interacts with and leaves the field, preventing premature error flashing.
> 2. **Real-time Clearing on Change:** As soon as the user corrects their input, the error clears immediately.
> 3. **Submit Sweep:** Cross-field checks (such as verifying that the Return Date is on or after the Departure Date, and regex validation for 10-digit phone numbers and email) prevent invalid submissions.  
> Upon submission, the configured package is automatically formatted and dispatched into the Redux cart."*
- **Action:** Go to `/book-trip`, blur an empty field to show error, type to clear error, set return date earlier than departure to demonstrate cross-field validation, then submit to show success.

#### Minute 4:30 – 5:00 | Architecture Summary & Conclusion
> *"In summary, VirtualVista separates concerns cleanly: local state for form inputs and toggles, Context API for low-frequency global state like Theme, Authentication, and Toasts, and Redux Toolkit for complex, high-frequency relational trip bookings. Thank you, and I am now ready for your viva questions."*

---

## 🔬 Component 2: Project Work and Viva (25 Marks Breakdown)

### 1. React-Navigation Layout and Page Structure (7–8 Marks)
**Evaluator Focus:** Multi-page SPA structure, route configuration, nested routes, route parameters, protected route guards, and URL synchronization.

#### Technical Details in Code:
- **Router Configuration (`src/App.jsx`):**
  Uses React Router 7's `<BrowserRouter>`, `<Routes>`, and `<Route>` to declare top-level and nested route hierarchies without full page reloads.
- **Dynamic Route Matching (`useParams`):**
  - `/destination/:id`: Dynamic parameter `:id` is extracted in `Destination.jsx` using `const { id } = useParams();` to locate the matching destination object in `destinations.js`.
  - `/quiz/:id`: Dynamically renders landmark-specific quiz questions.
- **Nested Routes & Layout Shell (`<Outlet />`):**
  - Inside `App.jsx`, `/destination/:id` defines child routes:
    ```jsx
    <Route path="/destination/:id" element={<Destination />}>
      <Route index element={<DestinationOverview />} />
      <Route path="tours" element={<DestinationToursTab />} />
      <Route path="weather" element={<DestinationWeatherTab />} />
      <Route path="itinerary" element={<DestinationItineraryTab />} />
      <Route path="budget" element={<DestinationBudgetTab />} />
    </Route>
    ```
  - `Destination.jsx` renders `<Outlet context={{ destination }} />`. Child tabs read the parent destination via `useOutletContext()`, eliminating redundant data fetching or prop drilling.
- **Route Guard / Protected Routes (`src/components/ProtectedRoute.jsx`):**
  - Protects `/profile`.
  - Reads `isAuthenticated` from `useAuth()`.
  - If unauthenticated, executes `<Navigate to="/login" state={{ from: location }} replace />`. Upon login, `Login.jsx` inspects `location.state?.from` and redirects the user back to the originally requested route.
- **Hierarchical Breadcrumbs (`src/components/Breadcrumbs.jsx`):**
  - Reads `location.pathname` via `useLocation()`, splits segments, and maps them to semantic breadcrumb links with `aria-label="Breadcrumb"`.
- **Query Parameter Synchronization (`useSearchParams` in `src/pages/Explore.jsx`):**
  - Search keyword, continent filter, and sort order are synchronized bi-directionally with the browser URL (e.g. `/explore?category=Asia&search=Tokyo&sort=rating`), enabling bookmarkable and shareable filter states.

---

### 2. Context API and State Architecture in React Apps (6–8 Marks)
**Evaluator Focus:** Understanding the four tiers of React state, preventing prop drilling, and defending architectural boundaries.

#### State Architecture Matrix:
```
┌────────────────────────────────────────────────────────────────────────┐
│                        REACT STATE ARCHITECTURE                         │
├─────────────────┬───────────────────┬──────────────────┬───────────────┤
│   State Tier    │     Tool Used     │   Primary Uses   │ Code Location │
├─────────────────┼───────────────────┼──────────────────┼───────────────┤
│ 1. Local State  │ useState, useRef  │ Form inputs,     │ BookTrip.jsx, │
│                 │                   │ active tabs,     │ Chatbot.jsx,  │
│                 │                   │ DOM focus refs   │ Explore.jsx   │
├─────────────────┼───────────────────┼──────────────────┼───────────────┤
│ 2. Shared State │ Lifting State Up  │ Filter query to  │ Explore.jsx,  │
│                 │ Props Passing     │ child cards      │ Home.jsx      │
├─────────────────┼───────────────────┼──────────────────┼───────────────┤
│ 3. Global Low-  │ Context API       │ Dark/Light mode, │ ThemeContext, │
│    Frequency    │ (createContext,   │ User auth,       │ AuthContext,  │
│                 │ useContext)       │ Toast alerts     │ ToastContext  │
├─────────────────┼───────────────────┼──────────────────┼───────────────┤
│ 4. Global High- │ Redux Toolkit     │ Trip bookings,   │ store.js,     │
│    Frequency    │ (configureStore,  │ tour quantities, │ cartSlice.js  │
│    & Async      │ createSlice)      │ promo codes,     │               │
│                 │                   │ async checkout   │               │
└─────────────────┴───────────────────┴──────────────────┴───────────────┘
```

#### Context API Best Practices Implemented:
1. **Separation of Context and Provider:** Context objects are declared in dedicated modules (`themeContext.js`, `authContext.js`, `toastContext.js`) to support React Fast Refresh without warnings.
2. **Custom Hook Encapsulation:** Components never call `useContext(AuthContext)` directly; they consume `useAuth()`, `useTheme()`, and `useToast()`, which contain defensive checks:
   ```javascript
   export function useAuth() {
     const context = useContext(AuthContext);
     if (!context) throw new Error("useAuth must be used within an AuthProvider");
     return context;
   }
   ```
3. **Preventing Re-Render Cascades:** Functions exposed in context values (`toggleTheme`, `login`, `logout`, `showToast`) are wrapped in `useCallback` to maintain reference stability across renders.

---

### 3. Intro to Redux Toolkit (RTK) (3–5 Marks)
**Evaluator Focus:** Effective implementation of `@reduxjs/toolkit` and `react-redux`, store setup, slice design, Immer immutability, selectors, and async thunks.

#### Technical Details in Code:
- **Centralized Store (`src/redux/store.js`):**
  Configured using `configureStore()`. Automatically combines reducers, enables Redux DevTools, and bundles `redux-thunk` middleware without extra boilerplate.
- **Slice Architecture (`src/redux/slices/cartSlice.js`):**
  Created via `createSlice({ name: "cart", initialState, reducers, extraReducers })`.
- **Immer Immutability:**
  Inside reducers like `addToCart` and `updateQuantity`, we write direct mutation code (`item.quantity += 1` or `state.items.push(newItem)`). Under the hood, Immer intercepts mutations on a proxy state and produces a completely new, frozen immutable state tree.
- **Asynchronous Thunk (`checkoutBooking`):**
  Created using `createAsyncThunk("cart/checkoutBooking", async (payload, { getState, rejectWithValue }) => ...)`:
  - Simulates server payment verification and reservation confirmation with `1200ms` delay.
  - Generates a unique booking code (`VV-2026-XXXXXX`).
  - Handled cleanly in `extraReducers(builder => ...)`:
    - `.addCase(checkoutBooking.pending)`: Sets `state.status = 'loading'`.
    - `.addCase(checkoutBooking.fulfilled)`: Sets `state.status = 'succeeded'`, empties `state.items`, and stores confirmed order details.
    - `.addCase(checkoutBooking.rejected)`: Sets `state.status = 'failed'` and stores error message.
- **Derived Selectors:**
  - `selectCartCount`: Computes total tickets across all experiences using `.reduce()`.
  - `selectCartSubtotal`: Sums `price * quantity` for all items.
  - `selectDiscountAmount`: Dynamically applies promo code percentage (e.g. `VISTA20` = 20%).
  - `selectCartTotal`: Returns final payable price after discount.
- **UI Integration:**
  - `Navbar.jsx`: Subscribes to `selectCartCount` to render an animated notification badge.
  - `DestinationToursTab.jsx`: Renders bookable tour packages for the current destination and dispatches `addToCart`.
  - `Cart.jsx`: Full shopping cart view with quantity adjustment, promo code input, and checkout trigger.

---

### 4. Form Handling in React (3–4 Marks)
**Evaluator Focus:** Controlled components, reusable input component abstractions, validation strategies, and user experience.

#### Technical Details in Code:
- **Controlled Components Philosophy (`src/pages/BookTrip.jsx`):**
  All form input values are driven by React state (`formData` object) rather than DOM state. React is the single source of truth.
- **Reusable Form Component Library (`src/components/forms/`):**
  - `InputField.jsx`: Supports text, email, tel, date, number. Includes label, prefix icon, helper text, and accessible `aria-invalid` / `aria-describedby` tags.
  - `SelectField.jsx`: Accessible dropdown wrapper with placeholder option and option list mapping.
  - `TextareaField.jsx`: Multi-line input with real-time character counter (`${length}/300`).
  - `CheckboxField.jsx`: Custom accessible checkbox with keyboard navigation and error highlight.
- **3-Tier Validation Strategy:**
  1. **Touched State on Blur:** Field errors are conditionally rendered only if `touched[fieldName]` is true:
     ```jsx
     const isInvalid = Boolean(touched && error);
     ```
     This prevents aggressive error messages before the user has finished typing.
  2. **Instant Error Clearing on Change:** As the user types in `handleInputChange`, the field state updates and errors recalculate, immediately clearing visual errors once requirements are met.
  3. **Submit Sweep:** Clicking submit sets all fields to `touched: true`. If `Object.keys(errors).length > 0`, submission is halted and an error toast notification is dispatched.
- **Regex & Cross-Field Validations:**
  - Full Name: At least 3 characters, alphabetic characters and spaces only (`/^[a-zA-Z\s'-]+$/`).
  - Email: RFC-compliant structure (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
  - Phone: Exactly 10 digits (`/^\d{10}$/`).
  - Dates: Departure date cannot be in the past (`departureDate >= today`), and Return Date must be on or after Departure Date (`returnDate >= departureDate`).
  - Number of Travelers: Integer bounded between 1 and 10.
  - Terms Agreement: Checkbox must be explicitly checked.
- **Dynamic Pricing Derivation:**
  As the user changes dates, package tiers, and traveler counts, `useMemo` dynamically computes the total trip duration and estimated quote in real-time.

---

## 📚 Complete 72-Lecture Curriculum Matrix

| Lecture Range | Curriculum Syllabus Topic | VirtualVista Implementation & Files |
| :---: | :--- | :--- |
| **1–6** | HTML5 Semantic tags, ARIA accessibility, CSS3 Box Model, Flexbox, Grid, Media Queries, Dark/Light mode tokens | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` across all components; CSS Grid catalog and stats; responsive media queries in `src/index.css`. |
| **7–12** | JS Fundamentals (`let`/`const`, arrays, objects, `map`/`filter`/`reduce`), DevTools, Git basics, static landing page | Destination model in `src/data/destinations.js`; dynamic stats computed with `.reduce()` and `new Set()` in `src/pages/Home.jsx`. |
| **13–18** | ES6+, Destructuring, Promises, `async`/`await`, `fetch()` API, Browser Storage (`localStorage`), Interactive to-do app | Live Open-Meteo REST API in `src/hooks/useWeather.js`; Interactive Travel Itinerary / Checklist in `src/components/ItineraryPlanner.jsx`; `useLocalStorage.js`. |
| **19–24** | Handling Events, Forms, Controlled Components, React with Vite, Counter / Interactive Card UI | Trip Cost & Travelers counter in `src/components/BudgetCalculator.jsx`; controlled search inputs in `src/pages/Explore.jsx`. |
| **25–30** | React Architecture, JSX, Props destructuring, State (`useState`), List Rendering with unique keys, Conditional Rendering | Modular components (`DestinationCard`, `RatingStars`, `WeatherWidget`); `.map()` rendering with unique `key` props; ternary & logical `&&` renders. |
| **31–36** | `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, Custom Hooks, Lifting State Up, Prop Drilling basics | `useWeather` (REST API), `useLocalStorage`, `useDebounce`; `useRef` auto-focus & chat scroll; `useMemo` filter/sort; `useCallback` favorite toggle. |
| **37–42** | React Router 7, `BrowserRouter`, `Routes`, `Route`, Dynamic Routes (`useParams`), Nested Routes (`<Outlet />`), Protected Routes, 404 | Dynamic routing in `src/App.jsx`; nested tabs in `/destination/:id`; Route Guard `<ProtectedRoute>` for `/profile`; 404 catch-all `NotFound.jsx`. |
| **43–48** | Navigation layout & page structure, Multi-page SPA design, Breadcrumbs, Route transitions | Persistent layout shell in `Navbar.jsx` & `Footer.jsx`; hierarchical breadcrumb trail in `Breadcrumbs.jsx`; `ScrollToTop.jsx` navigation handler. |
| **49–54** | Context API, State architecture, Global vs local state, Redux Toolkit, Async state & error handling | Centralized store in `src/redux/store.js`; `cartSlice.js` with `createAsyncThunk`; Context API (`AuthContext`, `ThemeContext`, `ToastContext`). |
| **55–60** | Form handling in React, Validation strategies, Reusable input components | Reusable component library (`InputField`, `SelectField`, `TextareaField`, `CheckboxField`); touched on-blur validation; regex validation in `BookTrip.jsx`. |
| **61–66** | Modals, tabs, dropdowns, toast notifications, search/filter/sort patterns | Reusable `Modal.jsx`; nested tab navigation in `Destination.jsx`; `ToastContainer.jsx` notification alerts; sort & region filter chips in `Explore.jsx`. |
| **67–72** | Consuming REST APIs with `fetch`/`async`/`await`, Loading states, error handling, Pagination, debounce | `src/hooks/useDebounce.js` (250ms keystroke debounce); Open-Meteo REST API with cleanup; catalog pagination bar (6 items/page) in `Explore.jsx`. |

---

## 🎯 Top 30 Viva Questions & Model Answers

### Category A: React Navigation & Layout (Rubric 1)

#### Q1: What is the difference between client-side routing and server-side routing?
> **Answer:** In traditional server-side routing, every URL change triggers an HTTP request to the web server, resulting in a full HTML page reload. In client-side routing (using React Router), the browser's HTML5 History API intercepts navigation. React dynamically swaps components in and out of the Virtual DOM without requesting a new HTML document, delivering instant transitions and preserving application state.

#### Q2: How did you implement nested routes with `<Outlet />`?
> **Answer:** In `src/App.jsx`, the parent route `/destination/:id` wraps child routes (`tours`, `weather`, `itinerary`, `budget`). In `src/pages/Destination.jsx`, the layout renders `<Outlet context={{ destination }} />`. The child tab components (e.g. `DestinationWeatherTab.jsx`) call `useOutletContext()` to consume the shared destination object without prop drilling.

#### Q3: How do Dynamic Routes with `useParams` work in your project?
> **Answer:** In `App.jsx`, we define routes with parameter tokens: `<Route path="/destination/:id" element={<Destination />} />`. Inside `Destination.jsx`, we extract this parameter using `const { id } = useParams();`. We then query our destination dataset (`destinations.find(d => d.id === id)`) to dynamically render the correct landmark details.

#### Q4: How does your `<ProtectedRoute>` route guard work?
> **Answer:** In `src/components/ProtectedRoute.jsx`, the component wraps protected routes like `/profile`. It inspects `isAuthenticated` from our `AuthContext`. If true, it renders the protected `children`. If false, it renders `<Navigate to="/login" state={{ from: location }} replace />`. This remembers where the user was attempting to go so `Login.jsx` can seamlessly redirect them back upon successful sign-in.

#### Q5: How do URL query parameters work with `useSearchParams`?
> **Answer:** In `src/pages/Explore.jsx`, we call `const [searchParams, setSearchParams] = useSearchParams();`. When the user filters by continent or searches, we call `setSearchParams({ category, search, sort })`, which serializes state into the URL query string (`/explore?category=Asia&search=Tokyo`). This enables bookmarking, sharing, and browser back/forward history support.

---

### Category B: Context API & State Architecture (Rubric 2)

#### Q6: When should you use Context API versus Redux Toolkit?
> **Answer:**
> - **Context API** is ideal for **low-frequency, broadcast global state** that changes infrequently, such as UI theme (`ThemeContext`), user authentication session (`AuthContext`), or global alert triggers (`ToastContext`). Context API is built directly into React and requires no additional dependencies.
> - **Redux Toolkit** is ideal for **high-frequency, complex, relational, or asynchronous state**, such as our Trip Shopping Cart (`cartSlice`). Redux Toolkit optimizes re-renders by allowing components to subscribe only to specific slices of state via selectors, provides built-in middleware for async operations (`createAsyncThunk`), and supports time-travel debugging via Redux DevTools.

#### Q7: What causes the "Context re-render problem" and how did you prevent it?
> **Answer:** When any value provided by a `<Context.Provider value={{ ... }}>` changes, all components calling `useContext` for that context re-render, even if they only consume a property that didn't change. We prevent this by:
> 1. Keeping contexts granular and single-purpose (`ThemeContext`, `AuthContext`, and `ToastContext` are independent).
> 2. Wrapping functions inside context providers with `useCallback` so their object references stay constant across renders.
> 3. Moving complex relational state (cart items, quantities) to Redux Toolkit rather than overloading Context.

#### Q8: Why did you create custom hooks like `useAuth()`, `useTheme()`, and `useToast()`?
> **Answer:** Custom hooks encapsulate context consumption, provide a clean developer API, and add defensive validation. If a developer uses `useAuth()` outside an `<AuthProvider>`, our hook throws an immediate, descriptive error (`"useAuth must be used within an AuthProvider"`), preventing runtime null pointer crashes.

#### Q9: What is "prop drilling" and where did you eliminate it?
> **Answer:** Prop drilling is the anti-pattern of passing props down through intermediate components that do not need them simply to reach a deeply nested child. We eliminated prop drilling by using `AuthContext` for user login status (consumed directly by `Navbar`, `Login`, and `Profile`) and `ThemeContext` for dark mode (consumed directly by `Navbar` and applied to the DOM root).

---

### Category C: Redux Toolkit (Rubric 3)

#### Q10: What are the main advantages of Redux Toolkit over traditional vanilla Redux?
> **Answer:**
> 1. **Reduced Boilerplate:** Vanilla Redux required separate files for action types, action creators, and reducers. RTK's `createSlice()` generates all three in one concise configuration.
> 2. **Immer Built-in:** Vanilla Redux required complex nested object spreading to maintain immutability. RTK incorporates Immer, allowing us to write intuitive mutating syntax (`state.items.push(item)`) while maintaining immutable state behind the scenes.
> 3. **Simplified Store Setup:** `configureStore()` automatically combines reducers, enables Redux DevTools, and configures `redux-thunk` middleware without manual setup.
> 4. **Standardized Async Flow:** `createAsyncThunk` standardizes pending, fulfilled, and rejected async states.

#### Q11: Explain how `createAsyncThunk` works in your `checkoutBooking` workflow.
> **Answer:** In `cartSlice.js`, we define `checkoutBooking` using `createAsyncThunk("cart/checkoutBooking", async (details, thunkAPI) => ...)`. When dispatched, RTK automatically generates three actions:
> 1. `checkoutBooking.pending`: Reducer sets `status = 'loading'`, causing our checkout button in `Cart.jsx` to display a spinner and become disabled.
> 2. `checkoutBooking.fulfilled`: If the promise resolves, reducer sets `status = 'succeeded'`, empties `items`, and stores confirmed booking metadata.
> 3. `checkoutBooking.rejected`: If an error occurs, reducer sets `status = 'failed'` and stores the error message.

#### Q12: How does Immer guarantee state immutability in Redux Toolkit?
> **Answer:** Immer uses ES6 JavaScript `Proxy` objects to intercept all read and write operations on the draft state inside a reducer. When you execute `existing.quantity += 1`, Immer records the mutations on a draft copy. Once the reducer finishes, Immer produces a brand new immutable state object with only the modified nodes replaced, guaranteeing that previous state snapshots are never mutated directly.

#### Q13: What are Redux selectors and why are they used?
> **Answer:** Selectors are functions that extract and derive specific slices of data from the Redux store (e.g. `selectCartCount`, `selectCartTotal`). They promote encapsulation, keep components decoupled from the underlying state shape, and allow components to re-render only when their selected derived data changes.

#### Q14: How does the Redux store connect to your React application?
> **Answer:** In `src/main.jsx`, we import `store` from `./redux/store` and wrap the component tree with `<Provider store={store}>` from `react-redux`. Any child component can then dispatch actions using `useDispatch()` (or our `useAppDispatch()`) and read state using `useSelector()` (or `useAppSelector()`).

---

### Category D: Form Handling in React (Rubric 4)

#### Q15: What is the difference between controlled and uncontrolled components?
> **Answer:** In an **uncontrolled component**, form input state is managed directly by the browser DOM and accessed on demand using refs (`ref.current.value`). In a **controlled component**, the input value is bound directly to React state via `value={state}` and updated on every keystroke via `onChange={(e) => setState(e.target.value)}`. React serves as the single source of truth, enabling immediate validation, conditional disables, and dynamic formatting.

#### Q16: Explain your "Touched State on Blur" validation strategy.
> **Answer:** In `src/pages/BookTrip.jsx`, we maintain a `touched` state object: `const [touched, setTouched] = useState({})`. When a user tabs into a field and leaves it (`onBlur`), we mark `touched[fieldName] = true`. Errors are only displayed if `touched[fieldName] && errors[fieldName]`. This prevents flashing red validation errors while the user is still filling out the form for the first time.

#### Q17: How did you implement cross-field validation in your booking form?
> **Answer:** In `BookTrip.jsx`, we validate dates in `useMemo`. We compare `formData.departureDate` against `formData.returnDate`:
> ```javascript
> if (formData.departureDate && formData.returnDate < formData.departureDate) {
>   errs.returnDate = "Return date cannot be earlier than departure date.";
> }
> ```
> This ensures dependencies across separate inputs are enforced before submission.

#### Q18: What reusable form components did you create and why?
> **Answer:** We created `InputField`, `SelectField`, `TextareaField`, and `CheckboxField` in `src/components/forms/`. Each component encapsulates its label, prefix icon, required indicator, controlled input, visual valid/invalid indicators, and accessible ARIA attributes (`aria-invalid`, `aria-describedby`). This eliminates repetitive HTML boilerplate and guarantees consistent styling and accessibility across all forms.

---

### Category E: REST APIs, Hooks & Performance (Lectures 67–72)

#### Q19: How did you implement live weather fetching from the REST API?
> **Answer:** In our custom hook `src/hooks/useWeather.js`, we use native `fetch()` with `async/await` inside a `useEffect` hook that triggers whenever latitude or longitude changes. It calls the Open-Meteo REST API, maps weather codes to human-readable descriptions, and includes an `isMounted` cleanup flag to avoid memory leaks or state updates after component unmounting.

#### Q20: What is the purpose of `useDebounce` and where is it used?
> **Answer:** In `src/pages/Explore.jsx`, the user types search queries into an input. If we filtered 16 complex destinations on every keystroke, performance would degrade. Our custom hook `useDebounce(value, 250)` delays updating the debounced search value until 250 milliseconds of user idle time have passed, preventing unnecessary re-filtering on rapid keystrokes.

#### Q21: How does client-side pagination work in your Explore catalog?
> **Answer:** In `src/pages/Explore.jsx`, we define `PAGE_SIZE = 6`. Using `useMemo`, we slice the filtered destination array: `filteredDestinations.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)`. We render accessible Previous, Next, and numbered page buttons, and automatically reset `currentPage = 1` whenever the search query or continent filter changes.

#### Q22: What is the difference between `useMemo` and `useCallback`?
> **Answer:**
> - `useMemo` caches the **result of a calculation** between renders. We use it in `Explore.jsx` to memoize the filtered and sorted destination list, skipping recalculation when unrelated state changes.
> - `useCallback` caches a **function instance** itself between renders. We use it for `handleToggleFavorite` so that child components (`DestinationCard`) receiving the function prop do not re-render unnecessarily due to a new function reference.

#### Q23: What is the role of `useRef` in VirtualVista?
> **Answer:** `useRef` returns a mutable ref object whose `.current` property persists across renders without causing a re-render when mutated. We use it for two primary purposes:
> 1. DOM focus: In `Explore.jsx`, `searchInputRef.current?.focus()` automatically focuses the search input on page mount.
> 2. Auto-scroll: In `Chatbot.jsx`, `messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })` smoothly scrolls the chat window to the newest message.

#### Q24: What is an Error Boundary and where is it used?
> **Answer:** An Error Boundary is a React component that catches JavaScript errors anywhere in its child component tree, logs the error, and displays a friendly fallback UI instead of crashing the entire React application. In `src/main.jsx`, we wrap the entire app with `<ErrorBoundary>` (implemented in `src/components/ErrorBoundary.jsx` using `componentDidCatch` and `getDerivedStateFromError`).

---

## 💡 Evaluator Demo "Cheat Sheet"

| Feature to Demonstrate | Route / Location | Quick Demo Steps for Evaluator |
| :--- | :--- | :--- |
| **1. React Navigation & Nested Tabs** | `/destination/paris` | 1. Click Paris card on Home or Explore.<br>2. Point to the Breadcrumbs at top.<br>3. Click through the tabs: **Tours**, **Weather**, **Itinerary**, **Budget**.<br>4. Show that the URL changes to `/destination/paris/weather` without reloading the page. |
| **2. Redux Toolkit Cart & Store** | `/destination/paris/tours` & `/cart` | 1. On Paris Tours tab, change tickets to 2 and click **Add to Cart**.<br>2. Point to the toast alert and the Navbar Cart badge updating.<br>3. Navigate to `/cart`.<br>4. Click quick promo code `VISTA20` to show 20% discount applied.<br>5. Click **Complete Booking** to trigger `createAsyncThunk` with loading spinner and reservation reference code. |
| **3. Form Handling & Validation** | `/book-trip` | 1. Click **Book Trip** in Navbar.<br>2. Click into 'Full Name', type nothing, and tab away (`onBlur`) to demonstrate touched error.<br>3. Type valid name to show real-time error clearing.<br>4. Set Return Date earlier than Departure Date to demonstrate cross-field validation.<br>5. Point to live quote summary calculating in real-time. |
| **4. Context API (Theme & Auth)** | Anywhere | 1. Click the **Dark/Light** toggle button in Navbar to show instant CSS variable theme switching via `ThemeContext`.<br>2. Click **Sign In** → click **Instant Guest Login** to show `AuthContext` state updating across Navbar and unlocking `/profile`. |
| **5. REST API & Debounce** | `/explore` & `/destination/tokyo/weather` | 1. In Explore, type "tokyo" rapidly into search; explain the 250ms `useDebounce` hook.<br>2. Show catalog pagination controls (6 items/page).<br>3. Open Tokyo weather tab to show live forecast fetched from Open-Meteo REST API. |

---

*VirtualVista is fully built, tested, and optimized for Chitkara University Front End Engineering-II (25CSE0203) Project-Based Evaluation-II.*
