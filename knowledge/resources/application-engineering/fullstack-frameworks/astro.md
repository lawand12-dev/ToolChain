---
schema_version: "2.0.0"
id: "tech:astro"
record_revision: 1
kind: "framework"
name: "Astro"
aliases:
  - "Astro Build"
summary: "Content-focused web framework using Islands Architecture to ship zero client JavaScript by default while supporting static generation, on-demand SSR, and multi-UI framework hydration."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags:
  - "open-source"
  - "static-site"
  - "ssr"
  - "fullstack"
  - "vite"
  - "typescript"
  - "edge-compatible"
maintainer:
  name: "The Astro Technology Company"
  type: "company"
  url: "https://astro.build"
external_ids:
  context7_id: "/withastro/astro"
  npm_package: "astro"
  purl: "pkg:npm/astro"
  github_repo: "withastro/astro"
  wikidata_qid: "Q115940100"
links:
  official_site: "https://astro.build"
  documentation: "https://docs.astro.build/"
  repository: "https://github.com/withastro/astro"
  changelog: "https://github.com/withastro/astro/releases"
  security_advisories: "https://github.com/withastro/astro/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source web framework deployable to static CDNs, Node.js, or edge adapters."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "browser"
  - "cloud"
  - "edge"
languages:
  - "TypeScript"
  - "JavaScript"
  - "Astro"
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; supports Content Layer collections, Server Islands, Actions, and official Starlight docs."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "7.4.13"
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2026-06-22"}]
  lts: null
fit:
  use_when:
    - statement: "You are building content-heavy websites, marketing sites, blogs, catalogs, or documentation portals where fast HTML delivery and minimal client JS drive Core Web Vitals."
      evidence_ids:
        - "ev-002"
    - statement: "You want type-safe Markdown/MDX Content Collections and selective interactive Islands written in React, Vue, Svelte, or Solid."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You are building a deeply stateful client-side web application (collaborative canvas, dense real-time IDE, complex multi-pane dashboard) where full SPA routing is simpler."
      evidence_ids:
        - "ev-002"
    - statement: "Your team wants React Server Components end to end across every layout and client transition (compare Next.js)."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Multi-page HTML navigation keeps JS payloads tiny, but sharing rich client-side state across isolated UI Islands requires external stores (such as Nano Stores) or View Transitions."
      evidence_ids:
        - "ev-002"
    - statement: "Mixing multiple UI frameworks inside one repo adds tooling surface area unless restricted to a single Island framework."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:astro-starlight"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=0.30"
    conditions: "Starlight is the official documentation theme and integration built on Astro."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=5.0"
    conditions: "Astro runs directly on Vite for dev server HMR, module resolution, and asset bundling."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=4.0"
    conditions: "Tailwind CSS v4 integrates in Astro via the @tailwindcss/vite plugin in astro.config.mjs."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:nextjs"
    relation: "alternative_to"
    source_version_range: ">=5.0"
    target_version_range: ">=14.0"
    conditions: "Astro prioritizes zero-JS-by-default content sites and Islands; Next.js prioritizes React-first full-stack applications and RSC."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:devalue
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:es-module-lexer
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:p-limit
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:p-queue
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:rolldown
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:shiki
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:smol-toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "node_runtime"
  trust_notes: "Astro templates escape HTML expressions by default; audit set:html usage strictly, keep built-in CSRF origin checks enabled for SSR Actions/POST routes, and validate Action inputs with Zod."
evidence:
  - id: "ev-001"
    claim: "Astro is released under the MIT License in withastro/astro on GitHub."
    source_url: "https://github.com/withastro/astro/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Astro docs describe Islands Architecture, Vite build pipeline, static/on-demand SSR, Content Layer, Actions, and UI framework integrations."
    source_url: "https://docs.astro.build/"
    source_tier: "tier1_official_primary"
    version_scope: ">=5.0"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Astro documentation covers official Starlight docs integration and Tailwind CSS setup via Vite."
    source_url: "https://docs.astro.build/en/guides/styling/"
    source_tier: "tier1_official_primary"
    version_scope: ">=5.0"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official Astro installation guide documents creating a new Astro project and running it locally."
    source_url: "https://docs.astro.build/en/install-and-setup/"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:astro: npm registry dependencies of astro@7.5.1: cookie ^2.0.2 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:devalue for tech:astro: npm registry dependencies of astro@7.5.1: devalue ^6.0.4 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:es-module-lexer for tech:astro: npm registry dependencies of astro@7.5.1: es-module-lexer ^3.0.5 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:astro: npm registry dependencies of astro@7.5.1: magic-string ^1.4.5 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:p-limit for tech:astro: npm registry dependencies of astro@7.5.1: p-limit ^7.3.3 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:p-queue for tech:astro: npm registry dependencies of astro@7.5.1: p-queue ^10.0.0 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:astro: npm registry dependencies of astro@7.5.1: picomatch ^4.0.7 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:rolldown for tech:astro: npm registry dependencies of astro@7.5.1: rolldown ~1.4.0 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:shiki for tech:astro: npm registry dependencies of astro@7.5.1: shiki ^4.6.1 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:smol-toml for tech:astro: npm registry dependencies of astro@7.5.1: smol-toml ^1.9.1 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:astro: npm registry dependencies of astro@7.5.1: zod ^4.6.7 (source: https://registry.npmjs.org/astro).'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Adapter-specific edge runtime feature parity (such as streaming Server Islands) varies slightly across Cloudflare, Vercel, Netlify, and Node adapters."
spec:
  domain: "content_and_fullstack_web"
  primary_languages:
    - "TypeScript"
    - "JavaScript"
    - "Astro"
  rendering_or_execution_model: "Islands Architecture (static HTML by default + opt-in client hydration + on-demand SSR/Server Islands)"
  install_command: "npm create astro@latest"
  routing_model: "filesystem_pages_and_endpoints"
  deployment_targets:
    - "static_cdn"
    - "node"
    - "cloudflare"
    - "vercel"
    - "netlify"
  built_in_capabilities:
    - "content_collections"
    - "islands_hydration"
    - "server_islands"
    - "typed_actions"
    - "image_optimization"
    - "view_transitions"
  starter_cli: "npm create astro@latest"
---

# Astro

## Overview
Astro is a web framework powered by Vite and designed around Islands Architecture. By default, Astro renders components to static HTML with zero client-side JavaScript, letting developers opt specific interactive UI widgets into hydration (`client:load`, `client:visible`, `client:idle`) using React, Vue, Svelte, Preact, or Solid, alongside on-demand SSR endpoints and type-safe Content Collections.

## When to use
- Documentation sites, marketing pages, developer catalogs, blogs, and e-commerce storefronts where fast Time to First Byte and minimal JS bundles improve SEO and conversion.
- Markdown and MDX repositories using Zod-validated Content Collections to enforce frontmatter schemas at build time.
- Hybrid sites combining static content pages with selective dynamic endpoints, forms (Astro Actions), or deferred Server Islands.

## When to avoid
- Highly interactive single-page workspaces (rich editors, real-time trading screens, multi-tab admin apps) where client-side routing and shared React state dominate every screen.
- Teams already committed to React Server Components across their entire UI tree.

## Installation and setup
Scaffold a new project and add integrations such as React or Tailwind CSS:

```bash
npm create astro@latest my-site
cd my-site
npx astro add react
npm install tailwindcss @tailwindcss/vite
npm run dev
```

## Configuration and usage
Configure Vite plugins (such as Tailwind CSS v4) and optional SSR adapter in `astro.config.mjs`:

```javascript
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://example.com",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

Define a typed Content Collection in `src/content.config.ts` and hydrate a React island only when scrolled into view:

```astro
---
import { getCollection } from "astro:content";
import SearchBox from "../components/SearchBox.tsx";

const posts = await getCollection("blog");
---

<main>
  <h1>Engineering Notes</h1>
  <SearchBox client:visible />
  <ul>
    {posts.map((post) => (
      <li>
        <a href={`/blog/${post.id}`}>{post.data.title}</a>
      </li>
    ))}
  </ul>
</main>
```

## Limitations and trade-offs
- **Cross-island state:** Independent hydrated islands do not share a single React Context tree; share client state across islands via lightweight external stores (for example, `nanostores`).
- **Build time at high page counts:** Pre-rendering tens of thousands of static pages slows CI builds unless switched to on-demand SSR (`export const prerender = false`) for long-tail routes.
- **`.astro` template syntax:** Server frontmatter (`---`) runs only on the server/build machine and cannot attach DOM event listeners directly without `<script>` tags or hydrated framework islands.

## Security and trust
- Astro automatically escapes interpolated values in `.astro` templates; never pass untrusted HTML into `set:html` without server-side sanitization.
- Keep `security.checkOrigin: true` enabled in SSR deployments to protect form endpoints and Astro Actions against cross-site request forgery.
- Keep `astro` and hosting adapters updated via `https://github.com/withastro/astro/security/advisories`.

## Version notes
- Latest verified stable release is `7.4.13` (observed 2026-12-01).
- Review Astro major upgrade guides when migrating legacy v4/v5 Content Collections or adapter hooks to newer Content Layer and Vite versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | withastro/astro LICENSE | 2026-12-01 |
| `ev-002` | Islands Architecture, Vite, Content Layer, Actions | docs.astro.build | 2026-12-01 |
| `ev-003` | Starlight and Tailwind CSS Vite integration | Astro styling docs | 2026-12-01 |
| `ev-004` | Project creation and local run | Astro install docs | 2026-12-11 |

**Unknowns:** Adapter-specific edge runtime feature parity (such as streaming Server Islands) varies slightly across Cloudflare, Vercel, Netlify, and Node adapters.
