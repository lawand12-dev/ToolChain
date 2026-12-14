---
schema_version: "2.0.0"
id: "tech:scheme"
record_revision: 1
kind: "language"
name: "Scheme"
aliases: []
summary: "Dialect of Lisp centred on a minimal core, lexical scope, and first-class procedures, specified by RnRS reports for teaching, interpreters, and embedded DSLs."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-standard", "extensible", "runtime", "cross-platform"]
maintainer: {"name": "Scheme community", "type": "community", "url": "https://schemers.org/"}
links:
  official_site: "https://schemers.org/"
  documentation: "https://r7rs.org/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Scheme standards (RnRS reports) are published openly and flagship implementations listed by schemers.org include GNU Guile and MIT/GNU Scheme.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Published Scheme reports plus free-software implementations listed on schemers.org."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Scheme"]
software_status:
  state: "active"
  replaced_by: null
  note: "Living implementations include Guile, Racket (a Scheme descendant), Chicken, and Chez Scheme; no single product owns the language."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You teach programming, build interpreters or DSLs, or embed a small Lisp core where hygiene and continuations matter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mainstream application language with a large hiring pool and batteries-included frameworks; choose a mainstream language instead."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimal portable core and powerful abstraction versus implementation divergence and a small hiring pool."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:racket", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Racket grew out of Scheme but is its own full language platform with a different ecosystem.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:lisp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Common Lisp and Scheme are the two major Lisp traditions; Scheme favours a small core and lexical scope.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Interpreters execute local code; review third-party libraries before loading them into an interpreter or embedded host."}
evidence:
  - {"id": "ev-001", "claim": "Use of Scheme across many independent implementations at schemers.org shows Scheme is a family of implementations with differing licences, not one product.", "source_url": "https://schemers.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The R7RS site presents the Revised7 Report on Scheme as the current small-language definition of Scheme.", "source_url": "https://r7rs.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://schemers.org/). Schemers.org links the Revised Report standards and lists implementations including GNU Guile (main Scheme implementation of the GNU pr…","source_url":"https://schemers.org/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No single SPDX identifier was recorded: licensing varies between Scheme implementations such as Guile, Chicken, and Chez Scheme."
  - "Which Scheme report (R5RS, R6RS, or R7RS) your chosen implementation conforms to was not recorded."
spec:
  paradigms: ["functional", "procedural"]
  typing_discipline: "dynamic"
  memory_model: "Garbage-collected heap, lexical closures, and first-class continuations"
  execution_modes: ["interpreted", "compiled"]
  standard_body: "RnRS Steering Committee"
  package_ecosystems: []
  interop_targets: ["C"]
  edition_or_spec: "R7RS (small)"
---

# Scheme

## Overview
Scheme is a dialect of Lisp built around a deliberately small core language: everything is an expression, procedures are first-class, lexical scoping is the rule, and powerful abstraction tools such as hygienic macros and continuations come from few primitives. The RnRS reports (R5RS, R6RS, R7RS) define the language, while implementations such as Guile, Chicken, Chez Scheme, and Racket's descendants supply the practical systems. Scheme is used for teaching programming, building interpreters and DSLs, and embedding a small language core in larger applications.

## When to use
- You teach programming, build interpreters or DSLs, or embed a small Lisp core where hygiene and continuations matter.
- Teaching programming, interpreter and DSL construction, and embedded extension languages where a minimal core matters.

## When to avoid
- You need a mainstream application language with a large hiring pool and batteries-included frameworks; choose a mainstream language instead.
- Production products needing large hiring pools, mobile/web frameworks, and uniform libraries across vendors.

## Installation and setup
Install a Scheme implementation from your distribution (Guile shown as the example implementation):
```bash
sudo apt install -y guile-3.0
guile --version
```

## Configuration and usage
Run a first Scheme expression (display writes to standard output):
```scheme
(define (greet name)
  (display "Hello, ")
  (display name)
  (newline))

(greet "Scheme")
```

## Limitations and trade-offs
- Implementations diverge beyond the standard reports, so code using libraries rarely ports unchanged between them.
- The small standard library means real programs assemble their own HTTP, JSON, and testing stacks per implementation.
- Minimal portable core and powerful abstraction versus implementation divergence and a small hiring pool.

## Security and trust
- Treat downloaded libraries and scripts as code execution; load only code you have reviewed into a trusted interpreter.
- For long-lived embedded hosts, pin the exact implementation and version rather than assuming report-level portability.

## Version notes
- Scheme as a language is unversioned; pin the RnRS report and the implementation release you actually use.
- R7RS added libraries and records to the small language; check conformance before relying on R6RS-only features.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Use of Scheme across many independent implementations at schemers.org shows Scheme is a family of implementations with differing licences, not one product. | schemers.org/ | 2026-12-11 |
| `ev-002` | The R7RS site presents the Revised7 Report on Scheme as the current small-language definition of Scheme. | r7rs.org/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: licensing varies between Scheme implementations such as Guile, Chicken, and Chez Scheme. Which Scheme report (R5RS, R6RS, or R7RS) your chosen implementation conforms to was not recorded.
