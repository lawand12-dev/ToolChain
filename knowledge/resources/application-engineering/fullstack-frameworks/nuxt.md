---
schema_version: "2.0.0"
id: "tech:nuxt"
record_revision: 5
kind: "framework"
name: "Nuxt"
aliases: ["nuxt", "Nuxt 4"]
summary: "Nuxt is the full-stack Vue framework providing file-system routing, SSR/SSG/hybrid rendering, server routes, and auto-imports on top of Vue and Vite/Nitro."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "vue", "typescript", "ssr", "static-site", "fullstack", "vite", "runtime"]
maintainer:
  name: "Nuxt Team"
  type: "community"
  url: "https://nuxt.com"
external_ids:
  github_repo: "nuxt/nuxt"
  purl: "pkg:npm/nuxt"
  npm_package: "nuxt"
  context7_id: "/nuxt/nuxt"
links:
  official_site: "https://nuxt.com"
  documentation: "https://nuxt.com/docs/getting-started/introduction"
  repository: "https://github.com/nuxt/nuxt"
  changelog: "https://github.com/nuxt/nuxt/releases"
  security_advisories: "https://github.com/nuxt/nuxt/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework powering the Nuxt ecosystem; Nuxt UI Pro and hosted services are separate offerings."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "edge", "browser"]
languages: ["TypeScript", "JavaScript", "Vue"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained 4.x series; v4.7.1 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.7.1"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You build Vue applications needing SSR, SSG, or hybrid rendering with file-system routing and a built-in server (Nitro) without assembling the stack yourself."
      evidence_ids: ["ev-002"]
    - statement: "You want auto-imported components/composables, typed routing, and server routes in one convention-driven meta-framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your stack is React/Next.js-centric; Nuxt presupposes Vue single-file components and the Vue ecosystem."
      evidence_ids: ["ev-002"]
    - statement: "You only need a client-side Vue SPA and are better served by plain Vue + Vite with a router you control."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Nuxt's opinionated SSR/data layer accelerates full-stack Vue delivery, at the cost of framework magic (auto-imports, Nitro runtime) and upgrade surface across majors."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=3.0"
    conditions: "Nuxt applications are Vue single-file components and composables rendered through Nuxt's SSR/hydration pipeline."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nextjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are full-stack meta-frameworks with SSR/SSG and server routes; Nuxt targets Vue, Next.js targets React."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:consola
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:devalue
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:escape-string-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ofetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:unplugin
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: 7.8
  permissions_required: ["outbound_network", "workspace_read_write", "env_secrets", "server_runtime"]
  trust_notes: "Server routes are public endpoints: validate inputs, keep secrets in runtimeConfig env overrides server-side only, and never expose API keys via public runtime config."
  advisories:
  - id: GHSA-f3x9-2chm-73c8
    severity: medium
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N"
    cvss_score: 6.5
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-f3x9-2chm-73c8
  - id: GHSA-hf59-9xwc-2g4p
    severity: low
    cvss_vector: "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:N/I:L/A:N"
    cvss_score: 3.1
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-hf59-9xwc-2g4p
  - id: GHSA-vjh5-4x84-xrqp
    severity: medium
    cvss_vector: "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N"
    cvss_score: null
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-vjh5-4x84-xrqp
  advisories_checked_at: "2026-12-11"
evidence:
  - id: "ev-001"
    claim: "Nuxt v4.7.1 is published by the Nuxt project on GitHub under the MIT License."
    source_url: "https://github.com/nuxt/nuxt/releases/tag/v4.7.1"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Nuxt documentation describes Nuxt as the full-stack Vue framework with SSR/SSG rendering, file-system routing, auto-imports, and Nitro server."
    source_url: "https://nuxt.com/docs/getting-started/introduction"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency chokidar."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency consola."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency devalue."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency escape-string-regexp."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency ignore."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency magic-string."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency ofetch."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency picomatch."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency undici."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official nuxt/nuxt packages/nuxt/package.json at tag v4.7.1 lists dependency unplugin."
    source_url: "https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.1"
    observed_at: "2026-12-15"
unknowns:
  - "Nuxt 3-to-4 app-directory and compatibility changes are upgrade-guide territory; budgets differ per project and are not estimated here."
spec:
  domain: "fullstack_meta_framework"
  primary_languages: ["TypeScript", "JavaScript", "Vue"]
  rendering_or_execution_model: "Vue SSR/SSG/hybrid rendering with Nitro universal server runtime and file-system routing"
  install_command: "npm install nuxt@4.7.1"
  routing_model: "file_system_based"
  deployment_targets: ["linux", "macos", "windows", "cloud", "edge", "static"]
  built_in_capabilities: ["ssr_ssg_hybrid_rendering", "file_system_routing", "server_routes_nitro", "auto_imports", "data_fetching", "seo_meta"]
  starter_cli: "npm create nuxt@latest my-app"
---

# Nuxt

## Overview
Nuxt is the MIT-licensed full-stack framework for Vue. It layers file-system routing, auto-imported components and composables, SSR/SSG/hybrid rendering modes, and a Nitro server (for API routes and hosting presets across Node, edge, and static targets) on top of Vue and Vite. It is the Vue-ecosystem counterpart to meta-frameworks like Next.js.

## When to use
- Vue teams needing SSR/SEO-friendly pages, server routes, and deployment flexibility without stitching Vite, a router, and a server together manually.
- Content, commerce, and marketing sites that mix prerendered pages with dynamic server endpoints.

## When to avoid
- React-first organizations (use Next.js) or pure client SPAs where plain Vue + Vite is sufficient.
- Teams unwilling to adopt Nuxt conventions (auto-imports, `pages/`/`app/`, Nitro) across a large codebase.

## Installation and setup
```bash
npm create nuxt@latest my-app
cd my-app
npm install nuxt@4.7.1
npm run dev
```

Or add Nuxt to an existing Vue/Vite project with `npx nuxt init`.

## Configuration and usage
Configure the app and add a page:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: "2025-01-01",
  devtools: { enabled: true },
  routeRules: {
    "/": { prerender: true },
    "/dashboard/**": { ssr: false },
  },
});
```

```vue
<!-- app/pages/index.vue -->
<script setup lang="ts">
const { data: page } = await useFetch("/api/hello");
</script>

<template>
  <main>
    <h1>Nuxt</h1>
    <p>{{ page?.message }}</p>
  </main>
</template>
```

## Limitations and trade-offs
- Auto-imports and Nitro conventions accelerate small teams but can obscure data flow for developers debugging hydration mismatches.
- Major upgrades (for example 3.x to 4.x) touch app directory structure and module compatibility; budget migration time.
- Module ecosystem quality varies; pin modules per release and test SSR payloads in CI.

## Security and trust
- Treat Nitro server routes as public APIs: authenticate/validate there, not only in the client.
- Put secrets only in server-side runtime config (`runtimeConfig` private keys or env overrides); anything under `public` is shipped to the browser.

## Version notes
- `v4.7.1` is the latest verified stable GitHub release as of 2026-12-11 (2026-11-30).
- Scaffold with the current `nuxt@latest` starter, then pin `nuxt` to the tested 4.x version in the lockfile.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v4.7.1` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Full-stack Vue framework with SSR, routing, Nitro | nuxt.com/docs | 2026-12-11 |

**Unknowns:** Per-project Nuxt 3-to-4 migration effort depends on module usage and app structure.
