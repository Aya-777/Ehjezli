import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import i18n from '@/shared/i18n';

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach auth token & active language
httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers['Accept-Language'] = i18n.language || 'en';
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Response interceptor: normalize errors
httpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response?.status === 401) {
      // Handle unauthorized (e.g., clear token or trigger refresh/logout)
      localStorage.removeItem('access_token');
    }

    const message =
      error.response?.data?.message || error.message || 'An unexpected error occurred';

    return Promise.reject(new Error(message));
  }
);