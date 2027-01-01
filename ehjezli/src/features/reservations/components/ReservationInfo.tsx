import type { ReactNode } from 'react';
import { Armchair, CalendarDays, CircleAlert, Hourglass } from 'lucide-react';
import type { Language } from '@/app/providers/LanguageProvider';
import type { Reservation, ReservationLabels } from '../types/reservation.types';

interface ReservationInfoProps {
  reservation: Reservation;
  lang: Language;
  labels: ReservationLabels['fields'];
  formatTime: (time: string) => string;
}

function InfoRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="smallMedium flex items-center justify-between rounded-xl bg-background px-3 py-2.5 text-text-secondary">
      <span className="inline-flex items-center gap-1.5">
        {icon}
        {label}
      </span>
      <span className="text-primary">{value}</span>
    </div>
  );
}

function InfoCell({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div>
      <p className="captionMedium flex items-center gap-1 text-text-secondary">
        {icon}
        {label}
      </p>
      <p className="smallMedium mt-0.5 text-text-primary">{value}</p>
    </div>
  );
}

export function ReservationInfo({ reservation: r, lang, labels, formatTime }: ReservationInfoProps) {
  const isUpcoming = r.tab === 'upcoming';

  return (
    <>
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-background p-3">
        <InfoCell
          icon={<CalendarDays className="h-3.5 w-3.5 text-primary" />}
          label={labels.date}
          value={r.date[lang]}
        />
        <InfoCell
          icon={<Armchair className="h-3.5 w-3.5 text-primary" />}
          label={labels.time}
          value={formatTime(r.time)}
        />
      </div>

      {isUpcoming && r.status === 'confirmed' && r.remaining && (
        <InfoRow
          icon={<Hourglass className="h-3.5 w-3.5 text-warning" />}
          label={labels.remaining}
          value={r.remaining[lang]}
        />
      )}

      {isUpcoming && r.status === 'pending' && (
        <InfoRow
          icon={<CircleAlert className="h-3.5 w-3.5 text-warning" />}
          label={labels.reservationStatus}
          value={labels.pendingNote}
        />
      )}
    </>
  );
}
