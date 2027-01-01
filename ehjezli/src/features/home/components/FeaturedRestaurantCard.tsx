import { useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import type { Language } from '@/app/providers/LanguageProvider';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { CoverImage } from '@/shared/components/CoverImage';
import { PriceLevel } from '@/shared/components/PriceLevel';
import type { FeaturedRestaurant } from '../types/home.types';
import { RatingSummary } from './RatingSummary';
import { TimeSlotPicker } from './TimeSlotPicker';

interface FeaturedRestaurantCardProps {
  restaurant: FeaturedRestaurant;
  lang: Language;
  labels: { slotsTitle: string; reviews: string; book: string };
  formatTime: (time: string) => string;
  onBook: (restaurantId: string, slot: string) => void;
}

export function FeaturedRestaurantCard({
  restaurant,
  lang,
  labels,
  formatTime,
  onBook,
}: FeaturedRestaurantCardProps) {
  const [slot, setSlot] = useState(restaurant.slots[1] ?? restaurant.slots[0]);
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <article className="mx-4 mt-4 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <CoverImage imageUrl={restaurant.imageUrl} className="h-44">
        <Badge tone="primary" className="absolute start-3 top-3">
          <Clock className="h-3 w-3" />
          {restaurant.urgency[lang]}
        </Badge>
        <Badge tone="warning" className="absolute end-3 top-3">
          <Star className="h-3 w-3 fill-current" />
          {restaurant.badge[lang]}
        </Badge>
        <span className="captionMedium absolute end-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-black/40 px-2 py-1 text-white backdrop-blur-xs">
          <MapPin className="h-3 w-3" />
          {restaurant.location[lang]}
        </span>
      </CoverImage>

      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <h4 className="h2Bold flex-1 text-text-primary">{restaurant.name[lang]}</h4>
          <PriceLevel level={restaurant.priceLevel} />
        </div>

        <p className="bodyRegular mt-1.5 text-text-secondary">{restaurant.description[lang]}</p>

        <RatingSummary
          rating={restaurant.rating}
          reviewsLabel={`(${restaurant.reviews} ${labels.reviews})`}
          cuisine={restaurant.cuisine[lang]}
        />

        <TimeSlotPicker
          title={labels.slotsTitle}
          slots={restaurant.slots}
          selected={slot}
          formatTime={formatTime}
          onSelect={setSlot}
        />

        <Button fullWidth className="mt-4" onClick={() => onBook(restaurant.id, slot)}>
          {labels.book}
          <Arrow className="h-4 w-4" />
        </Button>
      </div>
    </article>
  );
}
