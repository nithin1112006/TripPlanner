import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './features/trips/pages/DashboardPage';
import { AddTripPage } from './features/trips/pages/AddTripPage';
import { TripDetailsPage } from './features/trips/pages/TripDetailsPage';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/add" element={<AddTripPage />} />
            <Route path="/trips/:id" element={<TripDetailsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
