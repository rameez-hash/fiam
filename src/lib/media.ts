/**
 * R2 / CDN base. Keep identical paths after the host:
 *   /catalog/...jpg  →  https://media.fiam.com.pk/catalog/...jpg
 * Override with NEXT_PUBLIC_MEDIA_URL; empty string disables remote media.
 */
const DEFAULT_MEDIA_BASE = "https://media.fiam.com.pk";
/** On Vercel, same-origin /media/* rewrites to R2 (avoids broken media subdomain DNS). */
const PROXY_MEDIA_BASE = "/media";

function mediaBase(): string {
  const env = process.env.NEXT_PUBLIC_MEDIA_URL?.trim();
  // "direct" only — full media.fiam.com.pk URL in env is ignored (many ISPs break that subdomain).
  if (env === "direct") return DEFAULT_MEDIA_BASE;
  if (env === "local" || env === "") return "";
  if (env && env !== DEFAULT_MEDIA_BASE) return env.replace(/\/$/, "");
  // Default: same-origin /media/* → R2 (same paths; no separate DNS lookup).
  return PROXY_MEDIA_BASE;
}

export function mediaUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const base = mediaBase();
  const p = path.startsWith("/") ? path : `/${path}`;
  return base ? `${base}${p}` : p;
}

export function isRemoteMedia(path: string): boolean {
  return /^https?:\/\//i.test(path);
}
