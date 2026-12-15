---
schema_version: "2.0.0"
id: "tech:rescript"
record_revision: 2
kind: "language"
name: "ReScript"
aliases: []
summary: "Statically typed functional language compiling to readable JavaScript and designed for type-safe frontend and full-stack web development."
primary_category: "foundations"
subcategory: "languages"
tags: ["typed", "javascript", "cross-platform"]
maintainer: {name: "ReScript community", type: "community", url: "https://rescript-lang.org/"}
external_ids: {github_repo: "rescript-lang/rescript"}
links:
  official_site: "https://rescript-lang.org/"
  documentation: "https://rescript-lang.org/docs/manual/latest/introduction"
  repository: "https://github.com/rescript-lang/rescript"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT-licensed open-source language implementation.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["ReScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "ReScript compiles to readable JavaScript and is used mainly for web frontends."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.3.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-08-31"},{"major":"2","status":"eol","released_at":"2018-03-19","snapshot_path":"knowledge/versions/tech-rescript/2.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"3","status":"eol","released_at":"2018-04-15","snapshot_path":"knowledge/versions/tech-rescript/3.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2019-09-23","snapshot_path":"knowledge/versions/tech-rescript/5.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"6","status":"eol","released_at":"2019-09-25","snapshot_path":"knowledge/versions/tech-rescript/6.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"7","status":"eol","released_at":"2019-12-08","snapshot_path":"knowledge/versions/tech-rescript/7.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"8","status":"eol","released_at":"2020-06-24","snapshot_path":"knowledge/versions/tech-rescript/8.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"9","status":"eol","released_at":"2021-02-10","snapshot_path":"knowledge/versions/tech-rescript/9.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"10","status":"eol","released_at":"2022-08-24","snapshot_path":"knowledge/versions/tech-rescript/10.md","migration_url":"https://api.github.com/repos/rescript-lang/rescript/releases?per_page=100&page=1"},{"major":"11","status":"unknown","released_at":"2024-01-11"},{"major":"12","status":"current","released_at":"2025-11-25"}]}
fit:
  use_when:
    - statement: "You build JavaScript web applications and want ML-style static typing with readable compiled output."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general backend or systems language unrelated to JavaScript, or the largest hiring pool; TypeScript fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Strong static typing and readable JavaScript output versus a JavaScript-only target and smaller ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:typescript", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both bring static typing to JavaScript development, but ReScript compiles its own functional syntax to JS.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ocaml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "ReScript descends from the OCaml/Reason tradition while targeting JavaScript instead of native code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ReScript compiles to JavaScript that runs in browsers and Node.js runtimes."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Compiled JavaScript runs in browsers and Node; audit npm dependencies and generated bundles as normal web code."}
evidence:
  - {"id": "ev-001", "claim": "The rescript-lang/rescript repository LICENSE states ReScript is distributed under the MIT license.", "source_url": "https://github.com/rescript-lang/rescript/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ReScript documentation describes ReScript as a statically typed language compiling to readable JavaScript.", "source_url": "https://rescript-lang.org/docs/manual/latest/introduction", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official rescript-lang/rescript release v12.3.1 confirms version 12.3.1 in this record.", source_url: "https://github.com/rescript-lang/rescript/releases/tag/v12.3.1", source_tier: "tier1_official_primary", version_scope: "12.3.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rescript-lang/rescript releases page publishes the ReScript release history used for tracked majors."
    source_url: "https://github.com/rescript-lang/rescript/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rescript-lang/rescript releases page lists versioned ReScript releases with publication dates."
    source_url: "https://github.com/rescript-lang/rescript/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Node.js site describes Node.js as a JavaScript runtime built on the V8 JavaScript engine."
    source_url: "https://nodejs.org/en"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable ReScript minor was not recorded; check rescript-lang.org before pinning a compiler."
  - "Which ReScript-to-JavaScript interop bindings your project needs was not recorded."
spec:
  paradigms: ["javascript", "object-oriented"]
  typing_discipline: "static"
  memory_model: "Immutable data on the garbage-collected JavaScript runtime heap"
  execution_modes: ["compiled"]
  standard_body: null
  package_ecosystems: ["npm"]
  interop_targets: ["JavaScript", "TypeScript"]
  edition_or_spec: null
---

# ReScript

## Overview
ReScript is a statically typed, functional-first language that compiles to readable JavaScript. It combines ML-style type inference, pattern matching, and immutable data with practical JavaScript interop, so teams can get compiler-checked refactoring and safe refactors of JS-facing code. Its primary target is browser and Node web development rather than native systems programming.

## When to use
- You build JavaScript web applications and want ML-style static typing with readable compiled output.

## When to avoid
- You need a general backend or systems language unrelated to JavaScript, or the largest hiring pool; TypeScript fits better.

## Installation and setup
Install the ReScript compiler from npm, then verify:
```bash
npm install --save-dev rescript
npx rescript --version
```

## Configuration and usage
A minimal ReScript module compiled to JavaScript:
```rescript
let greeting = name => {
  `Hello, ${name}!`
}

greeting("ReScript") |> Js.log
```

## Limitations and trade-offs
- ReScript targets JavaScript only, so it inherits JavaScript runtime and tooling constraints.
- The hiring pool and library ecosystem are smaller than TypeScript and plain JavaScript.
- Strong static typing and readable JavaScript output versus a JavaScript-only target and smaller ecosystem.

## Security and trust
- Compiled JavaScript runs in browsers and Node; audit npm dependencies and generated bundles as normal web code.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- ReScript ships semver compiler releases; exact latest minor was not recorded.
- Breaking compiler changes between majors require code migration; pin the compiler version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rescript-lang/rescript repository LICENSE states ReScript is distributed under the MIT license. | github.com/rescript-lang/rescript/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | ReScript documentation describes ReScript as a statically typed language compiling to readable JavaScript. | rescript-lang.org/docs/manual/latest/introduction | 2026-12-11 |

**Unknowns:** The exact latest stable ReScript minor was not recorded; check rescript-lang.org before pinning a compiler. Which ReScript-to-JavaScript interop bindings your project needs was not recorded.
