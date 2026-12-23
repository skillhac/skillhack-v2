// Runs after `next build`. Keeps the static export honest:
//  - drops the generated /_not-found/ folder so that URL is a real 404, not a 200 page
//  - regenerates sitemap.xml from the pages that actually shipped
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
if (!fs.existsSync(out)) process.exit(0);

const nf = path.join(out, "_not-found");
if (fs.existsSync(nf)) {
  fs.rmSync(nf, { recursive: true, force: true });
  console.log("postbuild: removed out/_not-found");
}

const SITE = "https://skillhac.com";
const skipDirs = new Set(["_next", "images", "data", "fonts", "videos", "404"]);
const urls = [];
function walk(dir, rel = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (rel === "" && skipDirs.has(entry.name)) continue;
      if (entry.name.startsWith("_")) continue;
      walk(path.join(dir, entry.name), `${rel}${entry.name}/`);
    } else if (entry.name === "index.html") {
      urls.push(`${SITE}/${rel}`);
    }
  }
}
walk(out);
// /skydive/czechia/ is a redirect stub, not a page to be indexed
const EXCLUDE = ["https://skillhac.com/skydive/czechia/", "https://skillhac.com/skydive/uae/"];
for (const u of EXCLUDE) {
  const i = urls.indexOf(u);
  if (i >= 0) urls.splice(i, 1);
}
const priority = (u) => (u === `${SITE}/` ? "1.0" : u.split("/").length <= 5 ? "0.8" : "0.6");
const body =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls
    .sort()
    .map((u) => `  <url><loc>${u}</loc><priority>${priority(u)}</priority></url>`)
    .join("\n") +
  "\n</urlset>\n";
fs.writeFileSync(path.join(out, "sitemap.xml"), body);
console.log(`postbuild: wrote out/sitemap.xml with ${urls.length} urls`);

// The 404 artifacts must carry noindex and NO canonical, or Google files every missing
// URL as "Page with redirect" instead of "Not found".
for (const rel of ["404.html", "404/index.html"]) {
  const f = path.join(out, rel);
  if (!fs.existsSync(f)) continue;
  let html = fs.readFileSync(f, "utf8");
  const before = (html.match(/<link rel="canonical"[^>]*>/g) || []).length;
  html = html.replace(/<link rel="canonical"[^>]*>/g, "");
  if (!/<meta name="robots" content="noindex"/.test(html)) {
    html = html.replace("</head>", '<meta name="robots" content="noindex"/></head>');
  }
  fs.writeFileSync(f, html);
  console.log(`postbuild: ${rel} canonical links removed: ${before}, noindex kept`);
}

// Release guard: an operator that must never ship. Scans every built file, so it catches the
// hub map data, country pages, sitemap and any JSON payload, not just visible text.
const rules = JSON.parse(fs.readFileSync(path.resolve("scripts/excluded-operators.json"), "utf8"));
const blocked = rules.flatMap((r) => [...(r.terms || []), ...(r.domains || [])]);
const hits = [];
function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { scan(p); continue; }
    if (!/\.(html|txt|json|js|xml|css)$/i.test(entry.name)) continue;
    const body = fs.readFileSync(p, "utf8").toLowerCase();
    for (const term of blocked) if (body.includes(term)) hits.push(`${path.relative(out, p)} -> ${term}`);
  }
}
scan(out);
if (hits.length) {
  console.error("postbuild: BLOCKED OPERATOR IN THE BUILD:\n" + hits.join("\n"));
  process.exit(1);
}
console.log(`postbuild: release guard clean (${blocked.length} blocked terms)`);
