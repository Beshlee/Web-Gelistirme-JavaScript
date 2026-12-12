import { useEffect, useState } from 'react';

/**
 * useState gibi çalışır, değeri tarayıcının LocalStorage'ında saklar.
 * Sayfa yenilendiğinde veriler kaybolmaz.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
