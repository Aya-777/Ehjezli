import { SegmentedTabs } from '@/shared/components/SegmentedTabs';
import { RESERVATION_TABS, TABS_WITH_COUNT } from '../constants';
import type { ReservationTab } from '../types/reservation.types';

interface ReservationTabsProps {
  labels: Record<ReservationTab, string>;
  counts: Record<ReservationTab, number>;
  locale: string;
  activeTab: ReservationTab;
  onChange: (tab: ReservationTab) => void;
}

export function ReservationTabs({ labels, counts, locale, activeTab, onChange }: ReservationTabsProps) {
  const items = RESERVATION_TABS.map((tab) => ({
    id: tab,
    label: TABS_WITH_COUNT.includes(tab)
      ? `${labels[tab]} (${counts[tab].toLocaleString(locale)})`
      : labels[tab],
  }));

  return <SegmentedTabs items={items} activeId={activeTab} onChange={onChange} className="mt-5" />;
}
