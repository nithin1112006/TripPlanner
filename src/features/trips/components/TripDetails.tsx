import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTripStore } from '../stores/tripStore';
import { ErrorState } from '../../../components/ErrorState';

const weatherConditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Clear'];
const temperatureRange = { min: 18, max: 35 };

function mockWeather(destination: string) {
  const hash = destination.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const condition = weatherConditions[hash % weatherConditions.length];
  const temp = temperatureRange.min + (hash % (temperatureRange.max - temperatureRange.min + 1));
  return { condition, temperature: temp };
}

export function TripDetails() {
  const { id } = useParams<{ id: string }>();
  const getTripById = useTripStore((s) => s.getTripById);

  const trip = useMemo(() => (id ? getTripById(id) : undefined), [id, getTripById]);
  const weather = useMemo(() => (trip ? mockWeather(trip.destination) : null), [trip]);

  if (!trip) {
    return <ErrorState message="Trip not found." />;
  }

  return (
    <section className="trip-details" aria-label={`Details for trip to ${trip.destination}`}>
      <Link to="/" className="back-link">&larr; Back to Dashboard</Link>
      <article className="trip-details-card">
        <header className="trip-details-header">
          <h2>{trip.destination}</h2>
          <span className={`trip-status status-${trip.status}`}>{trip.status}</span>
        </header>
        <dl className="trip-details-body">
          <div>
            <dt>Start Date</dt>
            <dd>{trip.startDate}</dd>
          </div>
          <div>
            <dt>End Date</dt>
            <dd>{trip.endDate}</dd>
          </div>
          <div>
            <dt>Budget</dt>
            <dd>${trip.budget.toLocaleString()}</dd>
          </div>
          <div>
            <dt>Travel Type</dt>
            <dd>{trip.travelType}</dd>
          </div>
          <div>
            <dt>Created</dt>
            <dd>{new Date(trip.createdAt).toLocaleDateString()}</dd>
          </div>
        </dl>
        {weather && (
          <div className="weather-card">
            <h3>Weather Forecast</h3>
            <p>{weather.condition}, {weather.temperature}°C</p>
          </div>
        )}
      </article>
    </section>
  );
}
