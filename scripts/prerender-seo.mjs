#!/usr/bin/env node
/**
 * Build-time SEO pre-renderer for ToolChain (toolchain.run).
 * Runs after `vite build` and injects route-specific <title>, <meta description>,
 * <link rel="canonical">, Open Graph / Twitter tags, JSON-LD structured data, and
 * crawlable semantic HTML into static route snapshots without modifying the CSP-hashed
 * inline theme <script>. Also emits dist/sitemap.xml and dist/robots.txt.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const DIST = "apps/catalog-web/dist";
const SITE = "https://toolchain.run";
const TEMPLATE_PATH = join(DIST, "index.html");

if (!existsSync(TEMPLATE_PATH)) {
  process.stderr.write(`Missing ${TEMPLATE_PATH}. Run vite build first.\n`);
  process.exit(1);
}

const template = readFileSync(TEMPLATE_PATH, "utf8");
const records = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const categoriesIndex = JSON.parse(readFileSync("generated/indexes/categories.json", "utf8"));
const collections = JSON.parse(readFileSync("generated/indexes/collections.json", "utf8"));
const playbooks = existsSync("generated/indexes/playbooks.json")
  ? JSON.parse(readFileSync("generated/indexes/playbooks.json", "utf8"))
  : [];

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function renderPage({ title, description, canonicalPath, jsonLd, bodyHtml }) {
  const canonicalUrl = `${SITE}${canonicalPath}`;
  const escTitle = escapeHtml(title);
  const escDesc = escapeHtml(description);
  const escCanonical = escapeHtml(canonicalUrl);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escDesc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escTitle}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escDesc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escCanonical}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escTitle}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escDesc}" />`,
  );

  const extraHead = [
    `<link rel="canonical" href="${escCanonical}" />`,
    jsonLd ? `<script type="application/ld+json">${safeJsonLd(jsonLd)}</script>` : "",
  ]
    .filter(Boolean)
    .join("\n    ");

  html = html.replace("</head>", `    ${extraHead}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><main style="max-width:960px;margin:0 auto;padding:2rem;font-family:system-ui,sans-serif">${bodyHtml}</main></div>`,
  );
  return html;
}

function writeRoute(relFile, html) {
  const full = join(DIST, relFile);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html, "utf8");
  // Also emit sibling .html (e.g. browse.html alongside browse/index.html) for Vercel cleanUrls without 308 redirects
  if (relFile !== "index.html" && relFile.endsWith("/index.html")) {
    const cleanFile = join(DIST, `${relFile.slice(0, -"/index.html".length)}.html`);
    mkdirSync(dirname(cleanFile), { recursive: true });
    writeFileSync(cleanFile, html, "utf8");
  }
}

const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = [];

// 1. Home (/)
const SHOWCASE_IDS = [
  "tech:nextjs",
  "tech:postgresql",
  "tech:drizzle-orm",
  "tech:prisma",
  "tech:react",
  "tech:base-ui",
  "tech:motion",
  "tech:tailwindcss",
  "tech:rust",
  "mcp:github-mcp-server",
];
const showcaseRecords = SHOWCASE_IDS.map((id) => records.find((r) => r.id === id)).filter(Boolean);

writeRoute(
  "index.html",
  renderPage({
    title: "ToolChain: Engineering Firewall & Stack Architect for AI Agents",
    description: `The engineering firewall and stack architect for AI coding agents. Block copyleft and EOL dependencies, vet MCP servers, traverse ${categoriesIndex.total_verified_edges ?? 0} compatibility edges, and catch ${playbooks.length} production failure playbooks across ${records.length} verified records.`,
    canonicalPath: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          name: "ToolChain",
          url: SITE,
          description:
            "Deterministic dependency firewall, compatibility graph, upgrade delta engine, and production playbook server for AI coding agents over MCP and CLI.",
        },
        {
          "@type": "SoftwareApplication",
          name: "ToolChain MCP Server & CLI",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Linux, macOS, Windows",
          license: "https://opensource.org/licenses/MIT",
          url: SITE,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          description: `Read-only Streamable HTTP and offline stdio MCP server exposing 24 firewall, vetting, compatibility, upgrade delta, and playbook tools across ${records.length} verified records.`,
        },
      ],
    },
    bodyHtml: `<h1>The engineering firewall and stack architect for coding agents</h1><p>ToolChain blocks copyleft and EOL dependencies, vets MCP servers, traverses ${categoriesIndex.total_verified_edges ?? 0} compatibility edges, and surfaces ${playbooks.length} production failure playbooks across ${records.length} verified records via Streamable HTTP MCP (https://toolchain.run/api/mcp), offline stdio MCP, and CLI.</p><h2>10 live firewall and trade-off examples</h2><ul>${showcaseRecords.map((r) => `<li><strong>${escapeHtml(r.name)}</strong> (${escapeHtml(r.id)}, v${escapeHtml(r.versions?.latest_stable ?? "unknown")}, ${escapeHtml(r.license?.spdx ?? "unknown")}): ${escapeHtml(r.summary)}</li>`).join("")}</ul>`,
  }),
);
sitemapUrls.push({ loc: `${SITE}/`, lastmod: today, priority: "1.0" });

// 2. /browse
writeRoute(
  "browse/index.html",
  renderPage({
    title: `Browse ${records.length} Verified Engineering Resources - ToolChain`,
    description: `Search and filter ${records.length} verified frameworks, databases, AI models, security scanners, and developer tools by category, license, pricing, and version.`,
    canonicalPath: "/browse",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "ToolChain Catalog Browse",
      url: `${SITE}/browse`,
      numberOfItems: records.length,
    },
    bodyHtml: `<h1>Browse ToolChain Catalog (${records.length} records)</h1><ul>${records.map((r) => `<li><a href="/resources/${encodeURIComponent(r.id)}">${escapeHtml(r.name)}</a> (${escapeHtml(r.id)}, v${escapeHtml(r.versions?.latest_stable ?? "unknown")}): ${escapeHtml(r.summary)}</li>`).join("")}</ul>`,
  }),
);
sitemapUrls.push({ loc: `${SITE}/browse`, lastmod: today, priority: "0.9" });

// 3. /collections
writeRoute(
  "collections/index.html",
  renderPage({
    title: `Curated Reference Stacks & Workflow Kits (${collections.length}) - ToolChain`,
    description:
      "Production-ready reference stacks with problem statements, architecture flow, setup order, and explicit trade-offs.",
    canonicalPath: "/collections",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "ToolChain Curated Reference Stacks",
      url: `${SITE}/collections`,
      numberOfItems: collections.length,
    },
    bodyHtml: `<h1>Curated Reference Stacks</h1>${collections.map((c) => `<section><h2>${escapeHtml(c.title)}</h2><p>${escapeHtml(c.summary)}</p></section>`).join("")}`,
  }),
);
sitemapUrls.push({ loc: `${SITE}/collections`, lastmod: today, priority: "0.9" });

// 4. /playbooks
writeRoute(
  "playbooks/index.html",
  renderPage({
    title: `Engineering Problem Playbooks (${playbooks.length}) - ToolChain`,
    description:
      "Canonical production engineering problem guides covering PostgreSQL multi-tenant RLS, serverless pooling, Stripe webhook idempotency, hybrid RAG, zero-downtime migrations, and session security.",
    canonicalPath: "/playbooks",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "ToolChain Engineering Problem Playbooks",
      url: `${SITE}/playbooks`,
      numberOfItems: playbooks.length,
    },
    bodyHtml: `<h1>Engineering Problem Playbooks</h1>${playbooks.map((p) => `<article><h2>${escapeHtml(p.title)}</h2><p>${escapeHtml(p.summary)}</p><ul>${p.pitfalls.map((pit) => `<li><strong>${escapeHtml(pit.title)}:</strong> ${escapeHtml(pit.detail)}</li>`).join("")}</ul></article>`).join("")}`,
  }),
);
sitemapUrls.push({ loc: `${SITE}/playbooks`, lastmod: today, priority: "0.9" });

// 5. /prepare & /docs
writeRoute(
  "prepare/index.html",
  renderPage({
    title: "Prepare Project Blueprint - ToolChain",
    description:
      "Deterministic zero-LLM project preparation engine evaluating candidate stacks, trade-offs, versions, Agent Skills, and MCP servers.",
    canonicalPath: "/prepare",
    jsonLd: null,
    bodyHtml:
      "<h1>Prepare Project Blueprint</h1><p>Generate deterministic engineering stack blueprints across verified catalog layers, skills, and MCP servers.</p>",
  }),
);
sitemapUrls.push({ loc: `${SITE}/prepare`, lastmod: today, priority: "0.8" });

writeRoute(
  "docs/index.html",
  renderPage({
    title: "Docs, CLI & MCP API - ToolChain",
    description:
      "Connect Claude Code, Cursor, VS Code, or local scripts to ToolChain via Streamable HTTP MCP (https://toolchain.run/api/mcp), stdio MCP, CLI, or SQLite.",
    canonicalPath: "/docs",
    jsonLd: null,
    bodyHtml:
      "<h1>ToolChain Docs, CLI & MCP API</h1><p>Remote read-only MCP endpoint: https://toolchain.run/api/mcp with 24 tools including get_playbook, prepare_project_blueprint, resolve_entity, audit_project_manifest, and check_dependencies.</p>",
  }),
);
sitemapUrls.push({ loc: `${SITE}/docs`, lastmod: today, priority: "0.8" });

// 5b. /compare & /choices (SPA routes without snapshots returned 404 in
// production: the catch-all rewrite does not fire for non-prerendered paths)
writeRoute(
  "compare/index.html",
  renderPage({
    title: "Compare Resources - ToolChain",
    description:
      "Side-by-side comparison of up to five verified engineering resources across versions, licenses, pricing, compatibility, and lock-in.",
    canonicalPath: "/compare",
    jsonLd: null,
    bodyHtml:
      "<h1>Compare Resources</h1><p>Compare up to five verified catalog records side by side; no winner is declared.</p>",
  }),
);
sitemapUrls.push({ loc: `${SITE}/compare`, lastmod: today, priority: "0.8" });

writeRoute(
  "choices/index.html",
  renderPage({
    title: "Local Project Choices - ToolChain",
    description:
      "Local, browser-stored project choices recording why a catalog record was picked for a project.",
    canonicalPath: "/choices",
    jsonLd: null,
    bodyHtml:
      "<h1>Local Project Choices</h1><p>Project choices are stored locally in your browser and never leave your device.</p>",
  }),
);
sitemapUrls.push({ loc: `${SITE}/choices`, lastmod: today, priority: "0.8" });

// 6. All /resources/:id static SEO snapshots
let prerenderedResources = 0;
for (const r of records) {
  const version = r.versions?.latest_stable ?? "unknown";
  const license = r.license?.spdx ?? "unknown";
  const verified = r.verification?.last_verified_at ?? r.lifecycle?.checked_at ?? today;
  const useWhen = (r.fit?.use_when ?? [])
    .map((u) => `<li>${escapeHtml(u.statement)}</li>`)
    .join("");
  const avoidWhen = (r.fit?.avoid_when ?? [])
    .map((a) => `<li>${escapeHtml(a.statement)}</li>`)
    .join("");
  const canonicalPath = `/resources/${encodeURIComponent(r.id)}`;

  const html = renderPage({
    title: `${r.name} (v${version}) - ToolChain`,
    description: `${r.summary} License: ${license}. Verified ${verified} with primary-source evidence and explicit trade-offs.`,
    canonicalPath,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: r.name,
      applicationCategory: r.primary_category ?? "DeveloperApplication",
      softwareVersion: version,
      description: r.summary,
      url: `${SITE}${canonicalPath}`,
      sameAs: [r.links?.official_site, r.links?.repository].filter(Boolean),
    },
    bodyHtml: [
      `<h1>${escapeHtml(r.name)}</h1>`,
      `<p>${escapeHtml(r.summary)}</p>`,
      `<p>ID: ${escapeHtml(r.id)} | Kind: ${escapeHtml(r.kind)} | Latest: v${escapeHtml(version)} | License: ${escapeHtml(license)} | Verified: ${escapeHtml(verified)}</p>`,
      useWhen ? `<h2>When to use</h2><ul>${useWhen}</ul>` : "",
      avoidWhen ? `<h2>When to avoid</h2><ul>${avoidWhen}</ul>` : "",
    ].join(""),
  });

  // Write under raw canonical id (matched by Vercel after URL-decoding %3A -> :)
  writeRoute(join("resources", r.id, "index.html"), html);
  sitemapUrls.push({ loc: `${SITE}${canonicalPath}`, lastmod: verified, priority: "0.7" });
  prerenderedResources++;
}

// 7. sitemap.xml & robots.txt
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (u) =>
      `  <url><loc>${escapeHtml(u.loc)}</loc><lastmod>${escapeHtml(u.lastmod)}</lastmod><priority>${u.priority}</priority></url>`,
  ),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(DIST, "sitemap.xml"), sitemapXml, "utf8");

// Prefer the curated public/robots.txt (bandwidth guardrails for crawlers);
// fall back to the permissive stub when it is absent. This script runs after
// the Vite build, so writing the stub unconditionally clobbered the public file.
const publicRobots = join("apps/catalog-web/public/robots.txt");
const robotsTxt = existsSync(publicRobots)
  ? readFileSync(publicRobots, "utf8")
  : `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;
writeFileSync(join(DIST, "robots.txt"), robotsTxt, "utf8");

process.stdout.write(
  `Pre-rendered SEO HTML for 6 core routes + ${prerenderedResources} resource pages, plus sitemap.xml (${sitemapUrls.length} URLs) and robots.txt\n`,
);
