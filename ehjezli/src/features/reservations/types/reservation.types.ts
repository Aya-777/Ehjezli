import type { Localized } from '@/shared/types/i18n.types';

export type ReservationStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled';
export type ReservationTab = 'upcoming' | 'past' | 'cancelled';

export interface Reservation {
  id: string;
  tab: ReservationTab;
  status: ReservationStatus;
  name: Localized;
  location: Localized;
  date: Localized;
  time: string;
  /** Only for confirmed upcoming reservations */
  remaining?: Localized;
  phone: string;
  mapUrl: string;
  imageUrl?: string;
}

export interface ReservationLabels {
  status: Record<ReservationStatus, string>;
  fields: {
    date: string;
    time: string;
    remaining: string;
    reservationStatus: string;
    pendingNote: string;
  };
  actions: {
    scan: string;
    modify: string;
    cancel: string;
    directions: string;
    call: string;
    rebook: string;
    share: string;
  };
}

export interface ReservationHandlers {
  onScan: (id: string) => void;
  onModify: (id: string) => void;
  onCancel: (id: string) => void;
  onRebook: (id: string) => void;
  onShare: (id: string) => void;
}
