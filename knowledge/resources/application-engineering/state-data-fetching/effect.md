---
schema_version: "2.0.0"
id: "tech:effect"
record_revision: 2
kind: "library"
name: "Effect"
aliases: ["Effect-TS", "Effect (Effect-TS)"]
summary: "TypeScript library for building resilient applications with typed errors, structured concurrency, dependency injection, and composable effects."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "typed", "runtime", "workflows", "state-management"]
maintainer: {name: "Effect contributors", type: "community", url: "https://effect.website"}
external_ids: {npm_package: "effect", purl: "pkg:npm/effect", github_repo: "Effect-TS/effect"}
links: {official_site: "https://effect.website", documentation: "https://effect.website/docs/getting-started/", repository: "https://github.com/Effect-TS/effect", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["TypeScript"]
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
  latest_stable: "4.2.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-12-01"
    - major: '2'
      status: unknown
      released_at: "2024-01-03"
    - major: '3'
      status: unknown
      released_at: "2024-04-16"
    - major: '4'
      status: current
      released_at: "2026-10-01"
fit:
  use_when:
    - {statement: "Your TypeScript services need typed errors, retries, timeouts, resource scopes, and structured concurrency.", evidence_ids: ["ev-002"]}
    - {statement: "You model async workflows as composable programs that stay testable with layers and test services.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team writes small scripts or simple request handlers where plain promises communicate intent faster.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot invest in learning Effect's functional programming vocabulary and error channels.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Effect makes failure and interruption first-class in types, at the cost of a steep functional learning curve.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "requires", status: "verified", conditions: "Effect is a TypeScript-first library whose APIs are typed around Effect programs.", evidence_ids: ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Effect runs on Node.js, with Node.js 22.19 or newer as the stated minimum."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:rxjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both help TypeScript and JavaScript applications handle asynchronous work; Effect provides typed effects and structured concurrency while RxJS provides Observable-based reactive streams."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Effect programs run in-process; treat effectful boundaries (network, files, env) as capability injection points."
evidence:
  - {id: "ev-001", claim: "Effect is distributed under the MIT License in the Effect-TS/effect repository on GitHub.", source_url: "https://github.com/Effect-TS/effect/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Effect documentation covers getting started, effects, errors, layers, and concurrency.", source_url: "https://effect.website/docs/getting-started/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Effect-TS/effect release effect@4.2.1 confirms latest stable version 4.2.1.", source_url: "https://github.com/Effect-TS/effect/releases/tag/effect%404.2.1", source_tier: "tier1_official_primary", version_scope: "4.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Effect-TS/effect releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/Effect-TS/effect/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Effect repository README states Node.js 22.19 or newer is the general minimum for running Effect on Node.js."
    source_url: "https://github.com/Effect-TS/effect"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official RxJS site describes RxJS as the Reactive Extensions Library for JavaScript."
    source_url: "https://rxjs.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Effect releases."
  - "The exact current scope of @effect/platform and related packages was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "effect"
  install_command: "npm install effect"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Effect

## Overview
Effect is a TypeScript library for modeling side effects explicitly. Programs describe computations with typed success and error channels, structured concurrency, interruption, resource scopes, and dependency-injection layers, then run at the edge of an application.

## When to use
- TypeScript backends and workflows where typed errors, retries, and interruption matter.
- Services that benefit from layer-based dependency injection and testable effects.

## When to avoid
- Small scripts and simple CRUD handlers where promises are clearer.
- Teams unwilling to learn its functional vocabulary.

## Installation and setup
```bash
npm install effect
```

## Configuration and usage
A typed effect program run at the edge:

```typescript
import { Effect, Console } from "effect";

const program = Console.log("Hello from Effect");
Effect.runPromise(program);
```

## Limitations and trade-offs
- Effect makes failure and interruption first-class in types, at the cost of a steep functional learning curve.
- Steep learning curve: layers, scopes, fibers, and error channels are new concepts.
- Interoperability with promise-based libraries requires explicit bridging.

## Security and trust
- Effect programs run in-process; treat effectful boundaries (network, files, env) as capability injection points.
- Inject capabilities (env, files, network) through layers instead of reading globals deep in programs.
- Keep effect and @effect/* packages patched via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Effect versions semantically and publishes @effect/* companion packages on their own cadences.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Effect is distributed under the MIT License in the Effect-TS/effect repository on GitHub. | https://github.com/Effect-TS/effect/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Effect documentation covers getting started, effects, errors, layers, and concurrency. | https://effect.website/docs/getting-started/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Effect releases. The exact current scope of @effect/platform and related packages was not pinned in this revision.
