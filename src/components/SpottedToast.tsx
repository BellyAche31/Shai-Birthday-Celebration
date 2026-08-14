import { useEffect, useMemo, useRef, useState } from 'react';
import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import { shuffle, weave } from '../lib/shuffle';

const FIRST_DELAY = 4000;
const CYCLE = 7000;
const FADE = 500;

export default function SpottedToast() {
  const t = useT();

  // Shuffled fresh on every page load — useMemo with no dependencies runs once
  // per mount, so the toast never opens on the same item twice.
  const feed = useMemo(() => {
    const headlines = shuffle(t.spottedHeadlines);

    /* FABRICATED FEATURE — invented "just RSVP'd" notices.
       These are set dressing for the gossip-column conceit; nobody named here
       has actually replied. Any invented name that collides with a real
       guest's first name is filtered out, because such a notice would read as
       a genuine reply from that person rather than as part of the fiction.
       To remove the feature: delete this block, invitationConfig
       .rsvpTickerNames, and the `rsvpToast` string in i18n.ts. */
    const realFirstNames = new Set(
      [
        ...invitationConfig.roses,
        ...invitationConfig.gossipsAndShots.names,
        ...invitationConfig.giftBearers,
        ...invitationConfig.billBearers,
      ].map((full) => full.trim().split(/\s+/)[0]?.toLowerCase() ?? ''),
    );

    const rsvps = shuffle(
      invitationConfig.rsvpTickerNames.filter(
        (name) => !realFirstNames.has(name.trim().toLowerCase()),
      ),
    ).map((name) => t.rsvpToast.replace('{name}', name));
    /* END FABRICATED FEATURE */

    // Woven, not concatenated: a run of pure RSVPs reads like a queue.
    return weave(headlines, rsvps);
  }, [t]);

  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (dismissed || feed.length === 0) return;
    let cycleTimer = 0;
    let fadeTimer = 0;

    const showNext = () => {
      if (pausedRef.current) {
        cycleTimer = window.setTimeout(showNext, 1200);
        return;
      }
      setShown(false); // fade out
      fadeTimer = window.setTimeout(() => {
        setIndex((i) => (i + 1) % feed.length);
        setShown(true); // fade back in on the new item
        cycleTimer = window.setTimeout(showNext, CYCLE);
      }, FADE);
    };

    const first = window.setTimeout(() => {
      setShown(true);
      cycleTimer = window.setTimeout(showNext, CYCLE);
    }, FIRST_DELAY);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(cycleTimer);
      window.clearTimeout(fadeTimer);
    };
  }, [dismissed, feed.length]);

  if (dismissed || feed.length === 0) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className={`fixed bottom-5 left-5 z-40 max-w-[260px] rounded-sm border border-gold/30 bg-surface/90 p-4 pr-9 backdrop-blur-md transition-opacity duration-500 sm:max-w-xs ${
        shown ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <p className="font-sans text-[10px] uppercase leading-relaxed tracking-widest text-onsurface/80 sm:text-[11px]">
        {feed[index]}
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full text-onsurface/50 transition-colors duration-200 hover:text-gold"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
