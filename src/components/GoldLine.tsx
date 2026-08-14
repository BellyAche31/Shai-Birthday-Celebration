type Props = { className?: string };

/** A hairline gradient rule. */
export default function GoldLine({ className = 'mx-auto w-24' }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`block h-px bg-gradient-to-r from-transparent via-gold to-transparent ${className}`}
    />
  );
}
