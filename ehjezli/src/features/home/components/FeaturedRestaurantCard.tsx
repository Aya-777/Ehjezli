import { useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import type { FeaturedRestaurant } from '../types/home.types';
import type { Language } from '@/app/providers/LanguageProvider';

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
      <div className="relative h-44 bg-linear-to-br from-primary/80 via-secondary/60 to-background">
        {restaurant.imageUrl && (
          <img src={restaurant.imageUrl} alt="" className="h-full w-full object-cover" />
        )}
        <span className="captionBold absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary/50 px-2.5 py-1 text-white">
          <Clock className="h-3 w-3" />
          {restaurant.urgency[lang]}
        </span>
        <span className="captionBold absolute end-3 top-3 inline-flex items-center gap-1 rounded-full bg-warning/50 px-2.5 py-1 text-white">
          <Star className="h-3 w-3 fill-current" />
          {restaurant.badge[lang]}
        </span>
        <span className="captionMedium absolute end-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-black/40 px-2 py-1 text-white backdrop-blur-xs">
          <MapPin className="h-3 w-3" />
          {restaurant.location[lang]}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <h4 className="h2Bold flex-1 text-text-primary">{restaurant.name[lang]}</h4>
          <span className="smallBold shrink-0 tracking-widest" dir="ltr">
            <span className="text-primary">{'$'.repeat(restaurant.priceLevel)}</span>
            <span className="text-border">{'$'.repeat(4 - restaurant.priceLevel)}</span>
          </span>
        </div>

        <p className="bodyRegular mt-1.5 text-text-secondary">{restaurant.description[lang]}</p>

        <div className="smallRegular mt-3 flex items-center gap-2 text-text-secondary">
          <span className="inline-flex items-center gap-1 text-text-primary">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            <b>{restaurant.rating}</b>
          </span>
          <span>
            ({restaurant.reviews} {labels.reviews})
          </span>
          <span>•</span>
          <span>{restaurant.cuisine[lang]}</span>
        </div>

        <p className="smallMedium mt-4 text-text-secondary">{labels.slotsTitle}</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {restaurant.slots.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSlot(s)}
              className={`bodyMedium rounded-lg border py-2 transition-colors ${
                s === slot
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-text-primary hover:border-primary/40'
              }`}
            >
              {formatTime(s)}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onBook(restaurant.id, slot)}
          className="bodySemiBold mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-white transition-colors hover:bg-secondary"
        >
          {labels.book}
          <Arrow className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
