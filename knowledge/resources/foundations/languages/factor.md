---
schema_version: "2.0.0"
id: "tech:factor"
record_revision: 2
kind: "language"
name: "Factor"
aliases: []
summary: "Concatenative stack-based programming language with an interactive listener, compiling to native code and embedding C libraries through its FFI."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "extensible", "cross-platform", "runtime"]
maintainer: {"name": "Factor community", "type": "community", "url": "https://factorcode.org/"}
external_ids: {"github_repo": "factor/factor"}
links:
  official_site: "https://factorcode.org/"
  documentation: "https://docs.factorcode.org/"
  repository: "https://github.com/factor/factor"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source language implementation.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Factor", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Factor continues to release new versions; the ecosystem remains a focused community project."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "unversioned", "latest_stable": "0.102", "lts": null, "tracked_majors": [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You build tools or prototypes in a concatenative, stack-based style and value an interactive listener with instant feedback."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mainstream hiring pool or large framework ecosystem; mainstream languages win there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Interactive concatenative expressiveness versus a niche language and small library ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lisp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Factor and Lisp dialects both favour homoiconic, interactive, extensible styles, with Factor using a stack instead of S-expressions.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Factor calls C libraries through its FFI and compiles programs to native code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:forth", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Factor and Forth are both concatenative stack-based languages with interactive development environments.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Interactive listeners execute local code; review vocabularies before loading them into a long-lived image."}
evidence:
  - {"id": "ev-001", "claim": "The factor/factor repository LICENSE states Factor is distributed under the BSD license.", "source_url": "https://github.com/factor/factor", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Factor website describes Factor as a concatenative, stack-based programming language with interactive development.", "source_url": "https://factorcode.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official factor/factor release 0.102 publishes Factor 0.102."
    source_url: "https://github.com/factor/factor/releases/tag/0.102"
    source_tier: "tier1_official_primary"
    version_scope: "0.102"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Factor release number was not recorded; check factorcode.org before pinning a download."
  - "Which C libraries your program needs through the FFI was not recorded."
spec:
  paradigms: ["concatenative", "stack-based", "functional", "object-oriented"]
  typing_discipline: "dynamic"
  memory_model: "Garbage-collected heap; quotations are first-class code sequences"
  execution_modes: ["interpreted", "compiled", "interactive_listener"]
  standard_body: null
  package_ecosystems: ["Factor vocabularies"]
  interop_targets: ["C"]
  edition_or_spec: null
---

# Factor

## Overview
Factor is a concatenative programming language: programs are sequences of words composed on a stack, quotations are first-class values, and a live listener lets you evaluate, inspect, and redefine words interactively. The implementation compiles Factor to native machine code, provides an object system, and calls C libraries through an FFI. It suits prototypes, small tools, and experimentation with stack-based abstraction.

## When to use
- You build tools or prototypes in a concatenative, stack-based style and value an interactive listener with instant feedback.
- Interactive prototypes and small tools where concatenative composition and live redefinition speed iteration.

## When to avoid
- You need a mainstream hiring pool or large framework ecosystem; mainstream languages win there.
- Mainstream products needing large teams, conventional frameworks, and an easy hiring pool.

## Installation and setup
Download a release tarball from factorcode.org, unpack it, and start the listener:
```bash
tar xzf factor-linux-x86-64.tar.gz
cd factor
./factor --version
```

## Configuration and usage
Evaluate words in the listener (quotation brackets group words):
```factor
IN: scratchpad
"Hello from Factor" print
{ 1 2 3 } [ + ] map sum print
```

## Limitations and trade-offs
- The stack-based style has a real learning curve and transfers poorly to resumés listing mainstream languages.
- Vocabulary libraries are far smaller than Python or JavaScript ecosystems; many components are do-it-yourself.
- Interactive concatenative expressiveness versus a niche language and small library ecosystem.

## Security and trust
- Loading a vocabulary is code execution; inspect third-party words before adding them to a long-lived listener session.
- Pin the Factor release used to build native images so deployed binaries match your tested listener behaviour.

## Version notes
- Factor releases carry plain version numbers and development builds; exact latest release was not recorded.
- Words and libraries can change between releases; keep a pinned release for reproducible builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The factor/factor repository LICENSE states Factor is distributed under the BSD license. | github.com/factor/factor | 2026-12-11 |
| `ev-002` | The Factor website describes Factor as a concatenative, stack-based programming language with interactive development. | factorcode.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable Factor release number was not recorded; check factorcode.org before pinning a download. Which C libraries your program needs through the FFI was not recorded.
