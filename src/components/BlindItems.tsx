import { useState } from 'react';
import { useT } from '../LanguageContext';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';

export default function BlindItems() {
  const t = useT();
  const [flipped, setFlipped] = useState<number[]>([]);

  const toggle = (i: number) =>
    setFlipped((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-4xl">
        <Reveal className="text-center">
          <SectionLabel>{t.blindItems.label}</SectionLabel>
          <h2 className="wordmark mt-6 text-4xl sm:text-6xl">{t.blindItems.heading}</h2>
          <p className="mt-4 font-body text-base italic text-onsurface/70 sm:text-lg">
            {t.blindItems.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {t.blindItems.items.map((item, i) => {
            const isFlipped = flipped.includes(i);
            return (
              <Reveal key={i} delay={i * 90}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={isFlipped}
                  className="blind-card block h-52 w-full text-left sm:h-56"
                >
                  <div className={`blind-inner ${isFlipped ? 'is-flipped' : ''}`}>
                    {/* Front */}
                    <div aria-hidden={isFlipped} className="blind-face flex flex-col justify-between rounded-sm border border-gold/20 bg-alt/40 p-6">
                      <span className="font-sans text-[10px] uppercase tracking-widest2 text-gold/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="font-display text-lg leading-snug text-onsurface sm:text-xl">
                        {item.teaser}
                      </p>
                      <span className="font-sans text-[10px] uppercase tracking-widest2 text-onsurface/50">
                        {t.blindItems.tapToReveal}
                      </span>
                    </div>

                    {/* Back */}
                    <div aria-hidden={!isFlipped} className="blind-face blind-face-back flex flex-col justify-between rounded-sm border border-gold/50 bg-alt/70 p-6">
                      <span className="font-sans text-[10px] uppercase tracking-widest2 text-gold">
                        {t.blindItems.confirmed}
                      </span>
                      <p className="font-body text-base leading-relaxed text-onsurface sm:text-lg">
                        {item.reveal}
                      </p>
                      <span className="font-sans text-[10px] uppercase tracking-widest2 text-onsurface/50">
                        {t.blindItems.tapToHide}
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
