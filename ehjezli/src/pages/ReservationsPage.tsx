import { MainLayout } from '@/app/layouts/MainLayout';
import {
  NewReservationBanner,
  ReservationCard,
  ReservationTabs,
  useReservationsPage,
} from '@/features/reservations';

export function ReservationsPage() {
  const { lang, locale, t, formatTime, activeTab, setActiveTab, counts, visible, handlers } =
    useReservationsPage();

  return (
    <MainLayout variant="simple">
      <section className="px-4 pt-2">
        <h1 className="h1Bold text-text-primary">{t.title}</h1>
        <p className="bodyRegular mt-1 text-text-secondary">{t.subtitle}</p>

        <ReservationTabs
          labels={t.tabs}
          counts={counts}
          locale={locale}
          activeTab={activeTab}
          onChange={setActiveTab}
        />
      </section>

      <section className="mt-5 flex flex-col gap-4 px-4">
        {visible.length === 0 && (
          <p className="bodyRegular py-10 text-center text-text-secondary">{t.empty}</p>
        )}

        {visible.length > 0 &&
          visible.map((reservation) => (
            <ReservationCard
              key={reservation.id}
              reservation={reservation}
              lang={lang}
              labels={t}
              formatTime={formatTime}
              {...handlers}
            />
          ))}
          
        <NewReservationBanner {...t.cta} />

      </section>
    </MainLayout>
  );
}
