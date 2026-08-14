import { prefersReducedMotion } from './motion';

const COLOURS = ['#E8DBA0', '#F4ECC4', '#5DADE2', '#E26AA8', '#8AC97A', '#E8815C'];

/**
 * A short confetti burst. Plain absolutely-positioned elements animated by a
 * CSS keyframe (transform + opacity only) and removed when it ends — nothing
 * here leaves a filter or a lingering composited layer behind.
 */
export function burstConfetti(count = 60): void {
  if (typeof document === 'undefined') return;
  // Under reduced motion the keyframe is disabled, so the pieces would simply
  // hang on screen. Skip the burst entirely.
  if (prefersReducedMotion()) return;

  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText =
    'position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;';

  let longest = 0;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    const duration = 2200 + Math.random() * 1600;
    longest = Math.max(longest, duration);
    piece.className = 'confetti-piece';
    piece.style.cssText = [
      'position:absolute',
      `left:${Math.random() * 100}%`,
      'top:0',
      `width:${5 + Math.random() * 5}px`,
      `height:${8 + Math.random() * 8}px`,
      `background:${COLOURS[i % COLOURS.length]}`,
      `--drift:${(Math.random() - 0.5) * 260}px`,
      `--dur:${duration}ms`,
      `animation-delay:${Math.random() * 400}ms`,
      Math.random() > 0.5 ? 'border-radius:50%' : '',
    ].join(';');
    layer.appendChild(piece);
  }

  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), longest + 800);
}
