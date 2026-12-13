---
schema_version: "2.0.0"
id: "resource:create-turbo"
record_revision: 1
kind: "engineering_resource"
name: "create-turbo"
aliases: ["create-turbo CLI", "npm create turbo"]
summary: "MIT-licensed official scaffolding CLI for Turborepo monorepos: generates an apps/packages workspace with turbo.json pipeline, package-manager choice, and optional example apps in one command."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["open-source", "starter-template", "monorepo", "cli-first", "typescript", "javascript"]
maintainer:
  name: "Vercel (Turborepo team)"
  type: "company"
  url: "https://turbo.build"
external_ids:
  github_repo: "vercel/turbo"
  npm_package: "create-turbo"
  purl: "pkg:npm/create-turbo"
links:
  official_site: "https://turborepo.dev"
  documentation: "https://turborepo.dev/docs/reference/create-turbo"
  repository: "https://github.com/vercel/turbo"
  changelog: "https://github.com/vercel/turbo/releases"
  security_advisories: "https://github.com/vercel/turbo/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source scaffolder in the vercel/turbo monorepo; generated projects are yours to keep and modify."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained in lockstep with Turborepo; 2.11.14 verified on 2026-12-11 via GitHub releases and npm."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.11.14"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a Turborepo monorepo (apps + shared packages, turbo.json pipeline) without hand-wiring the workspace layout."
      evidence_ids: ["ev-002"]
    - statement: "You need a reproducible starting point pinning package manager, task pipeline, and example apps for a team."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your repo is a single package; a monorepo scaffolder adds workspace overhead with no shared-code payoff."
      evidence_ids: ["ev-002"]
    - statement: "You need a non-Turborepo orchestrator (Nx, Moon, Lerna); create-turbo opinions point only at Turborepo."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One-command opinionated workspace with examples, traded against pruning scaffold files you may not want."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:turborepo"
    relation: "works_with"
    source_version_range: ">=2.11"
    target_version_range: ">=2.11"
    conditions: "create-turbo is published from the vercel/turbo monorepo in lockstep with Turborepo itself (both 2.11.14)."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: ">=2.11"
    target_version_range: null
    conditions: "Runs via npm create / npx and installs the chosen package manager workspace (npm, yarn, pnpm, or bun)."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pnpm"
    relation: "works_with"
    source_version_range: ">=2.11"
    target_version_range: null
    conditions: "pnpm is one of the supported package-manager options (-m/--package-manager) for the generated workspace."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "resource:create-next-app"
    relation: "alternative_to"
    source_version_range: ">=2.11"
    target_version_range: null
    conditions: "Both scaffold JS/TS projects from official CLIs; create-next-app makes a single Next.js app, create-turbo makes a Turborepo monorepo."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "static_reference"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Scaffolding runs template code and a package-manager install from the network; pin create-turbo@2.11.14 and review generated postinstall scripts before first run."
evidence:
  - id: "ev-001"
    claim: "Turborepo v2.11.14 (the lockstep release train publishing create-turbo 2.11.14 on npm) is published on GitHub under the MIT license."
    source_url: "https://github.com/vercel/turbo/releases/tag/v2.11.14"
    source_tier: "tier1_official_primary"
    version_scope: "2.11.14"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official create-turbo reference describes it as the easiest way to start a Turborepo monorepo, with package-manager, skip-install, turbo-version, and example options."
    source_url: "https://turborepo.dev/docs/reference/create-turbo"
    source_tier: "tier1_official_primary"
    version_scope: "2.11.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "GitHub releases page for vercel/turbo lists the versioned release stream including v2.11.14."
    source_url: "https://github.com/vercel/turbo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.11.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "The vercel/turbo repository is the monorepo containing the Turborepo engine and the create-turbo scaffolding package."
    source_url: "https://github.com/vercel/turbo"
    source_tier: "tier1_official_primary"
    version_scope: "2.11.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for resource:create-turbo: npm registry dependencies of create-turbo@2.11.14: commander 11.0.0 (source: https://registry.npmjs.org/create-turbo).'
    source_url: https://registry.npmjs.org/create-turbo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for resource:create-turbo: npm registry dependencies of create-turbo@2.11.14: fs-extra 11.1.1 (source: https://registry.npmjs.org/create-turbo).'
    source_url: https://registry.npmjs.org/create-turbo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:picocolors for resource:create-turbo: npm registry dependencies of create-turbo@2.11.14: picocolors 1.0.1 (source: https://registry.npmjs.org/create-turbo).'
    source_url: https://registry.npmjs.org/create-turbo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:semver for resource:create-turbo: npm registry dependencies of create-turbo@2.11.14: semver 7.7.3 (source: https://registry.npmjs.org/create-turbo).'
    source_url: https://registry.npmjs.org/create-turbo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact bundled example templates and default app choices for 2.11.14 should be taken from the generated tree of a trial scaffold before standardizing team templates."
spec:
  resource_subtype: "starter_template"
  format: "CLI scaffolding generator (npm, in vercel/turbo monorepo; create-turbo package)"
  intended_audience: "TypeScript/JavaScript engineers building monorepos with Turborepo"
  included_stack_ids: ["tech:turborepo", "tech:npm", "tech:pnpm"]
  spec_version: "2.11.14"
  standard_body: "Vercel"
  last_major_update: null
---

# create-turbo

## Overview
`create-turbo` is the official scaffolding CLI for Turborepo, published from the `vercel/turbo` monorepo in lockstep with the Turborepo releases (npm `create-turbo@2.11.14` matches GitHub `v2.11.14`). Running it generates a monorepo workspace — `apps/` for applications, `packages/` for shared libraries, a root `turbo.json` task pipeline, and lockfile-ready configuration for your chosen package manager — optionally seeded with example apps. It is the Turborepo counterpart to `create-next-app` for single-package apps.

## When to use
- Starting a new Turborepo monorepo with a conventional, working layout instead of assembling workspaces by hand.
- Seeding example apps (for example a Next.js app plus shared UI/config packages) to learn Turborepo conventions.
- Pinning a reproducible template version across a team (`create-turbo@2.11.14`).

## When to avoid
- Single-package projects, where workspace machinery is pure overhead (use `create-next-app` or a framework generator).
- Non-Turborepo orchestrators (Nx, Moon), whose conventions `create-turbo` deliberately does not encode.

## Installation and setup
Scaffold with the pinned generator version (no global install needed):

```bash
npx create-turbo@2.11.14 my-turbo-app
cd my-turbo-app
```

Non-interactive installs pick the package manager and template explicitly:

```bash
npx create-turbo@2.11.14 my-turbo-app --package-manager pnpm --skip-install
```

## Configuration and usage
After scaffolding, the generated `turbo.json` defines the task pipeline every app/package inherits:

```jsonc
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": [".next/**", "dist/**"] },
    "lint": {},
    "dev": { "cache": false, "persistent": true }
  }
}
```

```bash
turbo run build lint   # runs the pipeline across workspace packages
```

## Limitations and trade-offs
- Opinionated starter content (examples, docs apps) needs pruning in real projects.
- Template choices lag the latest framework majors between generator releases; check generated `package.json` pins.
- Lockstep versioning means generator upgrades ride along with Turborepo releases.

## Security and trust
- Scaffolding runs a network install by default (`--skip-install` avoids it); pin the generator version and review generated scripts before first execution.
- Generated lockfiles should be committed so subsequent installs are reproducible.

## Version notes
- `2.11.14` is the latest verified stable as of 2026-12-11 (GitHub `v2.11.14`, MIT; npm `create-turbo@2.11.14` verified lockstep).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.11.14` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Scaffolding options and monorepo generation | Turborepo create-turbo reference | 2026-12-11 |
| `ev-003` | Release stream | GitHub releases | 2026-12-11 |
| `ev-004` | Monorepo containing create-turbo | GitHub repository | 2026-12-11 |

**Unknowns:** Exact bundled example templates for 2.11.14 should be taken from a trial scaffold's generated tree before standardizing team templates.
