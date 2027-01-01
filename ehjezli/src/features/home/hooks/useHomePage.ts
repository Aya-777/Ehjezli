import { useState } from 'react';
import { useLocale } from '@/shared/hooks/useLocale';
import { fillTemplate } from '@/shared/utils/format';
import { moodChips } from '../data/mock';
import { homeLocales } from '../locales';
import type { BookingSearchValues } from '../types/home.types';
import { buildDateOptions } from '../utils/dateOptions';

/** All state + handlers for the home page, so the page stays purely presentational. */
export function useHomePage() {
  const { lang, locale, t, formatTime } = useLocale(homeLocales);
  const [activeMood, setActiveMood] = useState(moodChips[0].id);

  const dateOptions = buildDateOptions(locale, t.search.datePlaceholder);

  // TODO: connect to TanStack Query mutations / navigation
  const handleSearch = (values: BookingSearchValues) => console.log('Search payload:', values);
  const handleBookSlot = (restaurantId: string, slot: string) =>
    console.log('Book:', restaurantId, slot);
  const handleBookItem = (itemId: string) => console.log('Book item:', itemId);

  return {
    lang,
    t,
    formatTime,
    activeMood,
    setActiveMood,
    dateOptions,
    formatGuests: (count: number) => fillTemplate(t.search.guestsValue, { count }),
    formatTimeOption: (time: string) => fillTemplate(t.search.timeValue, { time: formatTime(time) }),
    handleSearch,
    handleBookSlot,
    handleBookItem,
  };
}
