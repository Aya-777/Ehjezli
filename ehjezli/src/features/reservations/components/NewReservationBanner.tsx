import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ROUTES } from '@/app/navigation/routes';

interface NewReservationBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function NewReservationBanner({ eyebrow, title, description }: NewReservationBannerProps) {
  return (
    <Link
      to={ROUTES.home}
      className="flex items-center justify-between gap-3 rounded-2xl bg-linear-to-br from-primary to-secondary p-4 text-white shadow-sm"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-primary">
        <Search className="h-5 w-5" />
      </span>
      <span className="flex-1 text-start">
        <span className="captionRegular block text-white/80">{eyebrow}</span>
        <span className="bodySemiBold block">{title}</span>
        <span className="captionRegular block text-white/80">{description}</span>
      </span>
    </Link>
  );
}
