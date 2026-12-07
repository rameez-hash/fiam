/**
 * Upload public media to Cloudflare R2 with the SAME keys as site paths.
 * Uses Cloudflare REST API (wrangler OAuth) — much faster than per-file wrangler CLI.
 *
 * Usage:
 *   node scripts/sync-r2-media.mjs
 *   node scripts/sync-r2-media.mjs --dry-run
 *   node scripts/sync-r2-media.mjs --dir catalog
 *
 * Env: R2_BUCKET=fiam  R2_CONCURRENCY=32  CLOUDFLARE_ACCOUNT_ID=...
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const BUCKET = process.env.R2_BUCKET || "fiam";
const ACCOUNT =
  process.env.CLOUDFLARE_ACCOUNT_ID || "e99ac2962ec0d74b9db20875fba8e56a";
const dryRun = process.argv.includes("--dry-run");
const concurrency = Number(process.env.R2_CONCURRENCY || 12);
const onlyDir = (() => {
  const i = process.argv.indexOf("--dir");
  return i >= 0 ? process.argv[i + 1] : "";
})();

const FOLDERS = ["catalog", "blog", "categories", "sections", "benefits"];

/** Marketing assets at public/ root (same keys on R2). */
const ROOT_FILES = [
  "hero-no1.jpg",
  "hero-decorative.jpg",
  "hero-outdoor.jpg",
  "hero-commercial-v2.jpg",
  "hero-modules.jpg",
  "solar-lights-v2.jpg",
  "atmosphere-band-v2.jpg",
  "fiam-logo.png",
  "fiam-logo-light.png",
  "logo.png",
];

function readWranglerToken() {
  if (process.env.CLOUDFLARE_API_TOKEN) return process.env.CLOUDFLARE_API_TOKEN;
  const candidates = [
    path.join(process.env.APPDATA || "", "xdg.config", ".wrangler", "config", "default.toml"),
    path.join(os.homedir(), ".config", ".wrangler", "config", "default.toml"),
    path.join(os.homedir(), ".wrangler", "config", "default.toml"),
  ];
  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    const m = text.match(/oauth_token\s*=\s*"([^"]+)"/);
    if (m) return m[1];
  }
  throw new Error("No Cloudflare token. Run `npx wrangler login` or set CLOUDFLARE_API_TOKEN.");
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(jpe?g|png|webp|gif|svg|avif)$/i.test(name)) out.push(full);
  }
  return out;
}

function contentType(file) {
  const ext = path.extname(file).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".avif") return "image/avif";
  return "image/jpeg";
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function putObject(token, file, key, attempt = 1) {
  const url = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/r2/buckets/${BUCKET}/objects/${key
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
  const body = fs.readFileSync(file);
  let res;
  try {
    res = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": contentType(file),
      },
      body,
    });
  } catch (e) {
    if (attempt < 6) {
      await sleep(400 * attempt * attempt);
      return putObject(token, file, key, attempt + 1);
    }
    return { ok: false, key, err: String(e) };
  }
  if (res.status === 429 || res.status >= 500) {
    if (attempt < 8) {
      const wait = Math.min(15000, 500 * 2 ** attempt);
      await sleep(wait);
      return putObject(token, file, key, attempt + 1);
    }
  }
  if (!res.ok) {
    const text = await res.text();
    return { ok: false, key, err: `${res.status} ${text}` };
  }
  return { ok: true, key, err: "" };
}

async function runPool(items, limit, worker) {
  let i = 0;
  let ok = 0;
  let fail = 0;
  let skipped = 0;
  const runners = Array.from({ length: limit }, async () => {
    while (i < items.length) {
      const idx = i++;
      const item = items[idx];
      const res = await worker(item, idx);
      if (res.skipped) skipped++;
      else if (res.ok) ok++;
      else {
        fail++;
        console.error(`FAIL ${res.key}\n${res.err}`);
      }
      const done = ok + fail + skipped;
      if (done % 50 === 0 || done === items.length) {
        console.log(
          `progress ${done}/${items.length} (ok=${ok} skip=${skipped} fail=${fail})`,
        );
      }
    }
  });
  await Promise.all(runners);
  return { ok, fail, skipped };
}

let files = [];
if (onlyDir === "site") {
  for (const name of ROOT_FILES) {
    const full = path.join(PUBLIC, name);
    if (fs.existsSync(full)) files.push(full);
  }
} else {
  const folders = onlyDir ? [onlyDir] : FOLDERS;
  for (const folder of folders) {
    files = files.concat(walk(path.join(PUBLIC, folder)));
  }
  if (!onlyDir) {
    for (const name of ROOT_FILES) {
      const full = path.join(PUBLIC, name);
      if (fs.existsSync(full)) files.push(full);
    }
  }
}

console.log(`Bucket: ${BUCKET}`);
console.log(`Account: ${ACCOUNT}`);
console.log(`Files:  ${files.length}${dryRun ? " (dry-run)" : ""}`);
console.log(`Concurrency: ${concurrency}`);

if (dryRun) {
  for (const file of files.slice(0, 20)) {
    console.log(`PUT ${path.relative(PUBLIC, file).split(path.sep).join("/")}`);
  }
  if (files.length > 20) console.log(`... +${files.length - 20} more`);
  process.exit(0);
}

const token = readWranglerToken();
const { ok, fail } = await runPool(files, concurrency, async (file) => {
  const key = path.relative(PUBLIC, file).split(path.sep).join("/");
  return putObject(token, file, key);
});

console.log(`Done. ok=${ok} fail=${fail}`);
if (fail) process.exit(1);
