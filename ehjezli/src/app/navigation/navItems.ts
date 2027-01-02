import { BedDouble, CalendarCheck, User, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import { ROUTES, type AppRoute } from './routes';

export type NavId = 'restaurants' | 'hotels' | 'bookings' | 'account';

export interface NavItemConfig {
  id: NavId;
  icon: LucideIcon;
  to: AppRoute;
  /** Feature not released yet: shown blurred and not clickable. */
  disabled?: boolean;
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'restaurants', icon: UtensilsCrossed, to: ROUTES.home },
  { id: 'hotels', icon: BedDouble, to: ROUTES.hotels, disabled: true },
  { id: 'bookings', icon: CalendarCheck, to: ROUTES.reservations },
  { id: 'account', icon: User, to: ROUTES.account },
];
