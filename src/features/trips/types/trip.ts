import { z } from 'zod';

export const travelTypes = ['leisure', 'business', 'adventure', 'family', 'solo'] as const;

export type TravelType = (typeof travelTypes)[number];

export type TripStatus = 'upcoming' | 'ongoing' | 'completed';

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  travelType: TravelType;
  status: TripStatus;
  createdAt: string;
}

export const tripSchema = z.object({
  destination: z.string().min(1, 'Destination is required').max(100),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  budget: z.number().positive('Budget must be positive'),
  travelType: z.enum(travelTypes, { error: 'Travel type is required' }),
}).refine(
  (data) => !data.startDate || !data.endDate || new Date(data.endDate) >= new Date(data.startDate),
  { message: 'End date must be after start date', path: ['endDate'] }
);

export type TripFormData = z.infer<typeof tripSchema>;
