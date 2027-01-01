import { MainLayout } from '@/app/layouts/MainLayout';
import {
  BookingSearchCard,
  FeaturedRestaurantCard,
  HomeFooterQuote,
  IntroBanner,
  MoodChips,
  TableCardsSection,
  featuredRestaurant,
  homeSections,
  moodChips,
  useHomePage,
} from '@/features/home';

export function HomePage() {
  const home = useHomePage();
  const { t, lang } = home;

  return (
    <MainLayout>
      <IntroBanner
        title={t.introTitle}
        highlight={t.introHighlight}
        description={t.introDescription}
      />

      <BookingSearchCard
        labels={t.search}
        dateOptions={home.dateOptions}
        formatTime={home.formatTimeOption}
        formatGuests={home.formatGuests}
        onSubmit={home.handleSearch}
      />

      <MoodChips
        chips={moodChips}
        lang={lang}
        activeId={home.activeMood}
        onChange={home.setActiveMood}
        title={t.moods.title}
        viewAllLabel={t.moods.viewAll}
      />

      <FeaturedRestaurantCard
        restaurant={featuredRestaurant}
        lang={lang}
        labels={t.restaurant}
        formatTime={home.formatTime}
        onBook={home.handleBookSlot}
      />

      {homeSections.map((section) => (
        <TableCardsSection
          key={section.id}
          section={section}
          lang={lang}
          formatTime={home.formatTime}
          onBook={home.handleBookItem}
        />
      ))}

      <HomeFooterQuote quote={t.footerQuote} brand={t.footerBrand} />
    </MainLayout>
  );
}
