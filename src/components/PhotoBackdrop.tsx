import { useEffect, useState } from 'react';
import type { ArtVariant } from '../config';
import { assetUrl } from '../assetUrl';
import PlaceholderArt from './PlaceholderArt';

type Props = {
  src: string;
  variant?: ArtVariant;
  opacity?: number;
  blurPx?: number;
  grayscale?: number;
  /** e.g. '[background-size:cover] [background-position:58%_38%]' */
  sizingClassName?: string;
  overlayClassName?: string;
  /**
   * Drops the opaque ink plate underneath, so the bokeh field still reads
   * through the photo. Sections on the home page want this; the cover, which
   * has no field behind it, does not.
   */
  transparent?: boolean;
  className?: string;
};

/**
 * A photo used as set dressing: darkened, desaturated, softly blurred.
 *
 * The blur here is a deliberate, permanent visual property of a decorative
 * layer that never animates and carries no text — unlike the entrance-blur
 * traps described in the compositing rule, which pin *content* to a
 * low-resolution composited layer.
 */
export default function PhotoBackdrop({
  src,
  variant = 'texture',
  opacity = 0.5,
  blurPx = 4,
  grayscale = 0.6,
  sizingClassName = '[background-size:cover] [background-position:center]',
  overlayClassName = 'bg-gradient-to-b from-ink/70 via-ink/45 to-ink/85',
  transparent = false,
  className = '',
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = assetUrl(src);

  // Decode before revealing, so the photo fades up whole rather than popping
  // in half-painted.
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setLoaded(true);
    };
    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    img.src = url;
    return () => {
      cancelled = true;
    };
  }, [url]);

  // A transparent backdrop has the bokeh field and the themed page behind it,
  // so a missing photo should leave exactly that. Painting the dark generated
  // art — or even just the scrim and vignette — would band the section with a
  // grey slab in light mode. The opaque variant (the cover) still needs its
  // art, because nothing sits behind it.
  if (failed && transparent) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        transparent ? '' : 'bg-ink'
      } ${className}`}
    >
      {failed ? (
        <PlaceholderArt variant={variant} style={{ opacity }} />
      ) : (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${sizingClassName}`}
          style={{
            backgroundImage: `url(${url})`,
            opacity: loaded ? opacity : 0,
            filter: `blur(${blurPx}px) grayscale(${grayscale})`,
            // Scale past the edges so the blur does not reveal a soft border.
            transform: blurPx > 0 ? 'scale(1.06)' : undefined,
          }}
        />
      )}

      <div className={`absolute inset-0 ${overlayClassName}`} />

      {/* Radial vignette */}
      <div className="page-vignette" />

      {/* Faint animated film grain */}
      <div
        className="film-grain absolute -inset-[10%] opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/></filter><rect width='120' height='120' filter='url(%23n)' opacity='0.6'/></svg>\")",
          backgroundSize: '120px 120px',
        }}
      />
    </div>
  );
}
