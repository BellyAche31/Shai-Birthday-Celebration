import { useEffect, useRef, useState } from 'react';
import { useT } from '../LanguageContext';
import { assetUrl } from '../assetUrl';
import { prefersReducedMotion } from '../lib/motion';
import IntroTitle from './IntroTitle';
import SpottedCard from './SpottedCard';

type Phase = 'title-in' | 'title' | 'card' | 'out';

type Props = { onFinish: () => void };

const TIMINGS = {
  normal: { title: 500, card: 6200, out: 18200, finish: 19100 },
  reduced: { title: 50, card: 1400, out: 6800, finish: 7300 },
};

const CITY_SETTLE_MS = 3400;

export default function IntroReveal({ onFinish }: Props) {
  const t = useT();
  const reduced = prefersReducedMotion();
  const timings = reduced ? TIMINGS.reduced : TIMINGS.normal;

  const [phase, setPhase] = useState<Phase>('title-in');
  const [visible, setVisible] = useState(false);
  const [citySettled, setCitySettled] = useState(reduced);
  const [cityFailed, setCityFailed] = useState(false);

  // The overlay must FADE IN. Mounted at opacity-0 and flipped after a double
  // rAF — a single frame gets coalesced with the mount and the transition
  // never runs, replacing the envelope with a slab of black in one frame.
  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setVisible(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  const finishRef = useRef(onFinish);
  finishRef.current = onFinish;

  const timeoutsRef = useRef<number[]>([]);
  const clearAll = () => {
    timeoutsRef.current.forEach(window.clearTimeout);
    timeoutsRef.current = [];
  };

  useEffect(() => {
    const push = (fn: () => void, ms: number) => {
      timeoutsRef.current.push(window.setTimeout(fn, ms));
    };
    push(() => setPhase('title'), timings.title);
    push(() => setPhase('card'), timings.card);
    push(() => setPhase('out'), timings.out);
    push(() => finishRef.current(), timings.finish);
    if (!reduced) push(() => setCitySettled(true), CITY_SETTLE_MS);
    return clearAll;
  }, [timings, reduced]);

  // Guarded: without the arming delay the very tap that opened the invitation
  // lands on this overlay as it mounts under the finger and instantly skips
  // the first beat.
  const armedRef = useRef(false);
  useEffect(() => {
    const id = window.setTimeout(() => {
      armedRef.current = true;
    }, 600);
    return () => window.clearTimeout(id);
  }, []);

  const skip = () => {
    if (!armedRef.current) return;
    clearAll();
    setPhase('out');
    window.setTimeout(() => finishRef.current(), 600);
  };

  const titleShown = phase === 'title' || phase === 'title-in';
  const cardShown = phase === 'card';

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden bg-ink transition-opacity duration-700 ${
        visible && phase !== 'out' ? 'opacity-100' : 'opacity-0'
      }`}
      onPointerDown={skip}
    >
      {/* City backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        {cityFailed ? (
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 80% 55% at 50% 95%, rgba(232,219,160,0.22), transparent 70%), linear-gradient(180deg, #05060b 0%, #0b1020 55%, #161c30 100%)',
            }}
          />
        ) : (
          <img
            src={assetUrl('/images/bg-nyc-empire.jpg')}
            alt=""
            className={`intro-city h-full w-full object-cover ${citySettled ? 'is-settled' : ''}`}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onError={() => setCityFailed(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink/85" />
      </div>

      {/* Title beat */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
          titleShown ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <IntroTitle text={t.intro.title} eyebrow={t.intro.eyebrow} reducedMotion={reduced} />
      </div>

      {/* Dispatch beat */}
      <div
        className={`absolute inset-0 flex items-center justify-center overflow-y-auto py-10 transition-opacity duration-700 ${
          cardShown ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <SpottedCard visible={cardShown} />
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          armedRef.current = true;
          skip();
        }}
        className="absolute bottom-6 right-6 z-10 rounded-sm border border-ivory/25 px-4 py-2 font-sans text-[10px] uppercase tracking-widest2 text-ivory/70 transition-colors duration-200 hover:border-ivory/60 hover:text-ivory"
      >
        {t.intro.skip}
      </button>
    </div>
  );
}
