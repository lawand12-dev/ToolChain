---
schema_version: "2.0.0"
id: "tech:skeleton"
record_revision: 1
kind: "library"
name: "Skeleton"
aliases: ["Skeleton UI", "SkeletonLabs"]
summary: "Svelte and Tailwind CSS UI toolkit from Skeleton Labs providing accessible, themeable components and utilities for building Svelte applications."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "svelte", "tailwindcss", "frontend", "components", "accessibility"]
maintainer: {name: "Skeleton Labs", type: "community", url: "https://github.com/skeletonlabs"}
external_ids: {npm_package: "@skeletonlabs/skeleton", purl: "pkg:npm/%40skeletonlabs/skeleton", github_repo: "skeletonlabs/skeleton"}
links: {official_site: "https://www.skeleton.dev", documentation: "https://www.skeleton.dev/docs/svelte/get-started/introduction", repository: "https://github.com/skeletonlabs/skeleton", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "Svelte"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.7"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2022-11-25'
    - major: '1'
      status: eol
      released_at: '2023-03-10'
      snapshot_path: "knowledge/versions/tech-skeleton/1.md"
      migration_url: "https://registry.npmjs.org/%40skeletonlabs%2Fskeleton"
    - major: '2'
      status: unknown
      released_at: '2023-08-28'
    - major: '3'
      status: unknown
      released_at: '2025-03-11'
    - major: '4'
      status: unknown
      released_at: '2025-10-13'
    - major: '5'
      status: current
      released_at: '2026-07-17'
fit:
  use_when:
    - {statement: "Building Svelte applications that want ready-made accessible components styled with Tailwind CSS utilities and themes.", evidence_ids: ["ev-002"]}
    - {statement: "Teams using Tailwind design tokens and preset component classes instead of hand-rolling common UI controls.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "React- or Vue-first codebases that need component APIs in those frameworks rather than the Svelte toolkit.", evidence_ids: ["ev-002"]}
    - {statement: "Design systems that require fully headless, unstyled primitives with no opinionated Skeleton styling.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Skeleton speeds up Svelte UI work with themes and presets, traded against staying on Svelte plus Tailwind conventions and version alignment.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:svelte", relation: "works_with", status: "verified", conditions: "Skeleton components and utilities are built for Svelte applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tailwindcss", relation: "works_with", status: "verified", conditions: "Skeleton styling is based on Tailwind CSS utilities, themes, and preset classes.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:daisyui", relation: "alternative_to", status: "conditional", conditions: "daisyUI is a Tailwind component-class plugin for many frameworks; Skeleton is a Svelte-first Tailwind UI toolkit with framework components.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Skeleton is build-time component and utility code: keep @skeletonlabs/skeleton, Svelte, and Tailwind patched together, and avoid copying untrusted component snippets without review."
evidence:
  - {id: "ev-001", claim: "Skeleton is distributed under the MIT License in the skeletonlabs/skeleton repository on GitHub.", source_url: "https://github.com/skeletonlabs/skeleton/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Skeleton documentation covers installation for Svelte, Tailwind integration, themes, components, and utilities.", source_url: "https://www.skeleton.dev/docs/svelte/get-started/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @skeletonlabs/skeleton latest stable version 5.0.7 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@skeletonlabs%2fskeleton","source_tier":"tier2_registry_advisory","version_scope":"5.0.7","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:skeleton: versions.tracked_majors (source: https://registry.npmjs.org/%40skeletonlabs%2Fskeleton).'
    source_url: https://registry.npmjs.org/%40skeletonlabs%2Fskeleton
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40skeletonlabs%2Fskeleton). npm time: major 0 last published 2023-02-21; major 3 first published 2024-05-20; zero publishes since || npm time: m…'
    source_url: https://registry.npmjs.org/%40skeletonlabs%2Fskeleton
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Skeleton releases."
  - "Skeleton major-version migration specifics between Svelte package variants were not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "@skeletonlabs/skeleton"
  install_command: "npm install @skeletonlabs/skeleton"
  module_formats: ["esm"]
  typescript_types: "bundled"
---

# Skeleton

## Overview
Skeleton (Skeleton UI) is a UI toolkit built for Svelte applications with Tailwind CSS. It provides themes, component presets, and utility classes for interfaces such as app shells, navigation, forms, and overlays, so Svelte teams can compose styled components without building every control from utilities.

## When to use
- Svelte applications wanting Tailwind-based components and themes.
- Tailwind design systems that want higher-level presets for common controls.

## When to avoid
- Non-Svelte stacks needing React/Vue component APIs as the primary surface.
- Fully headless primitive architectures (compare Radix UI or Ark UI).

## Installation and setup
Install Skeleton and its Tailwind prerequisites from npm:
```bash
npm install @skeletonlabs/skeleton
```

## Configuration and usage
Use Skeleton preset classes in Svelte markup:

```svelte
<button class="btn preset-filled-primary-500">Save</button>
<input class="input" placeholder="Title" />
```

## Limitations and trade-offs
- Framework fit is Svelte-first; React/Vue use may need the separate framework packages or a different library.
- Skeleton, Svelte, and Tailwind majors must be upgraded in tested alignment.
- Preset styling can fight a bespoke design system built on custom tokens.

## Security and trust
- Skeleton ships build-time Svelte/Tailwind code; keep the skeleton, Svelte, and Tailwind packages patched.
- Review copied component examples as code before adding them to templates.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Skeleton versions semantically with Svelte/Tailwind alignment; pin compatible majors together.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Skeleton is distributed under the MIT License in the skeletonlabs/skeleton repository on GitHub. | https://github.com/skeletonlabs/skeleton/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Skeleton documentation covers installation for Svelte, Tailwind integration, themes, components, and utilities. | https://www.skeleton.dev/docs/svelte/get-started/introduction | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Skeleton releases. Skeleton major-version migration specifics between Svelte package variants were not pinned here.
