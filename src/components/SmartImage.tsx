import { useState, type CSSProperties } from 'react';
import type { ArtVariant } from '../config';
import { assetUrl } from '../assetUrl';
import PlaceholderArt from './PlaceholderArt';

type Props = {
  /** A public-folder path such as '/images/photo-cover.jpg'. */
  src: string;
  alt: string;
  variant?: ArtVariant;
  className?: string;
  /** Per-photo objectPosition — faces do not all sit in the same place. */
  style?: CSSProperties;
};

export default function SmartImage({ src, alt, variant = 'texture', className = '', style }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <PlaceholderArt variant={variant} className={className} style={style} />;
  }

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      draggable={false}
      onContextMenu={(e) => e.preventDefault()}
      onError={() => setFailed(true)}
    />
  );
}
