import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import { burstConfetti } from '../lib/confetti';
import PhotoBackdrop from './PhotoBackdrop';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';

export default function Rsvp() {
  const t = useT();

  return (
    <section id="rsvp" className="relative overflow-hidden px-6 py-24 sm:py-32">
      <PhotoBackdrop
        src={invitationConfig.portraitPhotoAlt}
        variant="champagne"
        opacity={0.17}
        blurPx={7}
        grayscale={0.65}
        sizingClassName="[background-size:cover] [background-position:50%_25%]"
        overlayClassName="bg-transparent"
        transparent
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <Reveal>
          <SectionLabel>{t.rsvp.label}</SectionLabel>
          <h2 className="wordmark mt-6 text-5xl sm:text-7xl">{t.rsvp.heading}</h2>
          <p className="mt-5 font-body text-base text-onsurface/75 sm:text-lg">
            {t.rsvp.subtitle}
          </p>
        </Reveal>

        {!invitationConfig.allowPlusOnes ? (
          <Reveal delay={120}>
            <p className="mt-4 font-sans text-[10px] uppercase tracking-widest2 text-gold">
              {t.rsvp.exclusivity}
            </p>
          </Reveal>
        ) : null}

        <Reveal delay={220}>
          <div className="mx-auto mt-10 max-w-sm">
            {/* The loudest thing on the page — the one action every guest must
                take. Filled beats outlined here precisely because nothing else
                on the page is filled. Keep it that way. */}
            <a
              href={invitationConfig.rsvpUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => burstConfetti()}
              className="rsvp-cta group flex w-full items-center justify-center gap-3 rounded-sm bg-gold py-5 font-sans text-sm font-medium uppercase tracking-widest2 text-ink transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99] sm:text-base"
            >
              {t.rsvp.button}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <p className="mt-4 font-body text-sm text-onsurface/55">{t.rsvp.helper}</p>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <p className="mx-auto mt-10 max-w-md font-body text-base italic text-onsurface/70">
            {t.rsvp.giftNote}
          </p>
        </Reveal>

        <Reveal delay={420}>
          <div className="mt-12 border-t border-gold/20 pt-8">
            <h3 className="font-sans text-[10px] uppercase tracking-widest2 text-gold">
              {t.rsvp.contactLabel}
            </h3>
            <ul className="mt-5 flex flex-col items-center gap-3">
              {invitationConfig.contacts.map((contact) => (
                <li key={contact.tel}>
                  {/* tel: so a phone dials straight from the tap. */}
                  <a
                    href={`tel:${contact.tel}`}
                    className="font-body text-base text-onsurface transition-colors duration-200 hover:text-gold sm:text-lg"
                  >
                    {contact.name} · {contact.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
