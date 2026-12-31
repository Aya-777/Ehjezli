export const storage = {
  get<T extends string>(key: string): T | null {
    try {
      return localStorage.getItem(key) as T | null;
    } catch {
      return null;
    }
  },

  set(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or private-mode errors
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  },
};