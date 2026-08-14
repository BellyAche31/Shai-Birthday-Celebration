import { useT } from '../LanguageContext';

/** Horizontally scrolling marquee of short all-caps headlines. */
export default function GossipTicker() {
  const t = useT();
  // Rendered twice: the track translates by exactly -50%, so the second copy
  // lands where the first began and the loop has no seam.
  const run = [...t.tickerHeadlines, ...t.tickerHeadlines];

  return (
    <section
      aria-label="Headlines"
      className="relative overflow-hidden border-y border-gold/15 py-3"
    >
      <div className="ticker-track">
        {run.map((headline, i) => (
          <span
            key={i}
            aria-hidden={i >= t.tickerHeadlines.length}
            className="flex shrink-0 items-center whitespace-nowrap font-sans text-[10px] uppercase tracking-widest2 text-gold/80 sm:text-xs"
          >
            {headline}
            <span aria-hidden="true" className="mx-6 text-gold/40">
              ✦
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
