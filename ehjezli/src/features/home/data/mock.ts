import type { FeaturedRestaurant, HomeSection, MoodChip } from '../types/home.types';

// TODO: replace with TanStack Query hooks in src/features/home/api/

export const moodChips: MoodChip[] = [
  { id: 'luxury', icon: 'star', label: { ar: 'فخامة ومميّزة', en: 'Luxury & Special' } },
  { id: 'romantic', icon: 'heart', label: { ar: 'قعدة رومانسية وهادية', en: 'Romantic & Quiet' } },
  { id: 'family', icon: 'users', label: { ar: 'جمعة عائلية', en: 'Family Gathering' } },
  { id: 'live', icon: 'sparkles', label: { ar: 'سهرة وموسيقى', en: 'Live Music Night' } },
];

export const featuredRestaurant: FeaturedRestaurant = {
  id: 'le-consul',
  name: { ar: 'لو كونسيه - الصالون الدمشقي', en: 'Le Consul - Damascene Salon' },
  description: {
    ar: 'مأكولات راقية معاصرة تجمع بين تكهات المطبخ الفرنسي الكلاسيكي وعراقة النوافذ الشامية الأصيلة.',
    en: 'Refined contemporary dishes blending classic French cuisine with authentic Damascene character.',
  },
  location: { ar: 'دمشق القديمة • حارة النعنان', en: 'Old Damascus • Al-Naanan Alley' },
  badge: { ar: '3 نجوم تميّز', en: '3 Star Distinction' },
  urgency: { ar: 'باقي طاولة وحدة بس!', en: 'Only 1 table left!' },
  rating: 4.9,
  reviews: 340,
  priceLevel: 4,
  cuisine: { ar: 'قائمة التذوق الشتوية', en: 'Winter tasting menu' },
  slots: ['19:15', '19:45', '20:30'],
};

export const homeSections: HomeSection[] = [
  {
    id: 'available-now',
    title: { ar: 'طاولات متوفرة هلق', en: 'Tables available now' },
    subtitle: { ar: 'حجوزات اللحظة الأخيرة بدون انتظار', en: 'Last-minute bookings, no waiting' },
    items: [
      {
        id: 'narenj',
        name: { ar: 'نارنج & ياسمين', en: 'Narenj & Yasmine' },
        subtitle: { ar: 'طاولة لشخصين', en: 'Table for 2' },
        tag: { ar: 'الشعلان • تراس شامي', en: 'Shaalan • Shami terrace' },
        time: '18:30',
        cta: { ar: 'احجز هلق', en: 'Book now' },
      },
      {
        id: 'terrace',
        name: { ar: 'تراس جبل', en: 'Jabal Terrace' },
        subtitle: { ar: 'طاولة لأربعة', en: 'Table for 4' },
        tag: { ar: 'المزة • إطلالة', en: 'Mezzeh • Scenic view' },
        time: '19:00',
        cta: { ar:'احجز هلق', en: 'Book now' },
      },
    ],
  },
  {
    id: 'events',
    title: { ar: 'ايفينتات', en: 'Events' },
    subtitle: { ar: 'أجواء و سهرات مميزة و ذوقك', en: 'Special nights curated for you' },
    items: [
      {
        id: 'ahmad-helmi',
        name: { ar: 'الفنان احمد حلمي', en: 'Artist Ahmad Helmi' },
        subtitle: { ar: 'مطعم نارنج', en: 'Narenj Restaurant' },
        tag: { ar: 'باقي 5 مقاعد!', en: '5 seats left!' },
        time: '18:30',
        cta: { ar: 'احجز هلق', en: 'Book now' },
      },
      {
        id: 'oud-night',
        name: { ar: 'ليلة عود', en: 'Oud Night' },
        subtitle: { ar: 'تراس جبل', en: 'Jabal Terrace' },
        tag: { ar: 'باقي 8 مقاعد!', en: '8 seats left!' },
        time: '20:00',
        cta: { ar: 'احجز هلق', en: 'Book now' },
      },
    ],
  },
  {
    id: 'loyalty',
    title: { ar: 'مع بطاقة ولاء', en: 'With a loyalty card' },
    subtitle: { ar: 'عروض حصرية لأعضاء احجزلي', en: 'Exclusive offers for members' },
    items: [
      {
        id: 'loyalty-1',
        name: { ar: 'الفنان احمد حلمي', en: 'Artist Ahmad Helmi' },
        subtitle: { ar: 'مطعم نارنج', en: 'Narenj Restaurant' },
        tag: { ar: 'باقي 5 مقاعد!', en: '5 seats left!' },
        time: '18:30',
        cta: { ar: 'احجز هلق', en: 'Book now' },
      },
    ],
  },
];
