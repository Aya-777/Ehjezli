import type { Language } from '@/app/providers/LanguageProvider';
import type {
  Reservation,
  ReservationHandlers,
  ReservationLabels,
} from '../types/reservation.types';
import { ReservationActions } from './ReservationActions';
import { ReservationCover } from './ReservationCover';
import { ReservationInfo } from './ReservationInfo';

interface ReservationCardProps extends ReservationHandlers {
  reservation: Reservation;
  lang: Language;
  labels: ReservationLabels;
  formatTime: (time: string) => string;
}

export function ReservationCard({
  reservation,
  lang,
  labels,
  formatTime,
  ...handlers
}: ReservationCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <ReservationCover
        reservation={reservation}
        lang={lang}
        statusLabel={labels.status[reservation.status]}
        shareLabel={labels.actions.share}
        onShare={handlers.onShare}
      />

      <div className="flex flex-col gap-3 p-4">
        <ReservationInfo
          reservation={reservation}
          lang={lang}
          labels={labels.fields}
          formatTime={formatTime}
        />
        <ReservationActions reservation={reservation} labels={labels.actions} {...handlers} />
      </div>
    </article>
  );
}
