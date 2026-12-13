---
schema_version: "2.0.0"
id: "tech:astro-starlight"
record_revision: 1
kind: "framework"
name: "Astro Starlight"
aliases: ["@astrojs/starlight", "starlight"]
summary: "Documentation site framework built on Astro shipping zero client JavaScript by default with built-in Pagefind static search."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "static-site", "typescript", "vite"]
maintainer:
  name: "The Astro Technology Company"
  type: "company"
  url: "https://astro.build"
external_ids:
  context7_id: "/withastro/starlight"
  npm_package: "@astrojs/starlight"
  purl: "pkg:npm/%40astrojs/starlight"
  github_repo: "withastro/starlight"
links:
  official_site: "https://starlight.astro.build"
  documentation: "https://starlight.astro.build/getting-started/"
  repository: "https://github.com/withastro/starlight"
  changelog: "https://github.com/withastro/starlight/releases"
  security_advisories: "https://github.com/withastro/starlight/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source documentation framework."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "Markdown", "MDX"]
software_status:
  state: "active"
  replaced_by: null
  note: "Pre-1.0 SemVer with frequent releases and wide open-source docs adoption."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.43.2"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2023-05-08"}]
  lts: null
fit:
  use_when:
    - statement: "You are publishing large Markdown/MDX engineering documentation or knowledge catalogs needing fast HTML delivery and offline Pagefind search without Algolia."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are building a highly stateful client-side web application rather than content-driven documentation."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-JS static output and Astro Islands allow embedding React/Vue interactive widgets selectively while pre-1.0 minors occasionally adjust theme slots."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vite"
    relation: "requires"
    source_version_range: null
    target_version_range: ">=6"
    conditions: "Astro compiles Starlight sites on top of Vite."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:astro"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Starlight is a documentation framework built on Astro projects and Astro routing."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Starlight sites can apply Tailwind CSS styling through the Astro integration."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:hast-util-to-html
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:i18next
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:unified
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["static_build_pipeline"]
  trust_notes: "Outputs static HTML/CSS/assets with minimal client JS attack surface."
evidence:
  - id: "ev-001"
    claim: "GitHub release @astrojs/starlight@0.43.2 published 2026-11-26 under MIT license."
    source_url: "https://github.com/withastro/starlight/releases/tag/%40astrojs/starlight%400.43.2"
    source_tier: "tier1_official_primary"
    version_scope: "0.43.2"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Starlight docs confirm Astro Islands architecture, Markdown/MDX collections, i18n, and Pagefind search."
    source_url: "https://starlight.astro.build/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for Astro Starlight lists versioned releases and changes."
    source_url: "https://github.com/withastro/starlight/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.43.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Astro Starlight describes the product, its features, and intended use."
    source_url: "https://starlight.astro.build"
    source_tier: "tier1_official_primary"
    version_scope: "0.43.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40astrojs%2Fstarlight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40astrojs%2Fstarlight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:hast-util-to-html for tech:astro-starlight: npm registry dependencies of @astrojs/starlight@0.43.3: hast-util-to-html ^9.0.5 (source: https://registry.npmjs.org/%40astrojs%2Fstarlight).'
    source_url: https://registry.npmjs.org/%40astrojs%2Fstarlight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:i18next for tech:astro-starlight: npm registry dependencies of @astrojs/starlight@0.43.3: i18next ^27.0.1 (source: https://registry.npmjs.org/%40astrojs%2Fstarlight).'
    source_url: https://registry.npmjs.org/%40astrojs%2Fstarlight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:astro-starlight: npm registry dependencies of @astrojs/starlight@0.43.3: magic-string ^1.2.3 (source: https://registry.npmjs.org/%40astrojs%2Fstarlight).'
    source_url: https://registry.npmjs.org/%40astrojs%2Fstarlight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:unified for tech:astro-starlight: npm registry dependencies of @astrojs/starlight@0.43.3: unified ^11.0.5 (source: https://registry.npmjs.org/%40astrojs%2Fstarlight).'
    source_url: https://registry.npmjs.org/%40astrojs%2Fstarlight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:astro-starlight: npm registry dependencies of @astrojs/starlight@0.43.3: yaml ^2.9.1 (source: https://registry.npmjs.org/%40astrojs%2Fstarlight).'
    source_url: https://registry.npmjs.org/%40astrojs%2Fstarlight
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact 1.0.0 stable release timeline is not pinned."
spec:
  domain: "documentation_static_site"
  primary_languages: ["TypeScript", "Markdown", "MDX"]
  rendering_or_execution_model: "Static HTML + optional Astro Islands hydration"
  install_command: "npm create astro@latest -- --template starlight"
  routing_model: "filesystem_content_collections"
  deployment_targets: ["vercel", "cloudflare_pages", "github_pages", "netlify"]
  built_in_capabilities: ["pagefind_search", "i18n", "sidebar_generation", "dark_mode"]
---

# Astro Starlight

## Overview
Astro Starlight is an MIT-licensed documentation framework built on Astro that compiles Markdown and MDX collections into lightweight static HTML with built-in Pagefind chunked search and selective interactive islands.

## When to use
- Public technical documentation, architecture handbooks, and large Markdown knowledge bases deployed to Vercel or Cloudflare Pages.

## When to avoid
- Interactive SaaS dashboards better suited to full SPA/SSR frameworks.

## Installation and setup
```bash
npm create astro@latest -- --template starlight
```

## Configuration and usage
Place `.md` or `.mdx` files under `src/content/docs/` and configure navigation in `astro.config.mjs`.

## Limitations and trade-offs
- Pre-1.0 (`0.43.x`) versions evolve quickly; review Starlight changelogs on minor upgrades.

## Security and trust
- Generates static assets with zero runtime backend required; sanitize any raw HTML embedded inside MDX.

## Version notes
- `v0.43.2` released 2026-11-26.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `0.43.2` & MIT license | GitHub release | 2026-12-01 |
| `ev-002` | Pagefind search & Astro Islands | starlight.astro.build | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact 1.0.0 GA milestone date.
