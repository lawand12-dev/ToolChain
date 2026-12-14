---
schema_version: "2.0.0"
id: "tech:lisp"
record_revision: 1
kind: "language"
name: "Common Lisp"
aliases: []
summary: "Homoiconic Lisp dialect standardised by ANSI with powerful macros and dynamic updating, used for symbolic AI, DSLs, and large systems."
primary_category: "foundations"
subcategory: "languages"
tags: [extensible, runtime, cross-platform, debugging]
maintainer: {"name": "SBCL community (reference open implementation)", "type": "community", "url": "https://www.sbcl.org/"}
external_ids: {"github_repo": "sbcl/sbcl"}
links:
  official_site: "https://common-lisp.net/"
  documentation: "https://www.sbcl.org/"
  repository: "https://github.com/sbcl/sbcl"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Common Lisp via SBCL, the canonical free implementation: SBCL is free software under public-domain/BSD-style terms per its COPYING file.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"SBCL COPYING describes free software with no warranty under BSD-style conditions."}]}
platforms: [linux, macos, windows, cross-platform]
languages: ["Common Lisp"]
software_status:
  state: "active"
  replaced_by: null
  note: "ANSI-standardised; living implementations include SBCL, ECL, and commercial systems."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You build symbolic systems, compilers, or DSLs where homoiconicity, macros, and live redefinition pay for the learning curve."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need mainstream hiring, web frameworks, and static type guarantees; conventional stacks win there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unmatched metaprogramming and live-system power versus dynamic typing discipline and a niche ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:racket", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Racket is the Scheme-family language with a richer teaching/library ecosystem for Lisp-style programming.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:clojure", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Clojure is the modern JVM-hosted Lisp with immutable data and mainstream interop.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "SBCL presents itself as an ANSI Common Lisp implementation distributed largely in the public domain, while other Common Lisp implementations are commercial, so licensing varies.", "source_url": "https://www.sbcl.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Common-Lisp.net describes Common Lisp as a standardised, multi-paradigm Lisp for symbolic and general-purpose programming, and SBCL as a high-performance compiler.", "source_url": "https://common-lisp.net/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/sbcl/sbcl). sbcl/sbcl COPYING states Steel Bank Common Lisp is free software derived from public-domain CMUCL under BSD-style conditions.","source_url":"https://github.com/sbcl/sbcl","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No single SPDX identifier was recorded: SBCL is public-domain based while other implementations are commercial."
  - "The exact latest stable SBCL release was not recorded; check sbcl.org before pinning."
spec:
  paradigms: ["functional", "multi-paradigm", "homoiconic", "reflective"]
  typing_discipline: "dynamic with optional declarations and type hints"
  memory_model: "Garbage-collected heap; manual resource control is implementation-specific"
  execution_modes: ["ahead_of_time_native", "interpreted", "interactive"]
  standard_body: "ANSI X3.226-1994"
  package_ecosystems: ["Quicklisp"]
  interop_targets: ["C via CFFI"]
  edition_or_spec: "ANSI Common Lisp (1994)"
---

# Common Lisp

## Overview
Common Lisp is the ANSI-standardised Lisp: one uniform syntax for code and data, first-class functions, condition-restart error handling, a powerful object system (CLOS), and a macro system that lets libraries extend the language. Systems are developed live in a running image and compiled by implementations such as SBCL to fast native code. It remains the language of choice for symbolic AI, theorem provers, and language-building research.

## When to use
- You build symbolic systems, compilers, or DSLs where homoiconicity, macros, and live redefinition pay for the learning curve.
- Symbolic AI and expert systems, theorem proving, compilers/DSL builders, and large exploratory systems.

## When to avoid
- You need mainstream hiring, web frameworks, and static type guarantees; conventional stacks win there.
- Mainstream web/mobile products needing large hiring pools and statically checked mainstream frameworks.

## Installation and setup
Install SBCL, the reference open-source Common Lisp compiler, from your distribution:
```bash
sudo apt install -y sbcl
sbcl --version
```

## Configuration and usage
Run a small SBCL script (`sbcl --script hello.lisp`):
```common-lisp
(format t "Hello from Common Lisp~%")
(defun square (x) (* x x))
(format t "~D~%" (square 5))
```

## Limitations and trade-offs
- Optional static checking means type errors surface at runtime unless declarations are maintained.
- The library ecosystem is smaller than mainstream languages, though Quicklisp covers common needs.
- Unmatched metaprogramming and live-system power versus dynamic typing discipline and a niche ecosystem.

## Security and trust
- SBCL compiles and loads code with host privileges; audit Quicklisp systems before loading them.
- Live images accumulate state; keep production builds reproducible from source.

## Version notes
- Pin the SBCL release; Common Lisp itself is fixed by the 1994 ANSI standard.
- Compiler optimisation settings (speed/space/debug declarations) materially change performance.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SBCL presents itself as an ANSI Common Lisp implementation distributed largely in the public domain, while other Common Lisp implementations are commercial, so licensing varies. | www.sbcl.org/ | 2026-12-11 |
| `ev-002` | Common-Lisp.net describes Common Lisp as a standardised, multi-paradigm Lisp for symbolic and general-purpose programming, and SBCL as a high-performance compiler. | common-lisp.net/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: SBCL is public-domain based while other implementations are commercial. The exact latest stable SBCL release was not recorded; check sbcl.org before pinning.
