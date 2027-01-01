export const ROUTES = {
  home: '/',
  hotels: '/hotels',
  reservations: '/reservations',
  auth: '/auth',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
