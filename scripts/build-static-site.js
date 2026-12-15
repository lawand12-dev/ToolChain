#!/usr/bin/env node
/**
 * build-static-site.js
 * Public static site from generated/catalog.json. Semantic HTML, WCAG-aware,
 * no hover-only evidence, keyboard accessible, semantic color tokens (DESIGN.md).
 * Output: site-data/site/
 */
const fs = require("node:fs");
const path = require("node:path");

const CATALOG = "generated/catalog.json";
const OUT_DIR = path.join("site-data", "site");

if (!fs.existsSync(CATALOG)) {
  console.error(`No catalog at ${CATALOG}. Run node scripts/build-catalog.js first.`);
  process.exit(1);
}

const records = JSON.parse(fs.readFileSync(CATALOG, "utf8"));

const CSS = `
:root{
  --color-bg:#08090A;--color-surface:#0F1011;--color-surface-subtle:#16181A;
  --color-text:#F7F8F8;--color-text-muted:#9BA1A6;--color-border:#232629;
  --color-border-control:#636970;--color-action:#EDEDED;--color-success:#4CC38A;
  --color-warning:#F0B429;--color-danger:#F87171;--color-info:#7DD3FC;
}
@media (prefers-color-scheme:light){
  :root{--color-bg:#FAFAFA;--color-surface:#FFFFFF;--color-surface-subtle:#F2F2F3;
  --color-text:#171717;--color-text-muted:#52525B;--color-border:#E4E4E7;
  --color-border-control:#71717A;--color-action:#171717;--color-success:#166534;
  --color-warning:#854D0E;--color-danger:#B91C1C;--color-info:#1D4ED8;}
}
*{box-sizing:border-box}
body{margin:0;background:var(--color-bg);color:var(--color-text);
  font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.5;font-size:16px}
a{color:var(--color-action)}
a:focus,input:focus,[tabindex]:focus{outline:2px solid var(--color-action);outline-offset:2px}
header,main{max-width:1440px;margin:0 auto;padding:1rem}
header{border-bottom:1px solid var(--color-border)}
h1,h2,h3{line-height:1.2}
.card{background:var(--color-surface);border:1px solid var(--color-border);border-radius:12px;padding:1rem;margin:0 0 1rem}
.badge{display:inline-block;padding:.125rem .5rem;border-radius:999px;background:var(--color-surface-subtle);
  border:1px solid var(--color-border);font-size:.8rem;color:var(--color-text-muted)}
.unknown{color:var(--color-warning);font-weight:600}
table{border-collapse:collapse;width:100%;background:var(--color-surface)}
th,td{border:1px solid var(--color-border);padding:.5rem;text-align:left;vertical-align:top}
th{background:var(--color-surface-subtle)}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
code,pre{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.9em}
pre{background:var(--color-surface-subtle);padding:.75rem;overflow:auto;border-radius:8px}
nav a{margin-right:1rem}
`.trim();

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeHref(u) {
  try {
    const parsed = new URL(String(u ?? ""));
    if (parsed.protocol === "http:" || parsed.protocol === "https:") return esc(u);
  } catch {
    // fall through
  }
  return "#";
}

function fileSlugForId(id) {
  return String(id).replace(/[^a-zA-Z0-9._-]+/g, "--");
}

function renderRecord(r) {
  const ev = (r.evidence || [])
    .map(
      (e) =>
        `<tr><td>${esc(e.claim)}</td><td><a href="${safeHref(e.source_url)}" rel="noreferrer noopener">${esc(e.source_url)}</a></td><td>${esc(e.verification)}</td><td>${esc(e.observed_at)}</td></tr>`,
    )
    .join("\n");
  const cats = (r.categories || []).map((c) => `<span class="badge">${esc(c)}</span>`).join(" ");
  const unknowns = (r.unknowns || r.profile?.unknowns || [])
    .map((u) => `<li class="unknown">${esc(u)}</li>`)
    .join("\n");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" type="image/png" href="favicon-32x32.png">
<title>${esc(r.name)} - ToolChain catalog</title>
<style>${CSS}</style></head><body>
<a class="sr-only" href="#main">Skip to content</a>
<header><nav aria-label="Primary"><a href="index.html">Browse</a><a href="index.html#compare">Compare</a></nav></header>
<main id="main"><article class="card">
<h1>${esc(r.name)}</h1>
<p class="badge">${esc(r.kind)}</p> ${r.primary_category ? `<span class="badge">${esc(r.primary_category)}</span>` : ""}
<p>${esc(r.summary)}</p>
<p>${cats}</p>
<section aria-labelledby="what"><h2 id="what">What it is &amp; evidence</h2></section>
<section aria-labelledby="ev"><h2 id="ev">Evidence <span class="sr-only">(not hover-only)</span></h2>
<table><thead><tr><th scope="col">Claim</th><th scope="col">Source</th><th scope="col">Verification</th><th scope="col">Checked</th></tr></thead><tbody>${ev || '<tr><td colspan="4">No evidence</td></tr>'}</tbody></table></section>
<section aria-labelledby="unk"><h2 id="unk">Unknowns</h2>${unknowns ? `<ul>${unknowns}</ul>` : '<p class="unknown">Unknowns are not hidden; none listed.</p>'}</section>
<p>Lifecycle: <strong>${esc(r.lifecycle?.status)}</strong> (checked ${esc(r.lifecycle?.checked_at)})</p>
${r._body ? `<section aria-labelledby="body"><h2 id="body">Details</h2><pre>${esc(r._body.slice(0, 4000))}</pre></section>` : ""}
</article></main></body></html>`;
}

// index
const rows = records
  .map(
    (r) =>
      `<tr><td><a href="${esc(fileSlugForId(r.id))}.html">${esc(r.name)}</a></td><td>${esc(r.kind)}</td><td>${esc(r.summary)}</td><td>${esc(r.lifecycle?.status)}</td></tr>`,
  )
  .join("\n");

const index = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" type="image/png" href="favicon-32x32.png">
<title>ToolChain catalog</title><style>${CSS}</style></head><body>
<a class="sr-only" href="#main">Skip to content</a>
<header><h1>ToolChain catalog</h1>
<nav aria-label="Primary"><a href="index.html">Browse</a><a href="index.html#compare">Compare</a></nav>
<p class="badge">${records.length} resources</p></header>
<main id="main">
<label class="sr-only" for="q">Search</label>
<input id="q" type="search" placeholder="Search tools..." oninput="filter(this.value)" aria-label="Search tools">
<table id="results"><thead><tr><th scope="col">Name</th><th scope="col">Kind</th><th scope="col">Summary</th><th scope="col">Lifecycle</th></tr></thead><tbody>${rows}</tbody></table>
</main>
<script>
function filter(v){v=v.toLowerCase();document.querySelectorAll('#results tbody tr').forEach(function(tr){tr.style.display=tr.textContent.toLowerCase().includes(v)?'':'none';});}
</script></body></html>`;

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });
if (fs.existsSync("assets/brand/favicon-32x32.png")) {
  fs.copyFileSync("assets/brand/favicon-32x32.png", path.join(OUT_DIR, "favicon-32x32.png"));
}
if (fs.existsSync("assets/brand/logo-horizontal-dark.png")) {
  fs.copyFileSync(
    "assets/brand/logo-horizontal-dark.png",
    path.join(OUT_DIR, "logo-horizontal-dark.png"),
  );
}
fs.writeFileSync(path.join(OUT_DIR, "index.html"), index);
for (const r of records) {
  fs.writeFileSync(path.join(OUT_DIR, `${fileSlugForId(r.id)}.html`), renderRecord(r));
}
// reuse a copy of data
fs.writeFileSync(path.join(OUT_DIR, "catalog.json"), JSON.stringify(records, null, 2));

console.log(`Wrote ${OUT_DIR}/index.html + ${records.length} record pages + catalog.json`);
