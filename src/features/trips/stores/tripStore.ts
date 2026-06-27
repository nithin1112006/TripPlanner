import { create } from 'zustand';
import type { Trip, TripFormData, TripStatus } from '../types/trip';

function computeStatus(startDate: string, endDate: string): TripStatus {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (now > end) return 'completed';
  if (now >= start && now <= end) return 'ongoing';
  return 'upcoming';
}

interface TripStore {
  trips: Trip[];
  loading: boolean;
  error: string | null;
  addTrip: (data: TripFormData) => void;
  removeTrip: (id: string) => void;
  getTripById: (id: string) => Trip | undefined;
  clearError: () => void;
}

function loadTrips(): Trip[] {
  try {
    const data = localStorage.getItem('trips');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveTrips(trips: Trip[]) {
  localStorage.setItem('trips', JSON.stringify(trips));
}

export const useTripStore = create<TripStore>((set, get) => ({
  trips: loadTrips(),
  loading: false,
  error: null,

  addTrip: (data: TripFormData) => {
    try {
      const newTrip: Trip = {
        id: crypto.randomUUID(),
        destination: data.destination,
        startDate: data.startDate,
        endDate: data.endDate,
        budget: data.budget,
        travelType: data.travelType,
        status: computeStatus(data.startDate, data.endDate),
        createdAt: new Date().toISOString(),
      };
      set((state) => {
        const updated = [...state.trips, newTrip];
        saveTrips(updated);
        return { trips: updated, error: null };
      });
    } catch {
      set({ error: 'Failed to add trip. Please try again.' });
    }
  },

  removeTrip: (id: string) => {
    set((state) => {
      const updated = state.trips.filter((t) => t.id !== id);
      saveTrips(updated);
      return { trips: updated };
    });
  },

  getTripById: (id: string) => {
    return get().trips.find((t) => t.id === id);
  },

  clearError: () => set({ error: null }),
}));
