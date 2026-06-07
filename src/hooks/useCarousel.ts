import { useState, useEffect, useCallback, useRef } from "react";

type UseCarouselOptions = {
  total: number;
  autoPlayInterval?: number; // ms, 0 = no autoplay
  loop?: boolean;
};

export function useCarousel({
  total,
  autoPlayInterval = 0,
  loop = true,
}: UseCarouselOptions) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (index: number) => {
      setCurrent(() => {
        if (loop) {
          return (index + total) % total;
        }
        return Math.max(0, Math.min(index, total - 1));
      });
    },
    [total, loop],
  );

  const next = useCallback(() => go(current + 1), [current, go]);
  const prev = useCallback(() => go(current - 1), [current, go]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (autoPlayInterval > 0) {
      timerRef.current = setInterval(() => {
        setCurrent((c) =>
          loop ? (c + 1) % total : Math.min(c + 1, total - 1),
        );
      }, autoPlayInterval);
    }
  }, [autoPlayInterval, total, loop]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  // Pause on user interaction then restart
  const handleNext = useCallback(() => {
    next();
    resetTimer();
  }, [next, resetTimer]);

  const handlePrev = useCallback(() => {
    prev();
    resetTimer();
  }, [prev, resetTimer]);

  const handleGo = useCallback(
    (i: number) => {
      go(i);
      resetTimer();
    },
    [go, resetTimer],
  );

  return { current, next: handleNext, prev: handlePrev, go: handleGo };
}
