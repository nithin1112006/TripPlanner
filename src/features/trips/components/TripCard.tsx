import { memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import type { Trip } from '../types/trip';
import { useTripStore } from '../stores/tripStore';

interface TripCardProps {
  trip: Trip;
}

export const TripCard = memo(function TripCard({ trip }: TripCardProps) {
  const removeTrip = useTripStore((s) => s.removeTrip);

  const handleRemove = useCallback(() => {
    if (window.confirm(`Remove trip to ${trip.destination}?`)) {
      removeTrip(trip.id);
    }
  }, [trip.destination, trip.id, removeTrip]);

  return (
    <article className="trip-card" aria-label={`Trip to ${trip.destination}`}>
      <div className="trip-card-header">
        <h3 className="trip-destination">{trip.destination}</h3>
        <span className={`trip-status status-${trip.status}`}>{trip.status}</span>
      </div>
      <div className="trip-card-body">
        <p><strong>Dates:</strong> {trip.startDate} – {trip.endDate}</p>
        <p><strong>Budget:</strong> ₹{trip.budget.toLocaleString()}</p>
        <p><strong>Type:</strong> {trip.travelType}</p>
      </div>
      <div className="trip-card-actions">
        <Link to={`/trips/${trip.id}`} className="btn btn-primary">View Details</Link>
        <button
          onClick={handleRemove}
          className="btn btn-danger"
          aria-label={`Remove trip to ${trip.destination}`}
        >
          Remove
        </button>
      </div>
    </article>
  );
});
