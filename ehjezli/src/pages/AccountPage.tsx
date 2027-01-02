import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  BadgeCheck,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FilePenLine,
  Headset,
  Heart,
  LogOut,
  MapPin,
  ReceiptText,
  Settings,
  ShieldCheck,
  Star,
  User,
  type LucideIcon,
} from 'lucide-react';
import { MainLayout } from '@/app/layouts/MainLayout';
import { ROUTES } from '@/app/navigation/routes';
import { accountLocales } from '@/features/account/locales';
import { useLocale } from '@/shared/hooks/useLocale';
import { cn } from '@/shared/utils/cn';

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="smallBold mt-6 mb-2 px-1 text-primary">{children}</h2>;
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="divide-y divide-border rounded-2xl bg-surface shadow-sm">{children}</div>
  );
}

interface RowProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  trailing?: ReactNode;
  Chevron: LucideIcon;
}

function Row({ icon: Icon, title, subtitle, onClick, trailing, Chevron }: RowProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className="flex w-full items-center gap-3 px-4 py-3.5 text-start"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="bodyMedium block text-text-primary">{title}</span>
        {subtitle && <span className="captionRegular block text-text-secondary">{subtitle}</span>}
      </span>
      {trailing ?? <Chevron className="h-4 w-4 shrink-0 text-text-secondary" />}
    </Tag>
  );
}

export function AccountPage() {
  const { t, lang } = useLocale(accountLocales);
  const navigate = useNavigate();
  const [remindersOn, setRemindersOn] = useState(false);
  // In RTL the "forward" chevron points left.
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <MainLayout variant="simple">
      <div className="px-4 pt-3">
        {/* Profile card */}
        <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <User className="h-8 w-8" />
              </div>
              <button
                type="button"
                aria-label="Change photo"
                className="absolute -end-1 -bottom-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white"
              >
                <Camera className="h-3 w-3" />
              </button>
            </div>
            <div className="min-w-0">
              <p className="h2Bold flex items-center gap-1.5 text-text-primary">
                {t.name}
                <BadgeCheck className="h-4 w-4 text-primary" />
              </p>
              <p className="captionRegular text-text-secondary" dir="ltr">
                {t.phone}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="smallSemiBold mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-white transition-colors hover:bg-secondary"
          >
            {t.editProfile}
            <FilePenLine className="h-4 w-4" />
          </button>
        </section>

        {/* Stats */}
        <section className="mt-5 grid grid-cols-3 gap-3">
          {[
            { icon: CheckCircle2, value: 12, label: t.stats.completed },
            { icon: Heart, value: 4, label: t.stats.favorites },
            { icon: Star, value: 4, label: t.stats.loyalty },
          ].map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 rounded-xl bg-surface py-3 shadow-sm"
            >
              <Icon className="h-4 w-4 text-primary" />
              <span className="h2Bold text-text-primary">{value}</span>
              <span className="captionRegular text-center text-text-secondary">{label}</span>
            </div>
          ))}
        </section>

        <SectionTitle>{t.sections.bookings}</SectionTitle>
        <Card>
          <Row
            Chevron={Chevron}
            icon={MapPin}
            title={t.items.favPlaces.title}
            subtitle={t.items.favPlaces.subtitle}
          />
          <Row
            Chevron={Chevron}
            icon={ReceiptText}
            title={t.items.myBookings.title}
            subtitle={t.items.myBookings.subtitle}
            onClick={() => navigate(ROUTES.reservations)}
          />
        </Card>

        <SectionTitle>{t.sections.settings}</SectionTitle>
        <Card>
          <Row
            Chevron={Chevron}
            icon={Bell}
            title={t.items.notifications.title}
            subtitle={t.items.notifications.subtitle}
            trailing={
              <button
                type="button"
                role="switch"
                aria-checked={remindersOn}
                onClick={() => setRemindersOn((v) => !v)}
                className={cn(
                  'relative h-6 w-11 shrink-0 rounded-full transition-colors',
                  remindersOn ? 'bg-primary' : 'bg-border',
                )}
              >
                <span
                  className={cn(
                    'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all',
                    remindersOn ? 'start-[1.375rem]' : 'start-0.5',
                  )}
                />
              </button>
            }
          />
          <Row Chevron={Chevron} icon={Settings} title={t.items.settings.title} />
        </Card>

        <SectionTitle>{t.sections.support}</SectionTitle>
        <Card>
          <Row
            Chevron={Chevron}
            icon={Headset}
            title={t.items.join.title}
            subtitle={t.items.join.subtitle}
          />
          <Row
            Chevron={Chevron}
            icon={ShieldCheck}
            title={t.items.terms.title}
            subtitle={t.items.terms.subtitle}
          />
          <Row
            Chevron={Chevron}
            icon={LogOut}
            title={t.items.logout.title}
            subtitle={t.items.logout.subtitle}
            onClick={() => navigate(ROUTES.auth)}
          />
        </Card>
      </div>
    </MainLayout>
  );
}
