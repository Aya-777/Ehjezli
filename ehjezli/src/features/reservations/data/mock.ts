import type { Reservation } from '../types/reservation.types';

// TODO: replace with TanStack Query hooks in src/features/reservations/api/

export const reservations: Reservation[] = [
  {
    id: 'r1',
    tab: 'upcoming',
    status: 'confirmed',
    name: { ar: 'لو كونسيه - الصالون الدمشقي', en: 'Le Consul - Damascene Salon' },
    location: { ar: 'دمشق القديمة، حارة النعناع', en: 'Old Damascus, Al-Naanaa Alley' },
    date: { ar: 'اليوم، 24 تشرين الأول', en: 'Today, 24 October' },
    time: '20:00',
    remaining: { ar: '3 ساعات و 25 دقيقة', en: '3 hours 25 minutes' },
    phone: '+963911000000',
    mapUrl: 'https://maps.google.com',
  },
  {
    id: 'r2',
    tab: 'upcoming',
    status: 'pending',
    name: { ar: 'نارنج & ياسمين', en: 'Narenj & Yasmine' },
    location: { ar: 'باب توما، الشارع المستقيم', en: 'Bab Touma, Straight Street' },
    date: { ar: 'اليوم، 24 تشرين الأول', en: 'Today, 24 October' },
    time: '20:00',
    phone: '+963911000001',
    mapUrl: 'https://maps.google.com',
  },
  {
    id: 'r3',
    tab: 'past',
    status: 'completed',
    name: { ar: 'تراس جبل', en: 'Jabal Terrace' },
    location: { ar: 'المزة، إطلالة', en: 'Mezzeh, Scenic view' },
    date: { ar: '12 تشرين الأول', en: '12 October' },
    time: '19:30',
    phone: '+963911000002',
    mapUrl: 'https://maps.google.com',
  },
  {
    id: 'r4',
    tab: 'cancelled',
    status: 'cancelled',
    name: { ar: 'مطعم نارنج', en: 'Narenj Restaurant' },
    location: { ar: 'الشعلان، تراس شامي', en: 'Shaalan, Shami terrace' },
    date: { ar: '5 تشرين الأول', en: '5 October' },
    time: '21:00',
    phone: '+963911000003',
    mapUrl: 'https://maps.google.com',
  },
];
