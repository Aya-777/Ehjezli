import { createBrowserRouter } from 'react-router-dom';
import { AccountPage } from '@/pages/AccountPage';
import { EditProfilePage } from '@/pages/EditProfilePage';
import { AuthPage } from '@/pages/AuthPage';
import { HomePage } from '@/pages/HomePage';
import { ReservationsPage } from '@/pages/ReservationsPage';
import { ROUTES } from '../navigation/routes';

export const router = createBrowserRouter([
  { path: ROUTES.home, element: <HomePage /> },
  { path: ROUTES.reservations, element: <ReservationsPage /> },
  { path: ROUTES.auth, element: <AuthPage /> },
  { path: ROUTES.account, element: <AccountPage /> },
  { path: ROUTES.editProfile, element: <EditProfilePage /> },
]);
