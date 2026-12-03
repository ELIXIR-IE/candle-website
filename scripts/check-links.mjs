// Runs after `astro build` (npm "postbuild"). Fails the build if any page in
// dist/ links to an internal page, anchor or file that does not exist.
// External links are not fetched here; see the verify-site skill for that.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const base = (process.env.BASE_PATH || "/").replace(/\/+$/, "") + "/";

const pages = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) pages.push(p);
  }
})(dist);

const ids = new Map(pages.map((p) => [p, new Set([...readFileSync(p, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

function target(pathname) {
  const rel = decodeURIComponent(pathname.slice(base.length));
  const p = join(dist, rel);
  if (existsSync(p) && statSync(p).isFile()) return p;
  if (existsSync(join(p, "index.html"))) return join(p, "index.html");
  return null;
}

const problems = [];
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const from = "/" + relative(dist, page);
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) continue;
    if (raw.startsWith("#")) {
      if (raw.length > 1 && !ids.get(page).has(raw.slice(1))) problems.push(`${from}: missing anchor ${raw}`);
      continue;
    }
    if (!raw.startsWith("/")) { problems.push(`${from}: relative ${attr} "${raw}" (use url() from src/lib/url.ts)`); continue; }
    const [path, hash] = raw.split("#");
    if (!path.startsWith(base)) { problems.push(`${from}: ${raw} is outside the base path ${base}`); continue; }
    const t = target(path);
    if (!t) { problems.push(`${from}: broken link ${raw}`); continue; }
    if (hash && t.endsWith(".html") && !ids.get(t)?.has(hash)) problems.push(`${from}: missing anchor ${raw}`);
  }
}

if (problems.length) {
  console.error(`\nLink check failed (${problems.length}):\n  ` + problems.join("\n  "));
  process.exit(1);
}
console.log(`Link check: ${pages.length} pages, all internal links OK (base ${base}).`);
