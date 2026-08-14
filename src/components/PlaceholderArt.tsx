import type { CSSProperties } from 'react';
import type { ArtVariant } from '../config';

/**
 * Generated CSS art, used when a photo fails to load so a missing file never
 * leaves a blank panel. Gradients only — no filters, so nothing here promotes
 * a composited layer.
 */

const VARIANTS: Record<ArtVariant, string> = {
  city:
    'radial-gradient(ellipse 80% 55% at 50% 95%, rgba(232,219,160,0.22), transparent 70%),' +
    'linear-gradient(180deg, #05060b 0%, #0b1020 55%, #161c30 100%)',
  texture:
    'repeating-linear-gradient(135deg, rgba(232,219,160,0.05) 0 10px, transparent 10px 20px),' +
    'linear-gradient(160deg, #0d0d10 0%, #17161c 100%)',
  silhouette:
    'radial-gradient(circle at 50% 32%, rgba(232,219,160,0.24), transparent 46%),' +
    'linear-gradient(180deg, #101017 0%, #05050a 100%)',
  interior:
    'radial-gradient(ellipse 70% 60% at 30% 25%, rgba(232,129,92,0.28), transparent 70%),' +
    'linear-gradient(150deg, #1a1410 0%, #0b0908 100%)',
  champagne:
    'radial-gradient(circle at 60% 30%, rgba(244,236,196,0.32), transparent 55%),' +
    'linear-gradient(200deg, #17130c 0%, #0a0806 100%)',
  flowers:
    'radial-gradient(circle at 30% 70%, rgba(226,106,168,0.26), transparent 55%),' +
    'radial-gradient(circle at 72% 34%, rgba(138,201,122,0.2), transparent 55%),' +
    'linear-gradient(180deg, #120c12 0%, #070509 100%)',
  jewelry:
    'radial-gradient(circle at 50% 50%, rgba(244,236,196,0.34), transparent 45%),' +
    'linear-gradient(140deg, #121212 0%, #060606 100%)',
  architecture:
    'repeating-linear-gradient(90deg, rgba(246,242,234,0.06) 0 2px, transparent 2px 16px),' +
    'linear-gradient(180deg, #0a0e18 0%, #141a28 100%)',
  flash:
    'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.35), transparent 40%),' +
    'linear-gradient(180deg, #0d0d0d 0%, #030303 100%)',
  nightlife:
    'radial-gradient(circle at 22% 28%, rgba(93,173,226,0.3), transparent 52%),' +
    'radial-gradient(circle at 78% 62%, rgba(226,106,168,0.28), transparent 52%),' +
    'linear-gradient(180deg, #080810 0%, #04040a 100%)',
};

type Props = {
  variant?: ArtVariant;
  className?: string;
  style?: CSSProperties;
};

export default function PlaceholderArt({ variant = 'texture', className = '', style }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`h-full w-full ${className}`}
      style={{ backgroundImage: VARIANTS[variant], backgroundSize: 'cover', ...style }}
    />
  );
}
