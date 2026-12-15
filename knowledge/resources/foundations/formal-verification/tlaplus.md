---
schema_version: "2.0.0"
id: "tech:tlaplus"
record_revision: 2
kind: "language"
name: "TLA+"
aliases: ["Temporal Logic of Actions", "PlusCal"]
summary: "Formal specification language for concurrent and distributed systems, checked with the TLC model checker and documented reasoning about safety and liveness."
primary_category: "foundations"
subcategory: "formal-verification"
tags: ["typed", "open-standard", "cross-platform"]
maintainer: {"name": "TLA+ community", "type": "community", "url": "https://lamport.azurewebsites.net/tla/tla.html"}
external_ids: {"github_repo": "tlaplus/tlaplus"}
links:
  official_site: "https://lamport.azurewebsites.net/tla/tla.html"
  documentation: "https://lamport.azurewebsites.net/tla/documentation.html"
  repository: "https://github.com/tlaplus/tlaplus"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"TLA+ toolchain is MIT-licensed open-source software in the official tlaplus/tlaplus repository.","status":"unknown","evidence_ids":["ev-001","ev-006"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"MIT-licensed TLA+ tools and specifications."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["TLA+"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "TLA+ tools are maintained steadily by the community, with model checking centred on the TLC checker."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "major_minor", "latest_stable": "1.7.4", "lts": null, "tracked_majors": [{major: "1", status: "current", released_at: "2017-04-17"}]}
fit:
  use_when:
    - statement: "You design concurrent or distributed algorithms and need a model checker to explore safety and liveness before implementation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need deductive proof of program code against specifications; Dafny or a proof assistant fits better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Executable model checking of designs versus state-space limits that bound the size of checkable systems."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dafny", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Dafny verifies program code deductively, while TLA+ model-checks abstract system designs before code exists.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:java"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The TLA+ tools require Java 11+ to run."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:maven"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "When consuming the TLA+ tools as a Java dependency, periodically published Maven packages are available."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "TLC evaluates specifications locally and can consume large memory on big state spaces; run untrusted specs only in sandboxes."}
evidence:
  - {"id": "ev-001", "claim": "The tlaplus/tlaplus repository is the home of the TLA+ tools, including the TLC model checker and the SANY parser.", "source_url": "https://github.com/tlaplus/tlaplus", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The TLA+ site by Leslie Lamport presents TLA+ for specifying and reasoning about concurrent and distributed systems, with TLC model checking.", "source_url": "https://lamport.azurewebsites.net/tla/tla.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official tlaplus/tlaplus LICENSE file contains the MIT License text.", source_url: "https://raw.githubusercontent.com/tlaplus/tlaplus/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Latest stable version 1.7.4 confirmed via Official TLA+ GitHub releases: 'The Xenophanes release' (tag v1.7.4) marked Latest. The newer v1.8.0 'Clarke release' (11 Dec) and the rolling build are both labelled Pre-release on the same page. (accessed…", "source_url": "https://github.com/tlaplus/tlaplus/releases", "source_tier": "tier1_official_primary", "version_scope": "1.7.4", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official tlaplus/tlaplus releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/tlaplus/tlaplus/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/tlaplus/tlaplus). tlaplus/tlaplus LICENSE fetched via GitHub MCP is the MIT License.'
    source_url: https://github.com/tlaplus/tlaplus
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official tlaplus/tlaplus README states the TLA+ tools require Java 11+ to run."
    source_url: "https://raw.githubusercontent.com/tlaplus/tlaplus/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official tlaplus/tlaplus README states Maven packages for consuming the TLA+ tools as a Java dependency are periodically published to central.sonatype.org."
    source_url: "https://raw.githubusercontent.com/tlaplus/tlaplus/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded in this record; confirm the licence terms of your pinned TLA+ tools release."
  - "The state-space size your design specification needs TLC to explore was not recorded; large models may not finish checking."
spec:
  paradigms: ["specification", "formal-methods", "model-checking"]
  typing_discipline: "untyped, set-theoretic values over temporal logic"
  memory_model: "Mathematical values only; no runtime memory model, TLC enumerates states explicitly"
  execution_modes: ["model_checked", "interpreted"]
  standard_body: "Leslie Lamport / TLA+ community"
  package_ecosystems: []
  interop_targets: ["PlusCal"]
  edition_or_spec: null
---

# TLA+

## Overview
TLA+ is a formal specification language by Leslie Lamport for concurrent and distributed systems, based on temporal logic and set theory. Engineers write abstract specifications of algorithms and protocols, then use the TLC model checker to explore reachable states for safety violations and liveness failures at design scale. PlusCal offers a friendlier algorithmic surface that compiles to TLA+. TLA+ is used to find design bugs in distributed systems before they are implemented, notably at companies designing consensus and storage protocols.

## When to use
- You design concurrent or distributed algorithms and need a model checker to explore safety and liveness before implementation.
- Protocol and consensus design reviews where concrete counterexample traces guide redesign.

## When to avoid
- You need deductive proof of program code against specifications; Dafny or a proof assistant fits better there.
- Systems whose state space explodes beyond TLC enumeration without abstraction.

## Installation and setup
Download the TLA+ tools release for your platform from the TLA+ site or repository, then confirm TLC runs:
```bash
# Download TLA+ tools from https://lamport.azurewebsites.net/tla/tla.html
java -jar tla2tools.jar -help
```

## Configuration and usage
A minimal TLA+ specification of a counter:
```
---- MODULE Counter ----
EXTENDS Naturals
VARIABLE c
Init == c = 0
Next == c' = c + 1
====
```
Model-check it by pointing TLC at the module with a model file defining the constants and properties to check.

## Limitations and trade-offs
- TLC enumerates explicit states, so unabstracted real systems quickly exceed feasible state spaces.
- Specifications describe designs, not code; implementation fidelity still needs testing and review.
- Executable model checking of designs versus state-space limits that bound the size of checkable systems.

## Security and trust
- TLC resource use grows with state space; bound CPU and memory when running specs in CI.
- Treat downloaded specifications as untrusted input to local tooling and review tool jars before use.

## Version notes
- TLA+ tools ship major.minor releases; the exact latest stable release was not recorded.
- Pin the tools release per project, since TLC behaviour and PlusCal translation change between releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | tlaplus/tlaplus repository hosts TLA+ tools including TLC and SANY | github.com/tlaplus/tlaplus | 2026-12-11 |
| `ev-002` | TLA+ site presents TLA+ for concurrent and distributed system specification | lamport.azurewebsites.net/tla | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded in this record; confirm the licence terms of your pinned TLA+ tools release. The state-space size your design specification needs TLC to explore was not recorded; large models may not finish checking.
