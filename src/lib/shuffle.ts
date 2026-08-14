/**
 * Fisher–Yates.
 *
 * Not `sort(() => Math.random() - 0.5)`: that trick is measurably biased —
 * comparison sorts assume a consistent comparator — and it visibly clusters
 * the same items near the front.
 */
export function shuffle<T>(input: readonly T[]): T[] {
  const out = [...input];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Interleave two lists, alternating, keeping any leftover tail. */
export function weave<T>(a: readonly T[], b: readonly T[]): T[] {
  const out: T[] = [];
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i += 1) {
    if (i < a.length) out.push(a[i]);
    if (i < b.length) out.push(b[i]);
  }
  return out;
}
