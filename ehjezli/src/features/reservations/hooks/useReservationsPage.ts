import { useState } from 'react';
import { useLocale } from '@/shared/hooks/useLocale';
import { RESERVATION_TABS } from '../constants';
import { reservations } from '../data/mock';
import { reservationLocales } from '../locales';
import type { ReservationHandlers, ReservationTab } from '../types/reservation.types';

/** Tab state, filtering, counts and action handlers for the reservations page. */
export function useReservationsPage() {
  const { lang, locale, t, formatTime } = useLocale(reservationLocales);
  const [activeTab, setActiveTab] = useState<ReservationTab>('upcoming');

  const counts = RESERVATION_TABS.reduce(
    (acc, tab) => ({ ...acc, [tab]: reservations.filter((r) => r.tab === tab).length }),
    {} as Record<ReservationTab, number>,
  );

  // TODO: connect to TanStack Query mutations / navigation
  const handlers: ReservationHandlers = {
    onScan: (id) => console.log('Scan:', id),
    onModify: (id) => console.log('Modify:', id),
    onCancel: (id) => console.log('Cancel:', id),
    onRebook: (id) => console.log('Rebook:', id),
    onShare: (id) => console.log('Share:', id),
  };

  return {
    lang,
    locale,
    t,
    formatTime,
    activeTab,
    setActiveTab,
    counts,
    visible: reservations.filter((r) => r.tab === activeTab),
    handlers,
  };
}
