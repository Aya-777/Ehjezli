import { MapPin, Share2 } from 'lucide-react';
import type { Language } from '@/app/providers/LanguageProvider';
import { Badge } from '@/shared/components/Badge';
import { CoverImage } from '@/shared/components/CoverImage';
import { IconButton } from '@/shared/components/IconButton';
import { STATUS_ICON, STATUS_TONE } from '../constants';
import type { Reservation } from '../types/reservation.types';

interface ReservationCoverProps {
  reservation: Reservation;
  lang: Language;
  statusLabel: string;
  shareLabel: string;
  onShare: (id: string) => void;
}

export function ReservationCover({
  reservation: r,
  lang,
  statusLabel,
  shareLabel,
  onShare,
}: ReservationCoverProps) {
  const StatusIcon = STATUS_ICON[r.status];

  return (
    <CoverImage imageUrl={r.imageUrl} className="h-36">
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />

      <Badge tone={STATUS_TONE[r.status]} className="absolute end-3 top-3 backdrop-blur-xs">
        {statusLabel}
        <StatusIcon className="h-3 w-3" />
      </Badge>

      <IconButton
        tone="glass"
        aria-label={shareLabel}
        onClick={() => onShare(r.id)}
        className="absolute start-3 top-3"
      >
        <Share2 className="h-4 w-4" />
      </IconButton>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="h3SemiBold text-white">{r.name[lang]}</h3>
        <p className="captionRegular mt-0.5 flex items-center gap-1 text-white/80">
          <MapPin className="h-3 w-3" />
          {r.location[lang]}
        </p>
      </div>
    </CoverImage>
  );
}
