---
schema_version: "2.0.0"
id: "resource:create-next-app"
record_revision: 1
kind: "engineering_resource"
name: "create-next-app"
aliases: ["cna"]
summary: "Official Next.js scaffolding CLI (in vercel/next.js) that generates a pinned TypeScript App Router application template."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["open-source", "starter-template", "nextjs", "react", "typescript", "cli-first"]
maintainer:
  name: "Vercel"
  type: "company"
  url: "https://nextjs.org"
external_ids:
  purl: "pkg:npm/create-next-app"
  github_repo: "vercel/next.js"
  npm_package: "create-next-app"
links:
  official_site: "https://nextjs.org/"
  documentation: "https://nextjs.org/docs/app/api-reference/cli/create-next-app"
  repository: https://github.com/vercel/next.js/tree/canary/packages/create-next-app
  changelog: "https://github.com/vercel/next.js/releases"
  security_advisories: "https://github.com/vercel/next.js/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed official scaffolding CLI published in the vercel/next.js monorepo."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Versions track Next.js releases; 16.5.1 verified on 2026-12-11 via the Next.js GitHub release and npm create-next-app package."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "16.5.1"
  lts: null
  tracked_majors:
    - major: "16"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://nextjs.org/docs/app/guides/upgrading/version-16"
fit:
  use_when:
    - statement: "You are starting a new Next.js App Router project and want the officially maintained TypeScript template."
      evidence_ids: ["ev-002"]
    - statement: "You need a reproducible scaffold pinned to an exact Next.js release instead of whatever @latest resolves today."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a batteries-included SaaS kit with auth, billing, and ORM choices (prefer opinionated starters such as Create T3 App)."
      evidence_ids: ["ev-002"]
    - statement: "You are adding Next.js to an existing monorepo/package rather than creating a new app directory."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimal official template close to upstream Next.js, traded against no built-in auth, database, or payments wiring."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nextjs"
    relation: "requires"
    source_version_range: ">=16.5"
    target_version_range: ">=16.5"
    conditions: "create-next-app scaffolds the exact Next.js release it is versioned with."
    status: "verified"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "resource:create-t3-app"
    relation: "alternative_to"
    source_version_range: ">=16.5"
    target_version_range: ">=7.40"
    conditions: "Create T3 App is the opinionated full-stack starter; create-next-app is the minimal official scaffold."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "create-next-app scaffolds React applications using the Next.js framework and its project conventions."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Scaffolding runs npm installs of template dependencies; pin create-next-app@16.5.1 and audit the generated lockfile before first commit."
evidence:
  - id: "ev-001"
    claim: "Next.js v16.5.1 (MIT) is the GitHub release the version-matched create-next-app@16.5.1 npm package tracks."
    source_url: "https://github.com/vercel/next.js/releases/tag/v16.5.1"
    source_tier: "tier1_official_primary"
    version_scope: "16.5.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official create-next-app reference documents interactive/non-interactive scaffolding of a TypeScript App Router project."
    source_url: "https://nextjs.org/docs/app/api-reference/cli/create-next-app"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for create-next-app lists versioned releases and changes."
    source_url: "https://github.com/vercel/next.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for create-next-app contains source code, README, and project documentation."
    source_url: "https://github.com/vercel/next.js"
    source_tier: "tier1_official_primary"
    version_scope: "16.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact default dependency set (Tailwind, ESLint, src/ layout) can vary by create-next-app minor; check generated package.json."
spec:
  resource_subtype: "starter_template"
  format: "CLI scaffolding generator (npm, in vercel/next.js monorepo)"
  intended_audience: "Next.js / React TypeScript engineers"
  included_stack_ids: ["tech:nextjs", "tech:react", "tech:typescript"]
  spec_version: "16.5.1"
  standard_body: "Vercel"
  last_major_update: null
---

# create-next-app

## Overview
`create-next-app` is the official scaffolding CLI shipped inside the `vercel/next.js` monorepo and published to npm version-locked with Next.js itself. Running it generates a minimal, current App Router project (TypeScript, ESLint, optional Tailwind and `src/` layout) that tracks upstream conventions exactly.

## When to use
- Starting a new Next.js application from the official template.
- Reproducible project creation in CI/scripts by pinning `create-next-app@<next-version>`.
- Learning current App Router file conventions from a clean scaffold.

## When to avoid
- Wanting auth/database/payments pre-wired (use an opinionated starter such as Create T3 App).
- Adding Next.js into an existing package: scaffold elsewhere and move, or configure manually.

## Installation and setup

```bash
npx create-next-app@16.5.1 my-app --ts --app --eslint
cd my-app
npm install
npm run dev
```

Flags `--tailwind`, `--src-dir`, and `--import-alias` select the template variants documented by the CLI.

## Configuration and usage
The generated app exposes standard scripts; verify versions right after scaffolding:

```bash
npm run build
npx next --version
```

Key generated files: `app/layout.tsx`, `app/page.tsx`, `next.config.ts`, and `package.json` pinning `next` to the scaffolded release.

## Limitations and trade-offs
- Deliberately minimal: no auth, ORM, or deployment wiring.
- Interactive prompts need flags for scripted/CI use.
- Template defaults shift between Next.js releases; always lock the version.

## Security and trust
- Scaffolding executes package installs; use a pinned CLI version and review the lockfile.
- The generated starter contains placeholder env handling only; add validated env parsing before adding secrets.

## Version notes
- `16.5.1` is the latest verified stable version as of 2026-12-11 (Next.js GitHub release `v16.5.1`, npm `create-next-app@16.5.1`).
- Keep `create-next-app`, `next`, and `react` versions aligned when re-scaffolding.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Next.js `v16.5.1`, MIT; version-matched CLI package | GitHub releases | 2026-12-11 |
| `ev-002` | Official scaffolding CLI reference | nextjs.org/docs create-next-app | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Exact default dependency set per minor release should be checked in the generated `package.json`.
