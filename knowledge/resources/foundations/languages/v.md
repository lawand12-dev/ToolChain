---
schema_version: "2.0.0"
id: "tech:v"
record_revision: 2
kind: "language"
name: "V"
aliases: []
summary: "Compiled, statically typed programming language emphasising simplicity, safety, and fast compilation for general application development."
primary_category: "foundations"
subcategory: "languages"
tags: ["compiler", "memory-safe", "systems-programming", "cross-platform"]
maintainer: {name: "V team", type: "community", url: "https://vlang.io/"}
external_ids: {github_repo: "vlang/v"}
links:
  official_site: "https://vlang.io/"
  documentation: "https://vlang.io/docs"
  repository: "https://github.com/vlang/v"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {"model":"open_source_free","summary":"V language and compiler are MIT-licensed open-source software in vlang/v.","status":"unknown","evidence_ids":["ev-001","ev-006"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"MIT-licensed language implementation."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["V", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "V is actively developed with a rapidly evolving standard library and toolchain."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "weekly.2026.50", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-06-29"}]}
fit:
  use_when:
    - statement: "You want a simple compiled language with fast builds, immutable-by-default data, and C interop for tools and services."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mature ecosystem, long-term stability guarantees, or a large hiring pool; Go or Rust are safer today."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simplicity and fast compilation versus a younger ecosystem and fast-moving language design."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:go", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "V targets simple, compiled general-purpose development much like Go, with a smaller ecosystem.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rust", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are statically typed compiled languages, but V favours simplicity over Rust's borrow checker.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:c"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "V can call C code and can emit C, per the official V site."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "V compiles to native code (and can emit C); treat fetched modules and generated C as native-code risk."}
evidence:
  - {"id": "ev-001", "claim": "The V website describes V as a compiled programming language for maintaining software with simplicity and safety goals.", "source_url": "https://vlang.io/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The vlang/v repository presents the V compiler, standard library, and VPM package tooling.", "source_url": "https://github.com/vlang/v", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official vlang/v LICENSE file contains the MIT License text.", source_url: "https://raw.githubusercontent.com/vlang/v/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version weekly.2026.50 confirmed via Official V GitHub releases: 'weekly.2026.50' marked Latest (not flagged Pre-release), above the numbered monthly releases. (accessed 2026-12-12).", "source_url": "https://github.com/vlang/v/releases", "source_tier": "tier1_official_primary", "version_scope": "weekly.2026.50", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official vlang/v releases page publishes weekly V releases used for tracked versions."
    source_url: "https://github.com/vlang/v/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/vlang/v). vlang/v LICENSE fetched via GitHub MCP is the MIT License.'
    source_url: https://github.com/vlang/v
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official V site states V can call C code and that emitting C will always be an option."
    source_url: "https://vlang.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: the exact licence terms for V were not verified for this record."
  - "The exact latest stable V release was not recorded; check vlang.io before pinning a toolchain."
spec:
  paradigms: ["imperative", "functional"]
  typing_discipline: "static"
  memory_model: "Reference counting with immutable data by default and no garbage collector"
  execution_modes: ["compiled"]
  standard_body: null
  package_ecosystems: ["vpm"]
  interop_targets: ["C"]
  edition_or_spec: null
---

# V

## Overview
V is a compiled, statically typed language that aims for simplicity, safety, and fast compilation. It transpiles to C as an intermediate step, uses reference counting instead of a garbage collector, and makes immutability and explicit error handling the default. V ships its own package manager (vpm) and standard library for CLI tools, services, and small applications.

## When to use
- You want a simple compiled language with fast builds, immutable-by-default data, and C interop for tools and services.

## When to avoid
- You need a mature ecosystem, long-term stability guarantees, or a large hiring pool; Go or Rust are safer today.

## Installation and setup
Install V from vlang.io or build it from the vlang/v repository, then verify:
```bash
curl -fsSL https://vlang.io/install.sh | bash
v version
v run hello.v
```

## Configuration and usage
A minimal V program:
```v
fn main() {
	println('Hello from V')
}
```

## Limitations and trade-offs
- The ecosystem, libraries, and production track record are smaller than Go or Rust.
- Language and standard library details still change between releases.
- Simplicity and fast compilation versus a younger ecosystem and fast-moving language design.

## Security and trust
- V compiles to native code (and can emit C); treat fetched modules and generated C as native-code risk.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- V releases frequently; exact latest stable minor was not recorded.
- Pin the V toolchain version for a project, since the standard library evolves quickly.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The V website describes V as a compiled programming language for maintaining software with simplicity and safety goals. | vlang.io | 2026-12-11 |
| `ev-002` | The vlang/v repository presents the V compiler, standard library, and VPM package tooling. | github.com/vlang/v | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: the exact licence terms for V were not verified for this record. The exact latest stable V release was not recorded; check vlang.io before pinning a toolchain.
