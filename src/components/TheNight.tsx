import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';
import KeepACopy from './KeepACopy';

export default function TheNight() {
  const t = useT();

  return (
    <section id="the-night" className="relative px-6 py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-2xl">
        <Reveal className="text-center">
          <SectionLabel>{t.theNight.label}</SectionLabel>
          <h2 className="wordmark mt-6 text-4xl sm:text-6xl">{t.theNight.heading}</h2>
        </Reveal>

        <ol className="relative mt-14">
          {/* The rail */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent"
          />
          {invitationConfig.program.map((item, i) => (
            <Reveal as="li" key={item.time} delay={i * 70} className="relative flex gap-6 pb-9 pl-8">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full border border-gold/50 bg-surface"
              >
                <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <div>
                <span className="font-sans text-[10px] uppercase tracking-widest2 text-gold">
                  {item.time}
                </span>
                {/* Titles come from t.programTitles, index-matched to
                    config.program — a row added to one must be added to the
                    other. */}
                <p className="mt-1 font-display text-lg tracking-wide text-onsurface sm:text-2xl">
                  {t.programTitles[i] ?? item.title}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <KeepACopy />
      </div>
    </section>
  );
}
