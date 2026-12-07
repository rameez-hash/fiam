/**
 * Upload public media to Cloudflare R2 with the SAME keys as site paths.
 *
 * Prerequisites:
 *   1. npm i -D wrangler
 *   2. npx wrangler login
 *   3. Create bucket (once): npx wrangler r2 bucket create fiam-media
 *   4. Attach custom domain media.fiam.com.pk in Cloudflare R2 dashboard
 *
 * Usage:
 *   node scripts/sync-r2-media.mjs
 *   node scripts/sync-r2-media.mjs --dry-run
 *   node scripts/sync-r2-media.mjs --dir catalog
 *
 * Env:
 *   R2_BUCKET=fiam
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const BUCKET = process.env.R2_BUCKET || "fiam";
const dryRun = process.argv.includes("--dry-run");
const onlyDir = (() => {
  const i = process.argv.indexOf("--dir");
  return i >= 0 ? process.argv[i + 1] : "";
})();

const FOLDERS = ["catalog", "blog", "categories", "sections", "benefits"];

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

const folders = onlyDir ? [onlyDir] : FOLDERS;
let files = [];
for (const folder of folders) {
  files = files.concat(walk(path.join(PUBLIC, folder)));
}

console.log(`Bucket: ${BUCKET}`);
console.log(`Files:  ${files.length}${dryRun ? " (dry-run)" : ""}`);

let ok = 0;
let fail = 0;

for (const file of files) {
  const key = path.relative(PUBLIC, file).split(path.sep).join("/");
  if (dryRun) {
    console.log(`PUT ${key}`);
    ok++;
    continue;
  }
  const args = [
    "wrangler",
    "r2",
    "object",
    "put",
    `${BUCKET}/${key}`,
    `--file=${file}`,
    `--content-type=${contentType(file)}`,
    "--remote",
  ];
  const res = spawnSync("npx", args, { stdio: "pipe", encoding: "utf8", shell: true });
  if (res.status === 0) {
    ok++;
    if (ok % 50 === 0) console.log(`uploaded ${ok}/${files.length}`);
  } else {
    fail++;
    console.error(`FAIL ${key}`, res.stderr || res.stdout);
  }
}

console.log(`Done. ok=${ok} fail=${fail}`);
if (fail) process.exit(1);
