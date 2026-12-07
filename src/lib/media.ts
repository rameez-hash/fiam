/**
 * R2 / CDN base. Keep identical paths after the host:
 *   /catalog/...jpg  →  https://media.fiam.com.pk/catalog/...jpg
 * Override with NEXT_PUBLIC_MEDIA_URL; empty string disables remote media.
 */
const DEFAULT_MEDIA_BASE = "https://media.fiam.com.pk";

export function mediaUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const raw =
    process.env.NEXT_PUBLIC_MEDIA_URL === undefined
      ? DEFAULT_MEDIA_BASE
      : process.env.NEXT_PUBLIC_MEDIA_URL;
  const base = raw.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return base ? `${base}${p}` : p;
}

export function isRemoteMedia(path: string): boolean {
  return /^https?:\/\//i.test(path);
}
