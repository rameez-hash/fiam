/**
 * Optional R2 / CDN base. Keep identical paths after the host:
 *   /catalog/...jpg  →  https://media.fiam.com.pk/catalog/...jpg
 * Leave NEXT_PUBLIC_MEDIA_URL empty to serve from Vercel /public as before.
 */
export function mediaUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const base = (process.env.NEXT_PUBLIC_MEDIA_URL || "").replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return base ? `${base}${p}` : p;
}

export function isRemoteMedia(path: string): boolean {
  return /^https?:\/\//i.test(path);
}
