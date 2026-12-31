import { useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Phone, ShieldCheck, User } from 'lucide-react';
import type { PasswordStrengthLevel, RegisterFormValues } from '../types/auth.types';
import ar from '../locales/ar.json';
import en from '../locales/en.json';

interface RegisterFormProps {
  lang: 'ar' | 'en';
  isLoading?: boolean;
  onSubmit: (values: RegisterFormValues) => void;
}

function getPasswordStrength(password: string): PasswordStrengthLevel {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score as PasswordStrengthLevel;
}

export function RegisterForm({ lang, isLoading = false, onSubmit }: RegisterFormProps) {
  const t = lang === 'ar' ? ar : en;
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [values, setValues] = useState<RegisterFormValues>({
    fullName: '',
    countryCode: '+963',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: true,
    joinVipClub: true,
  });

  const strength = useMemo(() => getPasswordStrength(values.password), [values.password]);

  const strengthLabel = useMemo(() => {
    const labels: Record<PasswordStrengthLevel, string> = {
      0: '',
      1: t.passwordStrength.weak,
      2: t.passwordStrength.fair,
      3: t.passwordStrength.good,
      4: t.passwordStrength.strong,
    };
    return labels[strength];
  }, [strength, t]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Full Name */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="reg-name" className="smallMedium inline-flex items-center gap-1.5 text-text-primary">
            <User className="h-3.5 w-3.5 text-primary" />
            <span>{t.fields.fullName}</span>
          </label>
          <span className="captionMedium text-primary">{t.fields.required}</span>
        </div>
        <div className="flex items-center overflow-hidden rounded-xl border border-border bg-background/60 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <input
            id="reg-name"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
            placeholder={t.fields.fullNamePlaceholder}
            className="smallRegular w-full bg-transparent px-3 py-3 text-text-primary placeholder:text-text-secondary/70 focus:outline-none"
          />
        </div>
      </div>

      {/* Phone Number */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="reg-phone" className="smallMedium inline-flex items-center gap-1.5 text-text-primary">
            <Phone className="h-3.5 w-3.5 text-primary" />
            <span>{t.fields.phone}</span>
          </label>
          <span className="captionRegular text-text-secondary">{t.fields.phoneHint}</span>
        </div>
        <div className="flex items-center overflow-hidden rounded-xl border border-border bg-background/60 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <select
            aria-label="Country code"
            dir="ltr"
            value={values.countryCode}
            onChange={(e) => setValues((prev) => ({ ...prev, countryCode: e.target.value }))}
            className="smallMedium border-e border-border bg-transparent px-2.5 py-3 text-text-secondary focus:outline-none"
          >
            <option value="+963">+963</option>
            <option value="+966">+966</option>
            <option value="+971">+971</option>
          </select>
          <input
            id="reg-phone"
            type="tel"
            required
            dir="ltr"
            value={values.phone}
            onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
            placeholder={t.fields.identifierPlaceholder}
            className="smallRegular w-full bg-transparent px-3 py-3 text-text-primary placeholder:text-text-secondary/70 focus:outline-none"
          />
        </div>
      </div>

      {/* Password + Strength Meter */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="reg-password" className="smallMedium inline-flex items-center gap-1.5 text-text-primary">
            <Lock className="h-3.5 w-3.5 text-primary" />
            <span>{t.fields.password}</span>
          </label>
          <span className="captionRegular text-text-secondary">{t.fields.passwordHint}</span>
        </div>
        <div className="flex items-center overflow-hidden rounded-xl border border-border bg-background/60 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <input
            id="reg-password"
            type={showPassword ? 'text' : 'password'}
            required
            minLength={8}
            value={values.password}
            onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
            placeholder="••••••••••••"
            className="smallRegular w-full bg-transparent px-3 py-3 text-text-primary placeholder:text-text-secondary/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="me-3 text-text-secondary transition-colors hover:text-text-primary"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {/* 4-segment strength bar */}
        <div className="space-y-1 pt-1">
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-1 rounded-full transition-colors ${
                  strength >= step ? 'bg-primary' : 'bg-border'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span className="captionRegular text-text-secondary">{t.passwordStrength.hint}</span>
            {strength > 0 && (
              <span className="captionMedium inline-flex items-center gap-1 text-primary">
                <ShieldCheck className="h-3 w-3" />
                {t.passwordStrength.label} {strengthLabel}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Confirm Password */}
      <div className="space-y-1.5">
        <label htmlFor="reg-confirm" className="smallMedium inline-flex items-center gap-1.5 text-text-primary">
          <Lock className="h-3.5 w-3.5 text-primary" />
          <span>{t.fields.confirmPassword}</span>
        </label>
        <div className="flex items-center overflow-hidden rounded-xl border border-border bg-background/60 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <input
            id="reg-confirm"
            type={showConfirm ? 'text' : 'password'}
            required
            value={values.confirmPassword}
            onChange={(e) => setValues((prev) => ({ ...prev, confirmPassword: e.target.value }))}
            placeholder="••••••••••••"
            className="smallRegular w-full bg-transparent px-3 py-3 text-text-primary placeholder:text-text-secondary/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            className="me-3 text-text-secondary transition-colors hover:text-text-primary"
          >
            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3 pt-1">
        <label className="captionMedium flex cursor-pointer items-start gap-2.5 text-start text-text-primary">
          <input
            type="checkbox"
            required
            checked={values.acceptTerms}
            onChange={(e) => setValues((prev) => ({ ...prev, acceptTerms: e.target.checked }))}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-primary"
          />
          <span>{t.consents.acceptTerms}</span>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-background/40 p-3 text-start">
          <input
            type="checkbox"
            checked={values.joinVipClub}
            onChange={(e) => setValues((prev) => ({ ...prev, joinVipClub: e.target.checked }))}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-primary"
          />
          <span className="space-y-0.5">
            <span className="captionBold block text-text-primary">{t.consents.vipTitle}</span>
            <span className="captionRegular block text-text-secondary">{t.consents.vipDescription}</span>
          </span>
        </label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="smallSemiBold flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-white shadow-sm transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{t.actions.registerSubmit}</span>
        <ArrowIcon className="h-4 w-4" />
      </button>
    </form>
  );
}