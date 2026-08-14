import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';

type Props = {
  onComplete: () => void;
  label: string;
  hint?: string;
  /** ms the guest must hold before the button fires. */
  holdMs?: number;
  className?: string;
};

/**
 * Press-and-hold control.
 *
 * There is deliberately NO onClick: a plain tap must do nothing, or the hold
 * is decorative. The gold fill is driven by a CSS transition whose duration IS
 * holdMs, so the bar and the timer cannot drift apart.
 */
const HoldButton = forwardRef<HTMLButtonElement, Props>(function HoldButton(
  { onComplete, label, hint, holdMs = 1100, className = '' },
  ref,
) {
  const [holding, setHolding] = useState(false);
  const timerRef = useRef<number | null>(null);
  const doneRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (doneRef.current || timerRef.current !== null) return;
    setHolding(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      doneRef.current = true;
      setHolding(false);
      onComplete();
    }, holdMs);
  }, [holdMs, onComplete]);

  const cancel = useCallback(() => {
    clearTimer();
    setHolding(false);
  }, [clearTimer]);

  useEffect(() => clearTimer, [clearTimer]);

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <button
        ref={ref}
        type="button"
        // touch-manipulation + select-none, plus the context-menu guard below:
        // without them iOS raises the copy/share callout mid-hold.
        className="relative isolate overflow-hidden rounded-sm border border-gold/70 px-10 py-4 font-sans text-xs uppercase tracking-widest2 text-gold transition-colors duration-200 touch-manipulation select-none sm:text-sm"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start();
        }}
        onPointerUp={cancel}
        onPointerCancel={cancel}
        onPointerLeave={cancel}
        onKeyDown={(e) => {
          if (e.repeat) return;
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            start();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') cancel();
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span
          aria-hidden="true"
          className="hold-fill absolute inset-0 -z-10 origin-left bg-gold"
          style={{
            transform: holding ? 'scaleX(1)' : 'scaleX(0)',
            transitionProperty: 'transform',
            transitionTimingFunction: 'linear',
            // The fill duration IS the hold duration.
            transitionDuration: holding ? `${holdMs}ms` : '200ms',
            ['--hold-dur' as string]: `${holdMs}ms`,
          }}
        />
        <span className={`relative transition-colors duration-200 ${holding ? 'text-ink' : ''}`}>
          {label}
        </span>
      </button>
      {hint ? (
        <span className="font-sans text-[10px] uppercase tracking-widest2 text-ivory/50">
          {hint}
        </span>
      ) : null}
    </div>
  );
});

export default HoldButton;
