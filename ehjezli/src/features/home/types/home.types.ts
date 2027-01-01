import type { Localized } from '@/shared/types/i18n.types';

export type { Localized };

export interface MoodChip {
  id: string;
  label: Localized;
  icon: 'star' | 'heart' | 'users' | 'sparkles';
}

export interface FeaturedRestaurant {
  id: string;
  name: Localized;
  description: Localized;
  location: Localized;
  badge: Localized;
  urgency: Localized;
  rating: number;
  reviews: number;
  priceLevel: 1 | 2 | 3 | 4;
  cuisine: Localized;
  imageUrl?: string;
  slots: string[];
}

export interface TableCardItem {
  id: string;
  name: Localized;
  subtitle: Localized;
  tag: Localized;
  time: string;
  imageUrl?: string;
  cta: Localized;
}

export interface HomeSection {
  id: string;
  title: Localized;
  subtitle: Localized;
  items: TableCardItem[];
}

export interface BookingSearchValues {
  date: string;
  guests: number;
  time: string;
}
