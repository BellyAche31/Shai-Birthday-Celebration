import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';
import SmartImage from './SmartImage';

function Swatch({ hex, name }: { hex: string; name: string }) {
  return (
    <div className="mt-4 flex flex-col items-center gap-2">
      <span
        aria-hidden="true"
        className="block h-5 w-5 rounded-full border border-gold/40"
        style={{ backgroundColor: hex }}
      />
      <span className="font-sans text-[10px] uppercase tracking-widest2 text-onsurface/70">
        {name}
      </span>
    </div>
  );
}

export default function DressCode() {
  const t = useT();
  const { women, men, menReferenceImage } = invitationConfig.dressCodePalette;

  return (
    <section className="relative flex min-h-[70vh] flex-col justify-center px-6 py-24 sm:py-32">
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <SectionLabel>{t.dressCode.label}</SectionLabel>
          <h2 className="wordmark mt-6 text-4xl sm:text-6xl">{t.dressCode.heading}</h2>
          <p className="mt-4 font-body text-base italic text-onsurface/70 sm:text-lg">
            {t.dressCode.note}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <p
            className="mx-auto mt-8 max-w-xl rounded-sm border border-gold/40 px-6 py-4 font-sans text-[11px] uppercase leading-relaxed tracking-widest text-ivory sm:text-xs"
            style={{ backgroundColor: 'rgba(58, 16, 24, 0.2)' }}
          >
            {t.dressCode.styleAlert}
          </p>
        </Reveal>

        {/* Women */}
        <Reveal delay={220} className="mt-16">
          <h3 className="font-sans text-[11px] uppercase tracking-widest2 text-gold">
            {t.dressCode.women}
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {women.map((colour, i) => (
              <div key={colour.name} className="flex flex-col items-center">
                {/* Transparent PNGs with the studio background already keyed
                    out: no frame, no border, no shadow, object-contain. A box
                    would simply put the white back. */}
                <SmartImage
                  src={colour.image ?? ''}
                  alt={t.alt.dressWomen.replace('{color}', t.dressCode.womenColors[i] ?? colour.name)}
                  variant="silhouette"
                  className="h-56 w-full object-contain sm:h-64"
                />
                <Swatch hex={colour.hex} name={t.dressCode.womenColors[i] ?? colour.name} />
              </div>
            ))}
          </div>
        </Reveal>

        {/* Men */}
        <Reveal delay={320} className="mt-16">
          <h3 className="font-sans text-[11px] uppercase tracking-widest2 text-gold">
            {t.dressCode.men}
          </h3>
          <div className="mt-8 flex flex-col items-center">
            <SmartImage
              src={menReferenceImage}
              alt={t.alt.dressMen.replace('{color}', t.dressCode.menColors[0] ?? men[0].name)}
              variant="silhouette"
              className="h-56 w-full max-w-[220px] object-contain sm:h-64"
            />
            <Swatch hex={men[0].hex} name={t.dressCode.menColors[0] ?? men[0].name} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
