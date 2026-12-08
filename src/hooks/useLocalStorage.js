import { useState, useEffect } from 'react';

/**
 * Хук для синхронізації стану з localStorage.
 * @template T
 * @param {string} key
 * @param {T} initialValue
 * @returns {[T, Function]}
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ігноруємо помилки квоти або приватного режиму браузера
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
