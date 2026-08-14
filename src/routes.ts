/**
 * Route paths. The age is never written, so `###` is part of the URL itself.
 *
 * The `#` characters must be percent-encoded in the path. HashRouter takes
 * everything after the first `#` and runs it through parsePath, which treats
 * the NEXT `#` as the start of a nested fragment: a raw `#/shais-###-home`
 * parses to pathname `/shais-` with hash `##-home`, so both routes collapse
 * onto the same pathname and neither matches. Encoded, the path survives
 * intact and still reads as `shais-###` once decoded.
 *
 * normalizeHashPath() below rewrites a raw hand-typed or shared URL into the
 * encoded form before the router ever sees it, so both spellings work.
 */
export const COVER_PATH = '/shais-%23%23%23';
export const HOME_PATH = '/shais-%23%23%23-home';

/** Decoded spellings, registered as well so either form matches. */
export const COVER_PATH_RAW = '/shais-###';
export const HOME_PATH_RAW = '/shais-###-home';

export function normalizeHashPath(): void {
  if (typeof window === 'undefined') return;
  const raw = window.location.hash;
  // Nothing to do unless there is a second `#` inside the fragment.
  if (raw.length < 2 || raw.indexOf('#', 1) === -1) return;
  const encoded = raw.slice(1).replace(/#/g, '%23');
  window.history.replaceState(
    null,
    '',
    `${window.location.pathname}${window.location.search}#${encoded}`,
  );
}
