import { useLocation } from 'react-router-dom';
import { NAV_ITEMS, type NavItemConfig } from './navItems';

export interface BottomNavItem extends NavItemConfig {
  active: boolean;
}

/** Bottom-nav items with their active state derived from the current URL. */
export function useBottomNav(): BottomNavItem[] {
  const { pathname } = useLocation();

  return NAV_ITEMS.map((item) => ({
    ...item,
    active: !item.disabled && pathname === item.to,
  }));
}
