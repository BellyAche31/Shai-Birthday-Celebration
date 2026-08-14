import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import { useCountdown } from '../hooks/useCountdown';
import { downloadIcs } from '../lib/calendarEvent';
import PhotoBackdrop from './PhotoBackdrop';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';
import FlipUnit from './FlipUnit';

export default function Countdown() {
  const t = useT();
  const { days, hours, minutes, seconds, done } = useCountdown(invitationConfig.eventDate);

  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32">
      <PhotoBackdrop
        src={invitationConfig.portraitPhoto}
        variant="nightlife"
        opacity={0.16}
        blurPx={7}
        grayscale={0.7}
        sizingClassName="[background-size:cover] [background-position:50%_30%]"
        overlayClassName="bg-transparent"
        transparent
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal>
          <SectionLabel>{t.countdown.label}</SectionLabel>
        </Reveal>

        {done ? (
          <Reveal delay={120}>
            <p className="mt-10 font-display text-2xl tracking-widest text-gold sm:text-4xl">
              {t.countdown.arrived}
            </p>
          </Reveal>
        ) : (
          <>
            <Reveal delay={120}>
              <div className="mt-10 flex items-start justify-center gap-3 sm:gap-6">
                <FlipUnit value={days} label={t.countdown.days} />
                <FlipUnit value={hours} label={t.countdown.hours} />
                <FlipUnit value={minutes} label={t.countdown.minutes} />
                <FlipUnit value={seconds} label={t.countdown.seconds} />
              </div>
            </Reveal>

            <Reveal delay={260}>
              <button
                type="button"
                onClick={() => downloadIcs(t.hero.title)}
                className="mt-12 rounded-sm border border-gold/50 px-7 py-3 font-sans text-[11px] uppercase tracking-widest2 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10"
              >
                {t.downloads.calendar}
              </button>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}
