---
schema_version: "2.0.0"
id: "tech:racket"
record_revision: 2
kind: "language"
name: "Racket"
aliases: []
summary: "Lisp-family language and platform for macros, DSLs, and language-oriented programming, with Typed Racket gradual typing and a large package catalogue."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "extensible", "cross-platform", "runtime"]
maintainer: {"name": "Racket Community", "type": "community", "url": "https://racket-lang.org"}
external_ids: {"github_repo": "racket/racket"}
links:
  official_site: "https://racket-lang.org"
  documentation: "https://docs.racket-lang.org/"
  repository: "https://github.com/racket/racket"
  changelog: "https://github.com/racket/racket/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT licensed open-source software (Racket).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Racket"]
software_status:
  state: "active"
  replaced_by: null
  note: "DrRacket IDE and raco/package manager included; Typed Racket adds optional static types."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "9.3", "lts": null, "tracked_majors": [{major: "8", status: "unknown", released_at: "2021-04-07"}, {major: "9", status: "current", released_at: "2025-11-23"}]}
fit:
  use_when:
    - statement: "You build DSLs, teaching tools, compilers, or macro-heavy abstractions where homoiconicity and hygienic macros pay off."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need mainstream web/mobile frameworks and hiring depth; Racket shines in language tooling, not product stacks."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Unmatched macro/DSL power and a batteries-included IDE versus a niche ecosystem and parenthesis-heavy codebase."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lua", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lua is a small embeddable scripting language; Racket instead targets full language-oriented programming with macros and Typed Racket.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python is the mainstream scripting choice; Racket trades its ecosystem for hygienic macros and DSL construction tools.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:clojure"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Racket and Clojure are both Lisp-family languages; Racket is a language-oriented platform with hygienic macros while Clojure targets the JVM with persistent data structures."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Racket packages (`raco pkg install`) run install-time code; review packages and pin versions in CI."}
evidence:
  - {"id": "ev-001", "claim": "The racket/racket repository LICENSE states Racket is distributed under the MIT License.", "source_url": "https://github.com/racket/racket/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Racket documentation describes Racket as a language-oriented programming platform based on Lisp/Scheme with macro systems.", "source_url": "https://docs.racket-lang.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 9.3 confirmed via Official Racket download page: 'Version 9.3 (August 2026)' with racket-9.3 installers. (accessed 2026-12-12).", "source_url": "https://download.racket-lang.org/", "source_tier": "tier1_official_primary", "version_scope": "9.3", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official racket/racket releases page publishes the Racket release history used for tracked majors."
    source_url: "https://github.com/racket/racket/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Clojure site describes Clojure as a dynamic functional Lisp dialect on the JVM."
    source_url: "https://clojure.org/about/rationale"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Racket minor release was not recorded; check download.racket-lang.org before pinning a toolchain."
spec:
  paradigms: ["functional", "imperative", "object-oriented", "macro-oriented"]
  typing_discipline: "dynamic; optional static types in Typed Racket (gradual)"
  memory_model: "tracing garbage collection with immutable data where chosen"
  execution_modes: ["bytecode_jit", "interpreted"]
  standard_body: "Racket Community"
  package_ecosystems: ["Racket Package Catalog"]
  interop_targets: ["C via FFI", "JavaScript via compiled modules"]
  edition_or_spec: "Racket 8.x reference manual (current)"
---

# Racket

## Overview
Racket is a Lisp/Scheme-family language platform built for language-oriented programming: hygienic macros, `#lang` readers that define new languages, and lazy/contracted sublanguages. It ships the DrRacket IDE, the `raco` tool, Typed Racket for gradual static typing, and a large package catalogue. Racket powers teaching languages, compiler courses, and DSL implementations like Scribble and `#lang` extensions.

## When to use
- You build DSLs, teaching tools, compilers, or macro-heavy abstractions where homoiconicity and hygienic macros pay off.
- DSL and language implementation, university compilers courses, and macro libraries where other languages fight the abstraction.

## When to avoid
- You need mainstream web/mobile frameworks and hiring depth; Racket shines in language tooling, not product stacks.
- General web/mobile products needing mainstream frameworks, hiring, and third-party integrations.

## Installation and setup
Download the official installer for your OS, or install via your package manager, then verify:
```bash
# installer from download.racket-lang.org, then:
racket --version
raco --version
```

## Configuration and usage
A minimal Racket program (`hello.rkt`), run with `racket hello.rkt`:
```racket
#lang racket
(displayln "Hello from Racket")
```

## Limitations and trade-offs
- Macro-heavy code can be powerful but hard to read for developers new to Lisp or reader extensions.
- Ecosystem depth in web, data, and ML lags Python/TypeScript, and hiring is specialized.
- Unmatched macro/DSL power and a batteries-included IDE versus a niche ecosystem and parenthesis-heavy codebase.

## Security and trust
- Review Racket packages before install; package code and macro expansions execute with your toolchain's privileges at build time.
- Pin the Racket version and package collection snapshot in CI so macro expansions are reproducible.

## Version notes
- Racket releases follow a steady major.minor cadence; exact latest stable minor was not recorded (see unknowns).
- Typed Racket compatibility spans versions differently than untyped code; check migration notes when upgrading majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The racket/racket repository LICENSE states Racket is distributed under the MIT License. | Racket distributed under the MIT License | 2026-12-11 |
| `ev-002` | Official Racket documentation describes Racket as a language-oriented programming platform based on Lisp/Scheme with macro systems. | docs.racket-lang.org reference manual | 2026-12-11 |

**Unknowns:** The exact latest stable Racket minor release was not recorded; check download.racket-lang.org before pinning a toolchain.
