import { CalendarClock, CalendarX, Map as MapIcon, Phone, QrCode } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { buttonStyles } from '@/shared/components/buttonStyles';
import type {
  Reservation,
  ReservationHandlers,
  ReservationLabels,
} from '../types/reservation.types';

interface ReservationActionsProps extends ReservationHandlers {
  reservation: Reservation;
  labels: ReservationLabels['actions'];
}

export function ReservationActions({
  reservation: r,
  labels,
  onScan,
  onModify,
  onCancel,
  onRebook,
}: ReservationActionsProps) {
  const linkStyle = buttonStyles({ variant: 'soft', size: 'sm', shape: 'pill' });

  if (r.tab !== 'upcoming') {
    return (
      <Button variant="soft" shape="pill" fullWidth onClick={() => onRebook(r.id)}>
        <CalendarClock className="h-4 w-4" />
        {labels.rebook}
      </Button>
    );
  }

  return (
    <>
      {r.status === 'confirmed' && (
        <Button shape="pill" fullWidth onClick={() => onScan(r.id)}>
          <QrCode className="h-4 w-4" />
          {labels.scan}
        </Button>
      )}

      {r.status === 'pending' && (
        <Button variant="tonal" shape="pill" fullWidth onClick={() => onModify(r.id)}>
          <CalendarClock className="h-4 w-4 text-primary" />
          {labels.modify}
        </Button>
      )}

      <div className="grid grid-cols-3 gap-2">
        <a href={`tel:${r.phone}`} className={linkStyle}>
          <Phone className="h-3.5 w-3.5" />
          {labels.call}
        </a>
        <a href={r.mapUrl} target="_blank" rel="noreferrer" className={linkStyle}>
          <MapIcon className="h-3.5 w-3.5" />
          {labels.directions}
        </a>
        <Button variant="soft" size="sm" shape="pill" onClick={() => onCancel(r.id)}>
          <CalendarX className="h-3.5 w-3.5" />
          {labels.cancel}
        </Button>
      </div>
    </>
  );
}
