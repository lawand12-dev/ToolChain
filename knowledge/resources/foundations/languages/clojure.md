---
schema_version: "2.0.0"
id: "tech:clojure"
record_revision: 2
kind: "language"
name: "Clojure"
aliases: []
summary: "Dynamic Lisp on the JVM (also CLR and JavaScript dialects) with immutable data structures and homoiconic code for concurrent data-oriented systems."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "java", "cross-platform", "runtime", "extensible"]
maintainer: {"name": "Clojure Community (Cognitect)", "type": "community", "url": "https://clojure.org"}
external_ids: {"github_repo": "clojure/clojure"}
links:
  official_site: "https://clojure.org"
  documentation: "https://clojure.org/guides/getting_started"
  repository: "https://github.com/clojure/clojure"
  changelog: "https://github.com/clojure/clojure/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "EPL-1.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "EPL-1.0 licensed open-source software (Clojure).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Clojure", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs on JVM (also .NET via ClojureCLR and JS via ClojureScript); deps.edn/tools.deps manage dependencies."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.12.8", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build data-oriented JVM services where immutable persistent collections, REPL-driven development, and Java interop help."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need static type guarantees or mainstream hiring depth; Clojure is dynamic and its community is smaller."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Concise immutable functional design and host interop versus dynamic typing, JVM startup, and a smaller ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:scala", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Scala is the statically typed functional language on the JVM; Clojure trades static types for Lisp homoiconicity and simpler concurrency.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:kotlin", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kotlin is the mainstream statically typed JVM language; Clojure offers dynamic functional Lisp with persistent collections instead.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:java", relation: "requires", source_version_range: null, target_version_range: null, conditions: "The Clojure installation guide lists Java as a prerequisite for installation.", status: "verified", evidence_ids: ["ev-004"]}
security: {"execution_model": "local_code", "osv_ecosystem": "Maven", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Audit Maven/deps.edn dependencies as build-time code; pin versions in deps.edn for reproducible builds."}
evidence:
  - {id: "ev-001", claim: "The clojure/clojure repository epl-v10.html is the Eclipse Public License 1.0 text under which Clojure is distributed.", source_url: "https://github.com/clojure/clojure/blob/master/epl-v10.html", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Official Clojure guides describe Clojure as a dynamic, functional Lisp dialect running on the JVM focused on immutable data and concurrency.", "source_url": "https://clojure.org/guides/getting_started", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.12.8 confirmed via Official Clojure downloads page: 'Stable Release: 1.12.8 (Dec 2, 2026)'; 1.13.0-alpha12 is Development Release. (accessed 2026-12-12).", "source_url": "https://clojure.org/releases/downloads", "source_tier": "tier1_official_primary", "version_scope": "1.12.8", "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official Clojure installation guide lists Prerequisites: Java for installing Clojure.", source_url: "https://clojure.org/guides/install_clojure", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "The exact latest stable Clojure minor release was not recorded; check clojure.org/releases before pinning a runtime."
spec:
  paradigms: ["functional", "lisp", "imperative"]
  typing_discipline: "dynamic, duck-typed with optional spec/typing tools"
  memory_model: "immutable persistent collections on a tracing garbage-collected host (JVM/CLR/JS)"
  execution_modes: ["jit_jvm", "interpreted_repl"]
  standard_body: "Clojure Community"
  package_ecosystems: ["Maven Central via tools.deps"]
  interop_targets: ["Java libraries (JVM)", ".NET (CLR)", "JavaScript (ClojureScript)"]
  edition_or_spec: "Clojure 1.x language reference (current)"
---

# Clojure

## Overview
Clojure is a dynamic Lisp dialect running primarily on the JVM (with ClojureCLR for .NET and ClojureScript for JavaScript). It emphasizes immutable persistent data structures, functional composition, software transactional memory/atoms for concurrency, and homoiconic reader macros. Host interop is first-class: Java libraries are callable directly, and tools.deps/deps.edn replace Maven/Leiningen for most projects.

## When to use
- You build data-oriented JVM services where immutable persistent collections, REPL-driven development, and Java interop help.
- Data pipelines, event-sourced services, and REPL-driven JVM backends where interchange of immutable data dominates.

## When to avoid
- You need static type guarantees or mainstream hiring depth; Clojure is dynamic and its community is smaller.
- Codebases needing compile-time type safety as a hard guarantee or the largest JVM hiring pool (Java/Kotlin).

## Installation and setup
Install the Clojure CLI (includes tools.deps) with the official instructions, then verify:
```bash
clojure --version
clojure -Sdescribe
```

## Configuration and usage
A minimal program (`hello.clj`), run with `clojure -M hello.clj`:
```clojure
(println "Hello from Clojure")
```

## Limitations and trade-offs
- Dynamic typing shifts many errors to runtime; spec and tests must carry the contract burden.
- JVM cold start and the smaller library ecosystem versus Java/Kotlin; JS/.NET ports trail the JVM edition.
- Concise immutable functional design and host interop versus dynamic typing, JVM startup, and a smaller ecosystem.

## Security and trust
- Interop calls into Java run with full host privileges; treat classpath jars like any JVM dependency and scan them in CI.
- Pin dependencies in deps.edn (SHA/checksums) and use `-Sdeps` overlays deliberately, not ad hoc in scripts.

## Version notes
- Clojure releases are infrequent minor bumps on the host runtimes; exact latest minor was not recorded (see unknowns).
- Check host JDK compatibility (and ClojureScript/CLR ports separately) before upgrading the runtime in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The clojure/clojure repository LICENSE states Clojure is distributed under the Eclipse Public License 1.0. | Clojure distributed under Eclipse Public License 1.0 | 2026-12-11 |
| `ev-002` | Official Clojure guides describe Clojure as a dynamic, functional Lisp dialect running on the JVM focused on immutable data and concurrency. | clojure.org getting-started guides | 2026-12-11 |

**Unknowns:** The exact latest stable Clojure minor release was not recorded; check clojure.org/releases before pinning a runtime.
