import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Хук зворотного відліку таймера для кожного питання.
 * @param {number} initialSeconds
 * @param {Function} onExpire
 */
export function useTimer(initialSeconds, onExpire) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    if (secondsLeft <= 0) {
      setIsRunning(false);
      if (onExpireRef.current) {
        onExpireRef.current();
      }
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [isRunning, secondsLeft]);

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(
    (autoStart = true) => {
      setSecondsLeft(initialSeconds);
      setIsRunning(autoStart);
    },
    [initialSeconds]
  );

  return { secondsLeft, isRunning, start, pause, reset };
}
