---
schema_version: "2.0.0"
id: "tech:svelte"
record_revision: 2
kind: "framework"
name: "Svelte"
aliases: ["svelte", "svelte@5"]
summary: "Svelte is a compiler-based web framework that turns components into efficient vanilla JavaScript with runes-based reactivity and no large runtime."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "compiler", "state-management", "components"]
maintainer:
  name: "Svelte Team"
  type: "community"
  url: "https://svelte.dev"
external_ids:
  github_repo: "sveltejs/svelte"
  purl: "pkg:npm/svelte"
  npm_package: "svelte"
  context7_id: "/sveltejs/svelte"
links:
  official_site: "https://svelte.dev"
  documentation: "https://svelte.dev/docs"
  repository: "https://github.com/sveltejs/svelte"
  changelog: "https://github.com/sveltejs/svelte/releases"
  security_advisories: "https://github.com/sveltejs/svelte/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; SvelteKit and tooling in the same monorepo share the MIT license."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained 5.x series with frequent patch releases; svelte@5.60.2 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "5.60.2"
  lts: null
  tracked_majors:
    - major: "5"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
    - major: "4"
      status: "eol"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://svelte.dev/docs/svelte/v5-migration-guide"
fit:
  use_when:
    - statement: "You want component UIs compiled to small, framework-light JavaScript with fine-grained reactivity (Svelte 5 runes) and minimal bundle weight."
      evidence_ids: ["ev-002"]
    - statement: "You are building with SvelteKit or embeddable widgets and prefer writing markup-logic-style components over virtual-DOM rendering."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your organization standardizes on React/Vue ecosystem components, hiring pools, and tooling that Svelte cannot match."
      evidence_ids: ["ev-002"]
    - statement: "You need server rendering, routing, and data loading as one meta-framework decision (evaluate SvelteKit/Nuxt explicitly rather than vanilla Svelte)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Compile-time reactivity removes runtime overhead and boilerplate, at the cost of a smaller component ecosystem and team familiarity pool than React."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:vue"
    relation: "alternative_to"
    source_version_range: ">=5.0"
    target_version_range: null
    conditions: "Both are component frameworks with single-file components; Svelte compiles to vanilla JS, Vue ships a reactive runtime and virtual DOM."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: null
    conditions: "Svelte components are developed and built through the Svelte Vite plugin (and SvelteKit on Vite) in standard Vite toolchains."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:acorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:clsx
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:devalue
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 7.8
  permissions_required: ["outbound_network", "workspace_read_write"]
  trust_notes: "Svelte compiles expressions efficiently but {@html} blocks inject raw HTML; sanitize any user-provided markup before rendering it, as with React's dangerouslySetInnerHTML."
evidence:
  - id: "ev-001"
    claim: "Svelte svelte@5.60.2 is published by the Svelte project on GitHub under the MIT License."
    source_url: "https://github.com/sveltejs/svelte/releases/tag/svelte%405.60.2"
    source_tier: "tier1_official_primary"
    version_scope: "5.60.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Svelte documentation describes Svelte as a framework that compiles components to vanilla JavaScript with runes-based reactivity."
    source_url: "https://svelte.dev/docs"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:acorn for tech:svelte: npm registry dependencies of svelte@5.61.0: acorn ^8.18.0 (source: https://registry.npmjs.org/svelte).'
    source_url: https://registry.npmjs.org/svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:clsx for tech:svelte: npm registry dependencies of svelte@5.61.0: clsx ^2.1.1 (source: https://registry.npmjs.org/svelte).'
    source_url: https://registry.npmjs.org/svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:devalue for tech:svelte: npm registry dependencies of svelte@5.61.0: devalue ^6.0.4 (source: https://registry.npmjs.org/svelte).'
    source_url: https://registry.npmjs.org/svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:svelte: npm registry dependencies of svelte@5.61.0: magic-string ^0.30.11 (source: https://registry.npmjs.org/svelte).'
    source_url: https://registry.npmjs.org/svelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Svelte 4-to-5 migration surface for legacy stores and actions is project-specific; audit $: reactive statements and stores before upgrading majors."
spec:
  domain: "frontend_ui_framework"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "Compile-time components producing vanilla JavaScript with fine-grained runes reactivity; optional SSR via SvelteKit"
  install_command: "npm install svelte@5.60.2"
  routing_model: null
  deployment_targets: ["browser", "ssr", "static"]
  built_in_capabilities: ["runes_reactivity", "compiled_templates", "scoped_styles", "transitions_animations", "ssr_support"]
  starter_cli: "npx sv create"
---

# Svelte

## Overview
Svelte is an MIT-licensed compiler-based framework: you write `.svelte` components mixing markup, a `<script>` block, and scoped styles, and the Svelte compiler turns them into small, framework-light vanilla JavaScript. Svelte 5 replaces stores with universal runes (`$state`, `$derived`, `$effect`, `$props`) for fine-grained reactivity without a virtual DOM.

## When to use
- Performance-sensitive frontends and embeddable widgets that benefit from near-zero runtime overhead.
- SvelteKit applications needing SSR/SSG, routing, and data loading on top of Svelte components.

## When to avoid
- Teams committed to the React or Vue component ecosystems, design systems, and hiring market.
- Large legacy codebases on Svelte 4 stores without a migration plan to runes.

## Installation and setup
```bash
npm install svelte@5.60.2
```

For apps, scaffold with SvelteKit: `npx sv create my-app`.

## Configuration and usage
A Svelte 5 runes component:

```svelte
<script lang="ts">
  let count = $state(0);
  const doubled = $derived(count * 2);
</script>

<button onclick={() => count += 1}>
  Clicked {count} times (doubled: {doubled})
</button>
```

## Limitations and trade-offs
- Smaller third-party component and design-system ecosystem than React; expect to build or port more yourself.
- Runes are a major-version paradigm shift from Svelte 4 stores/`$:` labels; mixed codebases need deliberate migration.
- SSR/hydration choices belong to SvelteKit; vanilla Svelte alone is a component library, not a full-stack framework.

## Security and trust
- Avoid `{@html}` with unsanitized input; Svelte escapes text interpolations by default for the same reason React escapes children.
- Pin `svelte` and compiler-adjacent tooling in lockfiles; build-time compiler plugins execute arbitrary code.

## Version notes
- `svelte@5.60.2` is the latest verified stable GitHub release as of 2026-12-11 (2026-12-04).
- Release tags use the `svelte@x.y.z` form; the npm package name is simply `svelte`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `svelte@5.60.2` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Compiler-based framework with runes reactivity | svelte.dev/docs | 2026-12-11 |

**Unknowns:** Project-specific Svelte 4-to-5 migration effort (stores, actions, reactive labels) must be audited per codebase.
