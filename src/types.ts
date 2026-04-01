export type PropertyStatus = 'available' | 'booked' | 'maintenance';
export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'completed';
export type UserRole = 'admin' | 'manager';

export interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  status: PropertyStatus;
  image: string;
  occupancyRate: number;
  revenue: number;
  description: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyName: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  status: BookingStatus;
  amount: number;
  guests: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'booking' | 'system' | 'ai';
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'negative' | 'neutral';
  actionLabel?: string;
  impact?: string;
  propertyId?: string;
  applied?: boolean;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  description: string;
}
