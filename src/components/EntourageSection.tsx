import { useT } from '../LanguageContext';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';

type Props = {
  /** The wordmark title, e.g. 'The ### Roses'. */
  label: string;
  heading: string;
  note: string;
  names: string[];
  /** Alternates so four sections in a row don't read as one long block. */
  tone: 'surface' | 'alt';
};

/**
 * One component behind all four entourage sections.
 * The grid is an <ol> so the order is conveyed semantically, not just visually.
 */
export default function EntourageSection({ label, heading, note, names, tone }: Props) {
  const t = useT();

  return (
    <section
      className={`relative px-6 py-24 sm:py-32 ${
        // Transparent roots only — a solid background would hide the bokeh
        // field. The tone is a faint tint, not a fill.
        tone === 'alt'
          ? 'before:pointer-events-none before:absolute before:inset-0 before:bg-alt/25 before:content-[""]'
          : ''
      }`}
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        <Reveal className="text-center">
          <h2 className="wordmark text-4xl sm:text-6xl">{label}</h2>
          <SectionLabel className="mt-6">{heading}</SectionLabel>
          <p className="mt-6 font-sans text-[10px] uppercase tracking-widest2 text-onsurface/45">
            {t.insidersNote}
          </p>
          <p className="mt-2 font-body text-base italic text-onsurface/70 sm:text-lg">{note}</p>
        </Reveal>

        <ol className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {names.map((name, i) => (
            <Reveal as="li" key={`${name}-${i}`} delay={Math.min(i, 8) * 60}>
              <div className="group relative overflow-hidden rounded-sm border border-gold/20 bg-gold/[0.03] px-4 py-5 transition-colors duration-300 hover:border-gold/60">
                {/* The numeral is printed ONCE. An earlier version rendered a
                    small label as well as this ghosted figure, which read as a
                    bug. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-1 font-display text-4xl leading-none text-gold/25 transition-colors duration-300 group-hover:text-gold/45 sm:text-5xl"
                >
                  {i + 1}
                </span>
                <span aria-hidden="true" className="block h-px w-8 bg-gold/40" />
                <span className="mt-3 block pr-8 font-body text-base text-onsurface sm:text-lg">
                  {name}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
