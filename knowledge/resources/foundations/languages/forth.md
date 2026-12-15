---
schema_version: "2.0.0"
id: "tech:forth"
record_revision: 2
kind: "language"
name: "Forth"
aliases: []
summary: "Extensible stack-based concatenative language compiled interactively word by word for small systems, embedded control, and DSLs."
primary_category: "foundations"
subcategory: "languages"
tags: [systems-programming, cross-platform, extensible, runtime]
maintainer: {"name": "Gforth team (GNU Project)", "type": "community", "url": "https://www.gnu.org/software/gforth/"}
links:
  official_site: "https://www.gnu.org/software/gforth/"
  documentation: "https://www.gnu.org/software/gforth/manual/"
  repository: "https://git.savannah.gnu.org/cgit/gforth.git/"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-or-later", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Gforth, the GNU Project Forth implementation, is GPLv3 free software distributed from GNU mirrors.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"GPLv3 licensed implementation with source distributions on GNU mirrors."}]}
platforms: [linux, macos, windows, cross-platform]
languages: ["Forth"]
software_status:
  state: "active"
  replaced_by: null
  note: "ANS Forth standardised the language; Gforth is the living open implementation."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build tiny embedded controllers, interpreters, or domain DSLs where interactive incremental compilation on the target matters."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need structured large applications, static typing, or mainstream hiring; conventional languages structure better at scale."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Interactive extensibility and tiny footprint versus stack-effect opacity and a niche hiring pool at application scale."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C is the conventional compiled systems language where Forth would be the interactive stack-based choice.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:lua", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lua is the mainstream embeddable scripting language; Forth embeds a whole interactive compiler instead.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:assembly", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Assembly is the lower-level alternative where Forth would provide an interactive stack-based compiler on the target.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "The GNU Project presents Gforth as a free implementation of Forth, while other Forth implementations are independent or commercial, so licensing varies by implementation.", "source_url": "https://www.gnu.org/software/gforth/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Gforth manual describes Forth as a stack-based language compiled interactively, with ANS Forth compliance in Gforth.", "source_url": "https://www.gnu.org/software/gforth/manual/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://www.gnu.org/software/gforth/). The Gforth page describes Gforth as the GNU Project Forth implementation, lists Free among its design goals, and records…","source_url":"https://www.gnu.org/software/gforth/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-004"
    claim: "The official GNU mirror distributes the Gforth 0.7.3 source tarball, the GNU Project's free-software Forth implementation."
    source_url: "https://ftp.gnu.org/gnu/gforth/gforth-0.7.3.tar.gz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded: Gforth is free software while other Forth implementations differ."
  - "The exact latest stable Gforth minor was not recorded; check gnu.org/software/gforth before pinning."
spec:
  paradigms: ["concatenative", "stack-based", "imperative", "extensible"]
  typing_discipline: "untyped; stack effects are a naming convention"
  memory_model: "Explicit data and return stacks; heap via ALLOCATE/ALLOT words"
  execution_modes: ["interpreted", "compiled_to_native", "interactive"]
  standard_body: "ANS Forth / ISO/IEC 15145"
  package_ecosystems: []
  interop_targets: ["C libraries (Gforth FFI)"]
  edition_or_spec: "ANS Forth (X3.215-1994)"
---

# Forth

## Overview
Forth programs are sequences of words executed against explicit data and return stacks; colon definitions compile new words incrementally, even on the target device. Because the compiler is part of the runtime, you extend the language itself while prototyping, which suits embedded control, boot monitors, and small interpreters. ANS Forth standardised the core word set, and Gforth is the reference open implementation.

## When to use
- You build tiny embedded controllers, interpreters, or domain DSLs where interactive incremental compilation on the target matters.
- Embedded controllers, boot firmware, interactive hardware bring-up, and extensible interpreters/DSLs.

## When to avoid
- You need structured large applications, static typing, or mainstream hiring; conventional languages structure better at scale.
- Large structured applications needing static types, rich libraries, and mainstream team hiring.

## Installation and setup
Install Gforth from your distribution:
```bash
sudo apt install -y gforth
gforth --version
```

## Configuration and usage
Define a word and run it interactively (`gforth` reads from stdin here):
```forth
: SQUARE DUP * ;
5 SQUARE .
```

## Limitations and trade-offs
- Stack effects are conventions, not checked types, so large definitions become hard to reason about.
- The ecosystem and hiring pool are niche outside embedded and interpreter niches.
- Interactive extensibility and tiny footprint versus stack-effect opacity and a niche hiring pool at application scale.

## Security and trust
- Forth compiles and executes interactively with full host privileges; never evaluate untrusted definitions.
- Audit FFI calls into C libraries in embedded builds.

## Version notes
- Forth dialects follow the ANS word set; pin the implementation (Gforth) and word-set level.
- Newer standards (Forth 2012) add words unevenly across implementations; test on the target.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GNU Project presents Gforth as a free implementation of Forth, while other Forth implementations are independent or commercial, so licensing varies by implementation. | www.gnu.org/software/gforth/ | 2026-12-11 |
| `ev-002` | The Gforth manual describes Forth as a stack-based language compiled interactively, with ANS Forth compliance in Gforth. | www.gnu.org/software/gforth/manual/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Gforth is free software while other Forth implementations differ. The exact latest stable Gforth minor was not recorded; check gnu.org/software/gforth before pinning.
