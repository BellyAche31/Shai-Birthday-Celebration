type Props = { children: string; className?: string };

/** Small letterspaced gold caps with a short rule either side. */
export default function SectionLabel({ children, className = '' }: Props) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span aria-hidden="true" className="h-px w-8 bg-gold/50 sm:w-12" />
      <span className="font-sans text-[10px] uppercase tracking-widest2 text-gold sm:text-xs">
        {children}
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-gold/50 sm:w-12" />
    </div>
  );
}
