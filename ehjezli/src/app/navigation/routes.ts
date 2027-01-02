export const ROUTES = {
  home: '/',
  hotels: '/hotels',
  reservations: '/reservations',
  auth: '/auth',
  account: '/account',
  editProfile: '/account/edit',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
