---
schema_version: "2.0.0"
id: "tech:hack"
record_revision: 1
kind: "language"
name: "Hack"
aliases: []
summary: "Gradually typed dialect of PHP developed for HHVM providing static typing, strict mode, and tooling for large web applications."
primary_category: "foundations"
subcategory: "languages"
tags: ["typed", "cross-platform"]
maintainer: {name: "Meta", type: "company", url: "https://hacklang.org/"}
links:
  official_site: "https://hacklang.org/"
  documentation: "https://docs.hhvm.com/hack/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: null, status: "unknown", evidence_ids: ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Hack language was open-sourced by Meta in 2014 per the official Hack site; HHVM runtime terms are separate.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Language open-sourced per hacklang.org; no purchase shown for the language itself."}]}
platforms: ["linux", "macos", "cross-platform"]
languages: ["Hack", "PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hack is used at large web scale inside HHVM with gradual and strict typing modes."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You maintain large PHP web applications and want gradual static typing and HHVM performance without a rewrite."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a new non-PHP stack, or need a language unrelated to the PHP/HHVM ecosystem; PHP, TypeScript, or Python fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "PHP familiarity with strong typing and HHVM speed versus lock-in to the HHVM runtime."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:php", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hack extends PHP syntax and interoperates with PHP code under the HHVM runtime.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "HHVM executes Hack and PHP code locally; audit libraries and pins to HHVM versions before deployment."}
evidence:
  - {"id": "ev-001", "claim": "The Hack website presents Hack as a programming language for HHVM with typing features beyond PHP.", "source_url": "https://hacklang.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "HHVM Hack documentation describes Hack modes, typing, and tooling for web applications.", "source_url": "https://docs.hhvm.com/hack/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://hacklang.org/). The official Hack site states Hack was open-sourced in March 2014 and is developed in the open with HHVM.","source_url":"https://hacklang.org/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No SPDX identifier was recorded: the exact licence terms for Hack and HHVM were not verified for this record."
  - "The exact HHVM version paired with your Hack code was not recorded; check docs.hhvm.com for your release."
spec:
  paradigms: ["object-oriented", "imperative"]
  typing_discipline: "gradual"
  memory_model: "Reference-counted heap managed by the HHVM runtime"
  execution_modes: ["compiled", "interpreted"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["PHP"]
  edition_or_spec: "Strict mode"
---

# Hack

## Overview
Hack is a language for HHVM that extends PHP with gradual static typing, strict mode annotations, generics, and async support for large web applications. Code can move incrementally from dynamic PHP to checked Hack files, and the typechecker plus HHVM JIT provide much of the safety and performance story. Hack is primarily a web-backend language tied to the HHVM runtime.

## When to use
- You maintain large PHP web applications and want gradual static typing and HHVM performance without a rewrite.

## When to avoid
- You start a new non-PHP stack, or need a language unrelated to the PHP/HHVM ecosystem; PHP, TypeScript, or Python fit better.

## Installation and setup
Install HHVM with Hack support from hhvm.com for your platform, then verify:
```bash
sudo apt install -y hhvm
hhvm --php --version
# author .hack files and typecheck with hh_client
```

## Configuration and usage
A minimal strict Hack file:
```hack
<<__EntryPoint>>
async function main_async(): Awaitable<void> {
  echo "Hello from Hack\n";
}
```

## Limitations and trade-offs
- Hack is tied to HHVM; code does not run on standard Zend PHP interpreters.
- The wider ecosystem is concentrated in HHVM-based deployments rather than general PHP hosting.
- PHP familiarity with strong typing and HHVM speed versus lock-in to the HHVM runtime.

## Security and trust
- HHVM executes Hack and PHP code locally; audit libraries and pins to HHVM versions before deployment.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Hack versions track HHVM releases rather than its own semver line; exact pairing was not recorded.
- Pin HHVM and Hack typechecker versions together for reproducible builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Hack website presents Hack as a programming language for HHVM with typing features beyond PHP. | hacklang.org | 2026-12-11 |
| `ev-002` | HHVM Hack documentation describes Hack modes, typing, and tooling for web applications. | docs.hhvm.com/hack | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: the exact licence terms for Hack and HHVM were not verified for this record. The exact HHVM version paired with your Hack code was not recorded; check docs.hhvm.com for your release.
