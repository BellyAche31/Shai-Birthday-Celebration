import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

type Props = { value: number; label: string };

const FLIP_MS = 550;

const pad = (n: number) => String(n).padStart(2, '0');

/** One split-flap card: the old value on the front, the new one on the back. */
export default function FlipUnit({ value, label }: Props) {
  const [display, setDisplay] = useState(value);
  const [next, setNext] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const [resetting, setResetting] = useState(false);

  // display is mirrored into a ref so the effect below can depend on `value`
  // alone. If it depended on the display state too, committing the new value
  // would re-run the effect, and its cleanup would cancel the pending rAFs —
  // leaving .is-resetting stuck on forever, which kills the transition and
  // with it the flip.
  const displayRef = useRef(value);
  const timerRef = useRef<number | null>(null);
  const raf1Ref = useRef(0);
  const raf2Ref = useRef(0);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      cancelAnimationFrame(raf1Ref.current);
      cancelAnimationFrame(raf2Ref.current);
    },
    [],
  );

  useEffect(() => {
    if (value === displayRef.current) return;

    if (prefersReducedMotion()) {
      displayRef.current = value;
      setDisplay(value);
      setNext(value);
      return;
    }

    setNext(value);
    setFlipping(true);

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      displayRef.current = value;
      setDisplay(value);
      setFlipping(false);
      // Third state. The card carries a permanent transition, so clearing
      // .is-flipping alone would ease it backward over another 550ms and every
      // tick would read as a flip followed by a visible reverse spin.
      setResetting(true);
      // Double rAF: let the browser paint the transition-less reset before the
      // transition is re-armed.
      raf1Ref.current = requestAnimationFrame(() => {
        raf2Ref.current = requestAnimationFrame(() => setResetting(false));
      });
    }, FLIP_MS);

    // Only the timer is cancelled here, and only when a newer value arrives
    // mid-flip (or on unmount) — which is exactly when restarting is right.
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [value]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flip-unit h-16 w-14 sm:h-20 sm:w-16">
        <div
          className={`flip-card ${flipping ? 'is-flipping' : ''} ${resetting ? 'is-resetting' : ''}`}
        >
          <div className="flip-face items-center justify-center rounded-sm border border-gold/25 bg-alt/60 font-display text-2xl text-onsurface sm:text-3xl">
            {pad(display)}
          </div>
          <div className="flip-face flip-face-back items-center justify-center rounded-sm border border-gold/25 bg-alt/60 font-display text-2xl text-onsurface sm:text-3xl">
            {pad(next)}
          </div>
        </div>
      </div>
      <span className="font-sans text-[9px] uppercase tracking-widest2 text-gold/70 sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}
