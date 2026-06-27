import { useMemo } from 'react';
import { useTripStore } from '../stores/tripStore';

export function Summary() {
  const trips = useTripStore((s) => s.trips);

  const stats = useMemo(() => {
    const totalBudget = trips.reduce((sum, t) => sum + t.budget, 0);
    const upcoming = trips.filter((t) => t.status === 'upcoming').length;
    return { totalTrips: trips.length, totalBudget, upcoming };
  }, [trips]);

  return (
    <section className="summary" aria-label="Trip summary">
      <h2>Summary</h2>
      <div className="summary-cards">
        <div className="summary-card">
          <span className="summary-value">{stats.totalTrips}</span>
          <span className="summary-label">Total Trips</span>
        </div>
        <div className="summary-card">
          <span className="summary-value">₹{stats.totalBudget.toLocaleString()}</span>
          <span className="summary-label">Total Budget</span>
        </div>
        <div className="summary-card">
          <span className="summary-value">{stats.upcoming}</span>
          <span className="summary-label">Upcoming Trips</span>
        </div>
      </div>
    </section>
  );
}
