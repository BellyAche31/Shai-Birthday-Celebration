import { useEffect, useState } from 'react';

export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function remaining(targetMs: number): Countdown {
  const diff = targetMs - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: false,
  };
}

/**
 * Countdown to an ISO local date string.
 *
 * Deliberately NOT setInterval(tick, 1000): a fixed interval drifts against
 * the wall clock until two ticks land inside the same second, at which point
 * the seconds tile flips twice and then appears to sit still. Chaining
 * setTimeout and recomputing the delay from the target each tick keeps every
 * tick aligned to the moment the remaining time actually crosses a whole
 * second.
 */
export function useCountdown(isoDate: string): Countdown {
  const targetMs = new Date(isoDate).getTime();
  const [value, setValue] = useState<Countdown>(() => remaining(targetMs));

  useEffect(() => {
    let timer = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const next = remaining(targetMs);
      setValue(next);
      if (next.done) return;
      // Time until the *next* whole-second boundary of the remaining time,
      // plus a hair so the recomputation lands just after the crossing.
      const delay = ((targetMs - Date.now()) % 1000 || 1000) + 20;
      timer = window.setTimeout(tick, delay);
    };

    tick();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [targetMs]);

  return value;
}

export default useCountdown;
