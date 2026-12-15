---
schema_version: "2.0.0"
id: "tech:prolog"
record_revision: 2
kind: "language"
name: "Prolog"
aliases: []
summary: "Logic programming language expressing problems as facts and rules, searched by unification and backtracking for constraint, NLP, and expert-system tasks."
primary_category: "foundations"
subcategory: "languages"
tags: ["extensible", "cross-platform"]
maintainer: {"name": "SWI-Prolog Community", "type": "community", "url": "https://www.swi-prolog.org"}
links:
  official_site: "https://www.swi-prolog.org"
  documentation: "https://www.swi-prolog.org/pldoc/doc_for?object=manual"
  repository: "https://github.com/SWI-Prolog/swipl"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-2-Clause", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Prolog via SWI-Prolog, described on its official site as a comprehensive free Prolog environment available for download.","status":"unknown","evidence_ids":["ev-002","ev-004"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"SWI-Prolog offers free downloads from its official site."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Prolog"]
software_status:
  state: "active"
  replaced_by: null
  note: "SWI-Prolog is the dominant open implementation; licensing varies by implementation (see unknowns)."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "11.0.2", "lts": null, "tracked_majors": [{"major": "11", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You model search, inference, rule engines, parsing grammars, or constraint problems declaratively as relations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need mainstream application frameworks and hiring depth; Prolog excels at logic problems, not general web products."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Declarative relations and built-in search versus operational debugging difficulty and a niche ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python is the general-purpose default; Prolog replaces hand-written search loops with unification and backtracking for relational problems.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:erlang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Erlang targets concurrent fault-tolerant services; Prolog instead targets symbolic inference and rule-based search.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:lisp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lisp targets general symbolic programming with macros; Prolog instead provides declarative relations searched by unification and backtracking.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Treat Prolog pack/code downloads as executable code; sandbox inference over untrusted input and validate queries at boundaries."}
evidence:
  - {"id": "ev-001", "claim": "Prolog is standardized as ISO/IEC 13211; individual implementations such as SWI-Prolog and GNU Prolog carry their own licenses.", "source_url": "https://www.iso.org/standard/2920.html", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "SWI-Prolog documentation describes Prolog as a logic programming language based on facts, rules, unification, and backtracking search.", "source_url": "https://www.swi-prolog.org/pldoc/doc_for?object=manual", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 11.0.2 confirmed via Official SWI-Prolog stable download directory (bin listing): newest swipl installer series is 11.0.2 (swipl-11.0.2-* files), above 11.0.1/11.0.0 and 10.x. (accessed 2026-12-12).", "source_url": "https://www.swi-prolog.org/download/stable/bin/", "source_tier": "tier1_official_primary", "version_scope": "11.0.2", "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://www.swi-prolog.org). The SWI-Prolog homepage describes SWI-Prolog as robust, mature and free, and offers a comprehensive free Prolog environment for do…","source_url":"https://www.swi-prolog.org","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-005"
    claim: "Official SWI-Prolog license page states SWI-Prolog is covered by the Simplified BSD license (BSD-2-Clause)."
    source_url: "https://www.swi-prolog.org/license.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Prolog licensing is implementation-specific (no single SPDX for the ISO language); check SWI-Prolog or GNU Prolog terms per deployment."
  - "The exact latest stable SWI-Prolog minor release was not recorded; check swi-prolog.org/download before pinning a runtime."
spec:
  paradigms: ["logic", "declarative"]
  typing_discipline: "dynamic, unification-based; no static type system in ISO Prolog"
  memory_model: "heap-allocated terms with backtracking stacks and garbage collection in implementations"
  execution_modes: ["interpreted", "compiled_bytecode"]
  standard_body: "ISO/IEC 13211"
  package_ecosystems: ["SWI-Prolog pack registry"]
  interop_targets: ["C foreign interface", "Java via JPL (SWI)"]
  edition_or_spec: "ISO/IEC 13211-1 (current Prolog standard)"
---

# Prolog

## Overview
Prolog is a logic programming language: programs are sets of facts and rules, queries are proved by unification and backtracking, and relations run in multiple modes without rewriting search algorithms. SWI-Prolog is the most widely used open implementation, with a large library (DCG grammars, CLP constraints, HTTP server, packs). The core language is standardized as ISO/IEC 13211, although implementations diverge in libraries and extensions.

## When to use
- You model search, inference, rule engines, parsing grammars, or constraint problems declaratively as relations.
- Rule engines, natural-language grammars (DCGs), scheduling/constraint problems, and semantic-web reasoning.

## When to avoid
- You need mainstream application frameworks and hiring depth; Prolog excels at logic problems, not general web products.
- Mainstream CRUD/web applications or teams needing conventional debugging, static typing, and framework ecosystems.

## Installation and setup
Install SWI-Prolog for your OS from swi-prolog.org, then start the REPL:
```bash
swipl --version
swipl
```

## Configuration and usage
A tiny knowledge base and query (`family.pl`, then `?- parent(tom,bob).`):
```prolog
parent(tom, bob).
parent(bob, ann).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
```

## Limitations and trade-offs
- Execution order and cut (`!`) make programs operationally subtle; naive recursion can loop instead of failing.
- Dialect and library differences between SWI, GNU, Scryer, and others limit strict ISO portability.
- Declarative relations and built-in search versus operational debugging difficulty and a niche ecosystem.

## Security and trust
- Never run Prolog code/packs from untrusted sources unsandboxed; predicates can call the OS via foreign libraries.
- Validate external input before asserting it as facts; generated clauses are code, not just data.

## Version notes
- SWI-Prolog releases follow a steady minor cadence; exact latest stable minor was not recorded (see unknowns).
- Pin implementation and pack versions; library APIs (HTTP, DCG packs) move faster than the ISO core.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Prolog is standardized as ISO/IEC 13211; individual implementations such as SWI-Prolog and GNU Prolog carry their own licenses. | ISO/IEC 13211 Prolog standard (implementation licensing varies) | 2026-12-11 |
| `ev-002` | SWI-Prolog documentation describes Prolog as a logic programming language based on facts, rules, unification, and backtracking search. | SWI-Prolog manual: facts, rules, unification | 2026-12-11 |

**Unknowns:** Prolog licensing is implementation-specific (no single SPDX for the ISO language); check SWI-Prolog or GNU Prolog terms per deployment. The exact latest stable SWI-Prolog minor release was not recorded; check swi-prolog.org/download before pinning a runtime.
