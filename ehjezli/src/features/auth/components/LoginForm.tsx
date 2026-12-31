import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, User, UtensilsCrossed } from 'lucide-react';
import type { LoginFormValues } from '../types/auth.types';
import ar from '../locales/ar.json';
import en from '../locales/en.json';

interface LoginFormProps {
  lang: 'ar' | 'en';
  isLoading?: boolean;
  onSubmit: (values: LoginFormValues) => void;
  onForgotPassword: () => void;
  onBrowseAsGuest: () => void;
}

export function LoginForm({
  lang,
  isLoading = false,
  onSubmit,
  onForgotPassword,
  onBrowseAsGuest,
}: LoginFormProps) {
  const t = lang === 'ar' ? ar : en;
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState<LoginFormValues>({
    identifier: '',
    countryCode: '+963',
    password: '',
    rememberMe: true,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Phone or Email */}
      <div className="space-y-1.5">
        <label htmlFor="login-identifier" className="smallMedium block text-start text-text-primary">
          {t.fields.identifier}
        </label>
        <div className="flex items-center overflow-hidden rounded-xl border border-border bg-background/60 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <span className="smallMedium border-e border-border px-3 py-3 text-text-secondary" dir="ltr">
            {values.countryCode}
          </span>
          <input
            id="login-identifier"
            type="text"
            required
            dir="ltr"
            value={values.identifier}
            onChange={(e) => setValues((prev) => ({ ...prev, identifier: e.target.value }))}
            placeholder={t.fields.identifierPlaceholder}
            className="smallRegular w-full bg-transparent px-3 py-3 text-text-primary placeholder:text-text-secondary/70 focus:outline-none"
          />
          <User className="me-3 h-4 w-4 shrink-0 text-text-secondary" />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label htmlFor="login-password" className="smallMedium block text-start text-text-primary">
          {t.fields.password}
        </label>
        <div className="flex items-center overflow-hidden rounded-xl border border-border bg-background/60 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            required
            value={values.password}
            onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
            placeholder="••••••••"
            className="smallRegular w-full bg-transparent px-3 py-3 text-text-primary placeholder:text-text-secondary/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="me-3 text-text-secondary transition-colors hover:text-text-primary"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between pt-0.5">
        <label className="captionMedium inline-flex cursor-pointer items-center gap-2 text-text-secondary">
          <input
            type="checkbox"
            checked={values.rememberMe}
            onChange={(e) => setValues((prev) => ({ ...prev, rememberMe: e.target.checked }))}
            className="h-4 w-4 rounded border-border accent-primary"
          />
          <span>{t.actions.rememberMe}</span>
        </label>

        <button
          type="button"
          onClick={onForgotPassword}
          className="captionMedium text-primary transition-colors hover:text-secondary hover:underline"
        >
          {t.actions.forgotPassword}
        </button>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="smallSemiBold flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-white shadow-sm transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{t.actions.loginSubmit}</span>
        <ArrowIcon className="h-4 w-4" />
      </button>

      {/* Guest CTA */}
      <button
        type="button"
        onClick={onBrowseAsGuest}
        className="captionMedium flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background/50 px-4 py-3 text-text-secondary transition-colors hover:border-primary/40 hover:text-text-primary"
      >
        <UtensilsCrossed className="h-3.5 w-3.5 text-primary" />
        <span>{t.actions.browseAsGuest}</span>
      </button>

      {/* Terms footer */}
      <p className="captionRegular pt-1 text-center text-text-secondary">
        {t.consents.termsPrefix}{' '}
        <a href="#terms" className="text-text-primary underline-offset-2 hover:underline">
          {t.consents.terms}
        </a>{' '}
        {t.consents.and}{' '}
        <a href="#privacy" className="text-text-primary underline-offset-2 hover:underline">
          {t.consents.privacy}
        </a>
      </p>
    </form>
  );
}