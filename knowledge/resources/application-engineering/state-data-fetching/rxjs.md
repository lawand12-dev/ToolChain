---
schema_version: "2.0.0"
id: "tech:rxjs"
record_revision: 2
kind: "library"
name: "RxJS"
aliases: ["Reactive Extensions for JavaScript"]
summary: "Reactive programming library for JavaScript and TypeScript based on Observables, with operators for composing asynchronous and event-driven streams."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "typescript", "javascript", "state-management"]
maintainer:
  name: "ReactiveX Community"
  type: "community"
  url: "https://rxjs.dev"
external_ids:
  context7_id: "/ReactiveX/rxjs"
  npm_package: "rxjs"
  purl: "pkg:npm/rxjs"
  github_repo: "ReactiveX/rxjs"
links:
  official_site: "https://rxjs.dev"
  documentation: "https://rxjs.dev/guide/overview"
  repository: "https://github.com/ReactiveX/rxjs"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows", "cross-platform"]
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
  latest_stable: "7.8.2"
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2021-04-29"}]
  lts: null
fit:
  use_when:
    - {statement: "Your application streams events or async data through pipelines of map, filter, switch, and debounce operators.", evidence_ids: ["ev-002"]}
    - {statement: "You manage subscriptions and cancellation explicitly in a framework such as Angular that integrates RxJS deeply.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your data flow is simple request/response state where signals, stores, or query caches communicate intent more clearly.", evidence_ids: ["ev-002"]}
    - {statement: "New team members are unfamiliar with cold Observables, subscriptions, and marble-test style reasoning.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Operator pipelines express complex async timing elegantly but are harder to debug than linear async code.", evidence_ids: ["ev-002"]}
    - {statement: "Subscription lifecycles must be managed explicitly or memory leaks and stray updates follow.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "works_with", status: "verified", conditions: "Angular integrates RxJS Observables throughout HttpClient, forms, and router APIs.", evidence_ids: ["ev-002"]}
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RxJS is written in TypeScript and ships typed Observable APIs for JavaScript and TypeScript applications."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Unsubscribe from streams tied to user sessions to avoid acting on stale authenticated contexts."
evidence:
  - {id: "ev-001", claim: "RxJS is distributed under the Apache-2.0 License in the ReactiveX/rxjs repository on GitHub.", source_url: "https://github.com/ReactiveX/rxjs/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for RxJS describes its purpose, installation, and core APIs at the official site.", source_url: "https://rxjs.dev/guide/overview", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ReactiveX/rxjs release 7.8.2 confirms latest stable version 7.8.2.", source_url: "https://github.com/ReactiveX/rxjs/releases/tag/7.8.2", source_tier: "tier1_official_primary", version_scope: "7.8.2", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official ReactiveX/rxjs releases page publishes the 7.x release history used for tracked majors.", source_url: "https://github.com/ReactiveX/rxjs/releases", source_tier: "tier1_official_primary", version_scope: "7.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official ReactiveX/rxjs releases page lists versioned RxJS releases.", source_url: "https://github.com/ReactiveX/rxjs/releases", source_tier: "tier1_official_primary", version_scope: "7.x", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official ReactiveX/rxjs LICENSE.txt contains Apache License Version 2.0 terms for RxJS."
    source_url: "https://raw.githubusercontent.com/ReactiveX/rxjs/HEAD/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "rxjs"
  install_command: "npm install rxjs"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# RxJS

## Overview
RxJS provides Observables, Subjects, and a large operator library for composing streams of values over time. It underpins Angular's HTTP and forms APIs and is used standalone in many event-driven codebases.

## When to use
- Your application streams events or async data through pipelines of map, filter, switch, and debounce operators.
- You manage subscriptions and cancellation explicitly in a framework such as Angular that integrates RxJS deeply.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Your data flow is simple request/response state where signals, stores, or query caches communicate intent more clearly.
- New team members are unfamiliar with cold Observables, subscriptions, and marble-test style reasoning.

## Installation and setup
```bash
npm install rxjs
```

## Configuration and usage
```typescript
import { interval, map, take } from "rxjs";

const subscription = interval(1000)
  .pipe(
    map((n) => n * 2),
    take(3),
  )
  .subscribe((value) => console.log(value));
```

## Limitations and trade-offs
- Operator pipelines express complex async timing elegantly but are harder to debug than linear async code.
- Subscription lifecycles must be managed explicitly or memory leaks and stray updates follow.
- Steep conceptual curve: cold vs hot streams, backpressure absence, and teardown semantics trip up newcomers.
- Overusing operators for ordinary state can obscure control flow compared with plain async functions.

## Security and trust
- Unsubscribe from streams tied to user sessions to avoid acting on stale authenticated contexts.
- Sanitize stream values from the network before rendering them, as with any async data path.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; RxJS follows semantic versioning for the rxjs package.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache-2.0 license in official repository | ReactiveX/rxjs LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://rxjs.dev/guide/overview | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
