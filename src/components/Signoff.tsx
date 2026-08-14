type Props = {
  size?: 'sm' | 'md' | 'lg';
  align?: 'left' | 'center' | 'right';
  className?: string;
};

const XOXO = { sm: 'text-2xl', md: 'text-3xl sm:text-4xl', lg: 'text-4xl sm:text-5xl' };
const GOSSIP = { sm: 'text-xs', md: 'text-sm sm:text-base', lg: 'text-base sm:text-lg' };
const ALIGN = { left: 'items-start text-left', center: 'items-center text-center', right: 'items-end text-right' };

/** The two-line sign-off lockup. */
export default function Signoff({ size = 'md', align = 'center', className = '' }: Props) {
  return (
    <div className={`flex flex-col ${ALIGN[align]} ${className}`}>
      <span className={`font-xoxo leading-none text-gold ${XOXO[size]}`}>xoxo,</span>
      <span
        className={`mt-1 font-gossip uppercase tracking-widest2 text-gold-light ${GOSSIP[size]}`}
      >
        gossip girl <span aria-hidden="true">💋</span>
      </span>
    </div>
  );
}
