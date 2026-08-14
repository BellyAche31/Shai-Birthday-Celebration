/**
 * Resolve a public-folder asset path against the deployed base URL.
 *
 * The site ships to a GitHub Pages subpath (e.g. /shai-birthday-celebration/).
 * A root-absolute reference like "/images/photo-cover.jpg" resolves against the
 * domain root, not the subpath, and 404s. Vite exposes the real prefix as
 * import.meta.env.BASE_URL — with base:'./' that is './' in the built site and
 * '/' in dev — so every image and audio reference must go through here.
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || './';
  const clean = path.replace(/^\/+/, '');
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}

export default assetUrl;
