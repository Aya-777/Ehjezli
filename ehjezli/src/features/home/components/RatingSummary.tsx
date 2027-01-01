import { Star } from 'lucide-react';

interface RatingSummaryProps {
  rating: number;
  reviewsLabel: string;
  cuisine: string;
}

export function RatingSummary({ rating, reviewsLabel, cuisine }: RatingSummaryProps) {
  return (
    <div className="smallRegular mt-3 flex items-center gap-2 text-text-secondary">
      <span className="inline-flex items-center gap-1 text-text-primary">
        <Star className="h-3.5 w-3.5 fill-warning text-warning" />
        <b>{rating}</b>
      </span>
      <span>{reviewsLabel}</span>
      <span>•</span>
      <span>{cuisine}</span>
    </div>
  );
}
