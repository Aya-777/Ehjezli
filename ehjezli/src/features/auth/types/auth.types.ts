export type AuthTab = 'login' | 'register';

export interface LoginFormValues {
  identifier: string;
  countryCode: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterFormValues {
  fullName: string;
  countryCode: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  joinVipClub: boolean;
}

export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4;