import type { ReactNode } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeHeader } from './components/HomeHeader';
import { SimpleHeader } from './components/SimpleHeader';

interface MainLayoutProps {
  children: ReactNode;
  /** 'home' = brand header with search, 'simple' = compact header with back button */
  variant?: 'home' | 'simple';
}

export function MainLayout({ children, variant = 'home' }: MainLayoutProps) {
  return (
    <div className="min-h-svh w-full bg-background text-text-primary transition-colors">
      <div className="relative mx-auto min-h-svh w-full max-w-md pb-24">
        {variant === 'home' ? <HomeHeader /> : <SimpleHeader />}
        <main>{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
