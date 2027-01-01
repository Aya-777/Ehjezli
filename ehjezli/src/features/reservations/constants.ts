import { CircleAlert, CircleCheck, CircleEllipsis, type LucideIcon } from 'lucide-react';
import type { BadgeTone } from '@/shared/components/Badge';
import type { ReservationStatus, ReservationTab } from './types/reservation.types';

export const RESERVATION_TABS: ReservationTab[] = ['upcoming', 'past', 'cancelled'];

/** Tabs that show their item count next to the label. */
export const TABS_WITH_COUNT: ReservationTab[] = ['upcoming', 'past'];

export const STATUS_TONE: Record<ReservationStatus, BadgeTone> = {
  confirmed: 'success',
  pending: 'warning',
  completed: 'dark',
  cancelled: 'danger',
};

export const STATUS_ICON: Record<ReservationStatus, LucideIcon> = {
  confirmed: CircleCheck,
  pending: CircleEllipsis,
  completed: CircleCheck,
  cancelled: CircleAlert,
};
