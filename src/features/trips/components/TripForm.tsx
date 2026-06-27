import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { tripSchema, travelTypes, type TripFormData } from '../types/trip';
import { useTripStore } from '../stores/tripStore';
import { useNavigate } from 'react-router-dom';

export function TripForm() {
  const addTrip = useTripStore((s) => s.addTrip);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TripFormData>({
    resolver: zodResolver(tripSchema),
  });

  const onSubmit = useCallback(
    (data: TripFormData) => {
      addTrip(data);
      navigate('/');
    },
    [addTrip, navigate]
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="trip-form" noValidate>
      <h2>Add New Trip</h2>

      <div className="form-group">
        <label htmlFor="destination">Destination</label>
        <input id="destination" type="text" {...register('destination')} />
        {errors.destination && <span className="form-error" role="alert">{errors.destination.message}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="startDate">Start Date</label>
          <input id="startDate" type="date" {...register('startDate')} />
          {errors.startDate && <span className="form-error" role="alert">{errors.startDate.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="endDate">End Date</label>
          <input id="endDate" type="date" {...register('endDate')} />
          {errors.endDate && <span className="form-error" role="alert">{errors.endDate.message}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="budget">Budget ($)</label>
        <input id="budget" type="number" step="0.01" min="0" {...register('budget', { valueAsNumber: true })} />
        {errors.budget && <span className="form-error" role="alert">{errors.budget.message}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="travelType">Travel Type</label>
        <select id="travelType" {...register('travelType')}>
          <option value="">Select type...</option>
          {travelTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {errors.travelType && <span className="form-error" role="alert">{errors.travelType.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Adding...' : 'Add Trip'}
      </button>
    </form>
  );
}
