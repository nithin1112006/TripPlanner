# Trip Planner

A clean, responsive Trip Planner built with **React**, **TypeScript**, **Vite**, and **Zustand** — designed to help users log, track, and manage their trips with ease.

---

## Features at a Glance

- **Dashboard** — View all your trips as cards showing destination, travel dates, budget, travel type (leisure, business, adventure, family, solo), and auto-computed status (upcoming, ongoing, completed).
- **Add Trip Form** — A validated form built with React Hook Form and Zod. Fields: destination, start date, end date, budget, and travel type. Includes cross-field validation (end date must be after start date).
- **Search & Filter** — Search trips by destination and filter by travel type, backed by memoized filtering for performance.
- **Trip Details Page** — Dynamic route at `/trips/:id` shows full trip information, a link back to the dashboard, and a mock weather forecast based on the destination name.
- **Summary Section** — Displays total number of trips, combined budget across all trips, and count of upcoming trips.
- **Light / Dark Theme** — Toggle the theme from the header. Your preference is saved to `localStorage` and restored on next visit. An inline script in `index.html` prevents the flash of unstyled content (FOUC).
- **Mock Weather** — On the trip details page, a deterministic weather condition and temperature are generated from the destination string.
- **Remove with Confirmation** — Deleting a trip prompts a browser confirm dialog to prevent accidental removal.
- **Error Resilience** — An `ErrorBoundary` wraps the entire app, and store actions have try/catch handling with a `clearError` action.
- **Responsive** — Three breakpoints (full, tablet at 768px, mobile at 480px) with a fluid grid and stacked layouts.
- **Accessibility** — Semantic HTML (`<article>`, `<nav>`, `<section>`, `<dl>`), ARIA labels, `role="alert"` on errors, visually hidden labels for search and filter controls.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 19, TypeScript 6 |
| Build tool | Vite 8 |
| Routing | React Router v7 |
| State management | Zustand 5 |
| Form handling | React Hook Form 7 |
| Validation | Zod 4 |
| Deployment config | Vercel (`vercel.json`) + Netlify (`public/_redirects`) |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. For a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Project Structure

```
src/
├─ components/                        # Shared UI components
│  ├─ Layout.tsx                      # App shell: header, nav, theme toggle, <Outlet />
│  ├─ ThemeToggle.tsx                 # Light/dark toggle button
│  ├─ ErrorBoundary.tsx               # Class-based crash boundary
│  ├─ ErrorState.tsx                  # Reusable error alert with optional retry
│  ├─ EmptyState.tsx                  # Reusable empty-slate message
│  └─ LoadingState.tsx                # Reusable spinner
│
├─ features/
│  ├─ trips/                          # Core trip domain
│  │  ├─ types/trip.ts                # Trip interface, Zod schema, inferred type
│  │  ├─ stores/tripStore.ts          # Zustand store (CRUD, localStorage persistence)
│  │  ├─ components/
│  │  │  ├─ TripCard.tsx              # Single trip card with status badge
│  │  │  ├─ TripList.tsx              # Filtered list of TripCards with empty-state
│  │  │  ├─ TripForm.tsx              # React Hook Form + Zod validated form
│  │  │  ├─ TripDetails.tsx           # Full detail view with mock weather
│  │  │  └─ Summary.tsx               # Total trips, total budget, upcoming count
│  │  └─ pages/
│  │     ├─ DashboardPage.tsx         # Summary + search/filter + trip list
│  │     ├─ AddTripPage.tsx           # Thin wrapper around TripForm
│  │     └─ TripDetailsPage.tsx       # Thin wrapper around TripDetails
│  │
│  ├─ search/                         # Search & filter controls
│  │  └─ components/
│  │     ├─ SearchBar.tsx             # Text input for destination search
│  │     └─ FilterDropdown.tsx        # Travel type <select>
│  │
│  └─ theme/                          # Theme state
│     └─ stores/themeStore.ts         # Zustand store, localStorage + prefers-color-scheme
│
├─ App.tsx                            # BrowserRouter, Routes, ErrorBoundary
├─ main.tsx                           # Entry point (StrictMode → App)
└─ index.css                          # All global styles, CSS custom properties,
                                      #   light/dark theme, responsive breakpoints
```

---

## Deploying

### Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Vercel automatically detects Vite. No additional configuration needed — `vercel.json` is already included for SPA fallback routing.

### Netlify

1. Push to GitHub.
2. Connect the repository in Netlify.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. The included `public/_redirects` file handles client-side routing.

---

## What I'd Add Next

Given more time, here's what I'd explore:

- **Persist trips to a backend** (Firebase, Supabase, or a simple REST API) instead of `localStorage`.
- **Real weather API** (OpenWeatherMap or WeatherAPI) with a loading/error flow.
- **Edit trip** — inline editing on the details page or a pre-filled form.
- **Sorting** — sort trips by date, budget, or destination.
- **Unit and integration tests** using Vitest + React Testing Library.
- **Animations** — route transitions and card entrance animations with Framer Motion.
- **Pagination or virtualization** for large trip lists.
