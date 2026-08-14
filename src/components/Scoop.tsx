import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import SectionLabel from './SectionLabel';
import GoldLine from './GoldLine';
import Reveal from './Reveal';
import SmartImage from './SmartImage';

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export default function Scoop() {
  const t = useT();

  return (
    <section id="scoop" className="relative px-6 py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-5xl">
        <Reveal className="text-center">
          <SectionLabel>{t.scoop.label}</SectionLabel>
          <h2 className="wordmark mt-6 text-4xl sm:text-6xl">{t.scoop.heading}</h2>
          <GoldLine className="mx-auto mt-6 w-28" />
        </Reveal>

        <div className="mt-14 grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal delay={120} className="flex justify-center">
            <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-sm border border-gold/30">
              <SmartImage
                src={invitationConfig.portraitPhotoAlt}
                alt={t.alt.portraitGold}
                variant="champagne"
                className="h-full w-full object-cover"
                style={{ objectPosition: invitationConfig.portraitPhotoAltFocus }}
              />
              {/* Corner fall-off. A radial gradient, not a filter. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 76% 64% at 50% 46%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.22) 74%, rgba(0,0,0,0.46) 100%)',
                }}
              />
            </div>
          </Reveal>

          <Reveal delay={240}>
            <dl className="space-y-7">
              <div className="flex gap-4">
                <span className="mt-1 text-gold">
                  <CalendarIcon />
                </span>
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-widest2 text-gold/70">
                    {t.scoop.dateLabel}
                  </dt>
                  <dd className="mt-1 font-display text-lg text-onsurface sm:text-xl">
                    {t.scoop.dateDisplay}
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="mt-1 text-gold">
                  <ClockIcon />
                </span>
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-widest2 text-gold/70">
                    {t.scoop.timeLabel}
                  </dt>
                  <dd className="mt-1 font-display text-lg text-onsurface sm:text-xl">
                    {t.scoop.timeDisplay}
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="mt-1 text-gold">
                  <PinIcon />
                </span>
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-widest2 text-gold/70">
                    {t.scoop.venueLabel}
                  </dt>
                  <dd className="mt-1 font-display text-lg text-onsurface sm:text-xl">
                    {invitationConfig.venue}
                  </dd>
                  <dd className="mt-1 font-body text-sm text-onsurface/65 sm:text-base">
                    {invitationConfig.address}
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-14">
          <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-gold/20">
            <SmartImage
              src="/images/venue-dos-casa.jpg"
              alt={t.alt.venue}
              variant="architecture"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="font-display text-lg tracking-wide text-ivory sm:text-2xl">
                {invitationConfig.venue}
              </p>
              <p className="mt-1 font-body text-sm text-ivory/75 sm:text-base">
                {invitationConfig.address}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={invitationConfig.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-gold/50 px-6 py-3 text-center font-sans text-[11px] uppercase tracking-widest2 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10"
            >
              {t.scoop.googleMaps}
            </a>
            <a
              href={invitationConfig.wazeUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-gold/50 px-6 py-3 text-center font-sans text-[11px] uppercase tracking-widest2 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10"
            >
              {t.scoop.waze}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
