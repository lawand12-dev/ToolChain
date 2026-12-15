---
schema_version: "2.0.0"
id: "tech:qwik"
record_revision: 2
kind: "library"
name: "Qwik"
aliases: ["Qwik Framework"]
summary: "Resumable frontend framework built on JSX and signals that streams HTML and lazy-loads component code on interaction for near-zero hydration cost."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "performance", "ssr"]
maintainer:
  name: "QwikDev Team"
  type: "community"
  url: "https://qwik.dev"
external_ids:
  npm_package: "@builder.io/qwik"
  github_repo: "QwikDev/qwik"
links:
  official_site: "https://qwik.dev"
  documentation: "https://qwik.dev/docs/getting-started/"
  repository: "https://github.com/QwikDev/qwik"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "edge", "linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.20.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-06-01"
    - major: '1'
      status: current
      released_at: "2023-05-02"
fit:
  use_when:
    - {statement: "You are building content-heavy or edge-rendered sites where instant interactivity with resumability beats hydration cost.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants JSX components with signals and server functions without shipping component code upfront.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the largest hiring and ecosystem pool available to React or Vue based stacks.", evidence_ids: ["ev-002"]}
    - {statement: "Your application is a heavily client-driven tool where hydration cost is not the main constraint.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Resumability reduces startup JavaScript but adds framework-specific serialization and optimization rules to learn.", evidence_ids: ["ev-002"]}
    - {statement: "The ecosystem and long-term maintenance cadence are smaller than mainstream application frameworks.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "alternative_to", status: "verified", conditions: "JSX-based alternative chosen when resumability and instant startup outweigh React ecosystem size.", evidence_ids: ["ev-002"]}
  - target_id: tech:rollup
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Qwik applications commonly use Vite for local development and production builds through the Qwik Vite integration."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Validate server function inputs on the server; client-side serialization does not make arguments trustworthy."
evidence:
  - {id: "ev-001", claim: "Qwik is distributed under the MIT License in the QwikDev/qwik repository on GitHub.", source_url: "https://github.com/QwikDev/qwik/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Qwik describes its purpose, installation, and core APIs at the official site.", source_url: "https://qwik.dev/docs/getting-started/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official QwikDev/qwik releases page publishes Qwik framework releases.", source_url: "https://github.com/QwikDev/qwik/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official QwikDev/qwik releases page lists versioned Qwik releases used for tracked majors."
    source_url: "https://github.com/QwikDev/qwik/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official QwikDev/qwik root package.json lists rollup 4.61.0 among the repository dependencies."
    source_url: "https://raw.githubusercontent.com/QwikDev/qwik/main/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Vite site presents Vite as next generation frontend tooling."
    source_url: "https://vite.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version and current maintenance cadence at review time."
spec:
  package_ecosystem: "npm"
  package_name: "@builder.io/qwik"
  install_command: "npm install @builder.io/qwik"
  module_formats: ["esm"]
  typescript_types: "bundled"
---

# Qwik

## Overview
Qwik is a resumable UI framework that renders HTML on the server and resumes interactivity in the browser without re-executing or hydrating component code. Components use JSX with the $ function suffix marking lazy-loadable code boundaries.

## When to use
- You are building content-heavy or edge-rendered sites where instant interactivity with resumability beats hydration cost.
- Your team wants JSX components with signals and server functions without shipping component code upfront.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need the largest hiring and ecosystem pool available to React or Vue based stacks.
- Your application is a heavily client-driven tool where hydration cost is not the main constraint.

## Installation and setup
```bash
npm install @builder.io/qwik
```

## Configuration and usage
```tsx
import { component$ } from "@builder.io/qwik";

export const Hello = component$(() => {
  return <p>Hello from Qwik</p>;
});
```

## Limitations and trade-offs
- Resumability reduces startup JavaScript but adds framework-specific serialization and optimization rules to learn.
- The ecosystem and long-term maintenance cadence are smaller than mainstream application frameworks.
- Code must obey Qwik's serialization constraints for closures captured across lazy boundaries.
- Smaller ecosystem than React or Vue means fewer ready-made integrations and examples.

## Security and trust
- Validate server function inputs on the server; client-side serialization does not make arguments trustworthy.
- Escape user-generated content in templates and validate URLs before binding them to attributes.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Qwik versions its packages semantically and documents releases at qwik.dev.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | QwikDev/qwik LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://qwik.dev/docs/getting-started/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version and current maintenance cadence at review time.
