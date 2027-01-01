import { useState } from 'react';
import { Coffee } from 'lucide-react';
import { MainLayout } from '@/app/layouts/MainLayout';
import { useLanguage } from '@/app/providers/LanguageProvider';
import {
  BookingSearchCard,
  FeaturedRestaurantCard,
  IntroBanner,
  MoodChips,
  TableCardsSection,
  featuredRestaurant,
  homeSections,
  moodChips,
} from '@/features/home';
import ar from '@/features/home/locales/ar.json';
import en from '@/features/home/locales/en.json';

const TIME_OPTIONS = ['18:00', '19:00', '20:00', '21:00', '22:00'];

function fill(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
}

export function HomePage() {
  const { lang } = useLanguage();
  const t = lang === 'ar' ? ar : en;
  const [mood, setMood] = useState(moodChips[0].id);

  const locale = lang === 'ar' ? 'ar-SY' : 'en-US';
  const formatTime = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return new Date(2000, 0, 1, h, m).toLocaleTimeString(locale, {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const dateOptions = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const label = d.toLocaleDateString(locale, { day: 'numeric', month: 'long' });
    return {
      value: d.toISOString().slice(0, 10),
      label: i === 0 ? `${t.search.datePlaceholder} • ${label}` : label,
    };
  });

  return (
    <MainLayout>
      <IntroBanner
        title={t.introTitle}
        highlight={t.introHighlight}
        description={t.introDescription}
      />

      <BookingSearchCard
        labels={t.search}
        dateOptions={dateOptions}
        timeOptions={TIME_OPTIONS}
        formatTime={(time) => fill(t.search.timeValue, { time: formatTime(time) })}
        formatGuests={(count) => fill(t.search.guestsValue, { count })}
        onSubmit={(values) => console.log('Search payload:', values)}
      />

      <MoodChips
        chips={moodChips}
        lang={lang}
        activeId={mood}
        onChange={setMood}
        title={t.moods.title}
        viewAllLabel={t.moods.viewAll}
      />

      <FeaturedRestaurantCard
        restaurant={featuredRestaurant}
        lang={lang}
        labels={t.restaurant}
        formatTime={formatTime}
        onBook={(id, slot) => console.log('Book:', id, slot)}
      />

      {homeSections.map((section) => (
        <TableCardsSection
          key={section.id}
          section={section}
          lang={lang}
          formatTime={formatTime}
          onBook={(id) => console.log('Book item:', id)}
        />
      ))}

      <footer className="mt-10 px-6 text-center">
        <div aria-hidden="true" className="mb-3 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-text-secondary/60" />
          <Coffee className="h-4 w-4 text-primary" />
          <span className="h-px w-10 bg-text-secondary/60" />
        </div>
        <p className="font-quote text-xl leading-relaxed text-primary/80">{t.footerQuote}</p>
        <p className="captionRegular mt-1 text-text-secondary">{t.footerBrand}</p>
      </footer>
    </MainLayout>
  );
}
