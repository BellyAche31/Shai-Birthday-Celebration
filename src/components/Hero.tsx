import { useT } from '../LanguageContext';
import PhotoBackdrop from './PhotoBackdrop';
import Signoff from './Signoff';
import Reveal from './Reveal';

export default function Hero() {
  const t = useT();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-28 text-center"
    >
      <PhotoBackdrop
        src="/images/bg-nyc-midtown.jpg"
        variant="city"
        opacity={0.55}
        blurPx={2}
        grayscale={0.35}
        sizingClassName="[background-size:cover] [background-position:50%_45%]"
        overlayClassName="scrim-hero"
        transparent
      />

      <div className="relative z-10 flex flex-col items-center">
        <Reveal delay={120}>
          <p className="font-sans text-[10px] uppercase tracking-widest2 text-gold/80 sm:text-xs">
            {t.hero.place}
          </p>
        </Reveal>

        <Reveal delay={260}>
          <h1 className="mt-6 max-w-[16ch] font-display text-[2rem] leading-[1.12] tracking-wide text-onsurface sm:text-6xl">
            {t.hero.title}
          </h1>
        </Reveal>

        <Reveal delay={420}>
          <p className="mt-6 font-body text-lg italic text-onsurface/75 sm:text-2xl">
            {t.hero.subtitle}
          </p>
        </Reveal>

        <Reveal delay={560}>
          <Signoff size="md" className="mt-10" />
        </Reveal>
      </div>

      {/* Scroll cue. Deliberately loud: guests miss a subtle one. */}
      <button
        type="button"
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.94, behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-label={t.hero.scroll}
      >
        <span className="font-sans text-[10px] uppercase tracking-widest3 text-gold">
          {t.hero.scroll}
        </span>
        <span aria-hidden="true" className="relative block h-10 w-px overflow-hidden bg-gold/20">
          <span className="scroll-trace absolute inset-0 block bg-gold" />
        </span>
        <svg
          className="nudge-down text-gold"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </section>
  );
}
