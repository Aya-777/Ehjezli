import { useState } from 'react';
import { Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/navigation/routes';
import { accountActions } from '@/features/account/store';
import { AuthLayout } from '../app/layouts/AuthLayout';
import {
  LoginForm,
  RegisterForm,
  type AuthTab,
  type LoginFormValues,
  type RegisterFormValues,
} from '../features/auth';
import ar from '../features/auth/locales/ar.json';
import en from '../features/auth/locales/en.json';
import logo from '../features/auth/assets/logo.png';
import { useLanguage } from '@/app/providers/LanguageProvider';

export function AuthPage() {
  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const { lang } = useLanguage();
  const navigate = useNavigate();

  const t = lang === 'ar' ? ar : en;

  const handleLogin = (values: LoginFormValues) => {
    // TODO: Connect to React Query login mutation in src/features/auth/hooks/
    console.log('Login payload:', values);
    accountActions.setGuest(false);
    navigate(ROUTES.account);
  };

  const handleRegister = (values: RegisterFormValues) => {
    // TODO: Connect to React Query register mutation in src/features/auth/hooks/
    console.log('Register payload:', values);
    accountActions.setGuest(false);
    navigate(ROUTES.account);
  };

  return (
    <AuthLayout>
      {/* Brand Header */}
      <div className="mb-6 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface p-2.5 shadow-sm">
            <img
                src={logo}
                alt={t.brandName}
                className="h-full w-full object-contain"
            />
        </div>

        <h1 className="h1Bold text-text-primary">{t.brandName}</h1>
        <p className="captionBold mt-1 tracking-widest text-primary uppercase">
          {t.brandSubtitle}
        </p>
        <p className="smallRegular mt-2 max-w-xs text-text-secondary">
          {activeTab === 'login' ? t.loginTagline : t.registerTagline}
        </p>
      </div>

      {/* Main Auth Card */}
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        {/* Segmented Tab Switcher */}
        <div
          role="tablist"
          className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-border bg-background/70 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'login'}
            onClick={() => setActiveTab('login')}
            className={`smallSemiBold rounded-lg py-2.5 transition-all ${
              activeTab === 'login'
                ? 'bg-primary text-white shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.tabs.login}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'register'}
            onClick={() => setActiveTab('register')}
            className={`smallSemiBold rounded-lg py-2.5 transition-all ${
              activeTab === 'register'
                ? 'bg-primary text-white shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.tabs.register}
          </button>
        </div>

        {activeTab === 'login' ? (
          <LoginForm
            lang={lang}
            onSubmit={handleLogin}
            onForgotPassword={() => console.log('Forgot password')}
            onBrowseAsGuest={() => {
              accountActions.setGuest(true);
              navigate(ROUTES.home);
            }}
          />
        ) : (
          <RegisterForm lang={lang} onSubmit={handleRegister} />
        )}
      </div>

      {/* Bottom Security Note (shown on Register) */}
      {activeTab === 'register' && (
        <p className="captionRegular mt-4 flex items-center justify-center gap-1.5 text-center text-text-secondary">
          <Lock className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{t.securityNote}</span>
        </p>
      )}
    </AuthLayout>
  );
}