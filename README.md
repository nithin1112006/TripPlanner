# Trip Planner

A responsive Trip Planner web application built with React, TypeScript, and Vite.

## Features

- **Dashboard** — Trip cards with destination, dates, budget, travel type, and status
- **Add Trip Form** — React Hook Form + Zod validation for destination, dates, budget, travel type
- **Search & Filter** — Search by destination, filter by travel type
- **Trip Details** — Dynamic routing (`/trips/:id`) with full trip info
- **Summary** — Total trips, total budget, upcoming trips count
- **Light/Dark Theme** — Toggle with preference persisted in `localStorage`
- **Responsive Design** — Desktop and mobile layouts
- **Accessibility** — Semantic HTML, ARIA labels, proper form labels

## Tech Stack

- React 19 + TypeScript
- Vite 8
- React Router v7
- Zustand (state management)
- React Hook Form + Zod (form validation)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/           # Shared UI (Layout, ThemeToggle, EmptyState, etc.)
  features/
    trips/
      components/       # TripCard, TripForm, TripList, Summary, TripDetails
      pages/            # DashboardPage, AddTripPage, TripDetailsPage
      stores/           # Zustand tripStore
      types/            # Trip types & Zod schema
    search/
      components/       # SearchBar, FilterDropdown
    theme/
      stores/           # Zustand themeStore with localStorage
  App.tsx               # Router setup
  main.tsx              # Entry point
  index.css             # Global styles (light/dark theme, responsive)
```
