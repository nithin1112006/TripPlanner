import { useMemo } from 'react';
import { useTripStore } from '../stores/tripStore';
import { TripCard } from './TripCard';
import { EmptyState } from '../../../components/EmptyState';

interface TripListProps {
  search: string;
  filter: string;
}

export function TripList({ search, filter }: TripListProps) {
  const trips = useTripStore((s) => s.trips);

  const filtered = useMemo(() => {
    return trips.filter((t) => {
      const matchSearch = t.destination.toLowerCase().includes(search.toLowerCase());
      const matchFilter = !filter || t.travelType === filter;
      return matchSearch && matchFilter;
    });
  }, [trips, search, filter]);

  if (filtered.length === 0) {
    return <EmptyState message={trips.length === 0 ? 'No trips yet. Add one to get started!' : 'No trips match your search.'} />;
  }

  return (
    <div className="trip-list">
      {filtered.map((trip) => (
        <TripCard key={trip.id} trip={trip} />
      ))}
    </div>
  );
}
