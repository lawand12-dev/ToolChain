---
schema_version: "2.0.0"
id: "tech:smalltalk"
record_revision: 2
kind: "language"
name: "Smalltalk"
aliases: []
summary: "Pure object-oriented language built on message passing to objects, with live image-based environments used for GUIs, simulation, and rapid prototyping."
primary_category: "foundations"
subcategory: "languages"
tags: [runtime, extensible, debugging, cross-platform]
maintainer: {"name": "Pharo/GNU Smalltalk community", "type": "community", "url": "https://pharo.org/"}
external_ids: {"github_repo": "pharo-project/pharo"}
links:
  official_site: "https://pharo.org/"
  documentation: "https://pharo.org/documentation"
  repository: "https://github.com/pharo-project/pharo"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Smalltalk via Pharo, the MIT-licensed open-source Smalltalk environment in pharo-project/pharo.","status":"unknown","evidence_ids":["ev-001","ev-005"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"MIT-licensed Pharo platform."}]}
platforms: [linux, macos, windows, cross-platform]
languages: ["Smalltalk"]
software_status:
  state: "active"
  replaced_by: null
  note: "Living implementations include Pharo and Squeak; no single governing body owns the language."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: "14.0.0", lts: null, tracked_majors: [{major: "14", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You prototype GUIs, simulations, or live-programming tools where an inspectable object image and immediate feedback speed iteration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a mainstream product needing a large hiring pool and conventional web/mobile frameworks; mainstream languages win there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Live object image and message-passing simplicity versus dialect fragmentation and a small hiring pool."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:objective-c", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Objective-C borrowed Smalltalk-style messaging for its runtime object model.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ruby", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Ruby is a pure object-oriented language influenced by Smalltalk, with text-file source instead of an image.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:java", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are object-oriented programming languages; Smalltalk uses live image-based messaging while Java uses compiled classes on the JVM.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "Pharo Consortium states the licence of Pharo is MIT with some original parts under Apache, showing Smalltalk implementations carry differing licences.", "source_url": "https://consortium.pharo.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Pharo describes itself as a pure object-oriented Smalltalk-inspired language and environment, and its homepage gives a wget installer plus pharo eval example.", "source_url": "https://pharo.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pharo-project/pharo LICENSE file states Pharo is licensed under the MIT License with parts under the Apache License.", "source_url": "https://raw.githubusercontent.com/pharo-project/pharo/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official pharo-project/pharo release v14.0.0 confirms Pharo version 14.0.0."
    source_url: "https://github.com/pharo-project/pharo/releases/tag/v14.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "14.0.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/pharo-project/pharo). pharo-project/pharo LICENSE fetched via GitHub MCP is the MIT License.'
    source_url: https://github.com/pharo-project/pharo
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "No single SPDX identifier was recorded: licensing varies between Pharo (MIT/Apache parts) and GNU Smalltalk (GPL)."
  - "The exact latest stable Pharo release was not recorded; check pharo.org before pinning an image."
spec:
  paradigms: ["object-oriented", "reflective"]
  typing_discipline: "dynamic"
  memory_model: "Objects in a persistent image with garbage collection; everything is an object"
  execution_modes: ["interpreted", "interactive_image"]
  standard_body: null
  package_ecosystems: ["Pharo Catalog"]
  interop_targets: ["C FFI (Pharo)"]
  edition_or_spec: "Smalltalk-80 (de facto)"
---

# Smalltalk

## Overview
Smalltalk is a pure object-oriented language where computation is message sending between objects living in a persistent image. There are no constructors, declared types, or primitive syntax beyond a tiny grammar; classes, methods, and the debugger are all live objects you can inspect and modify while the system runs. Pharo and Squeak are the living environments, descended from Smalltalk-80, used for GUI frameworks, simulations, teaching, and rapid prototyping.

## When to use
- You prototype GUIs, simulations, or live-programming tools where an inspectable object image and immediate feedback speed iteration.
- Live GUI and simulation prototypes, teaching environments, and reflective tools where editing a running system matters.

## When to avoid
- You start a mainstream product needing a large hiring pool and conventional web/mobile frameworks; mainstream languages win there.
- Conventional web/mobile products where hiring, text-based version control, and mainstream frameworks dominate.

## Installation and setup
Install Pharo with the official installer from pharo.org, then evaluate an expression in the downloaded image:
```bash
wget -O- https://get.pharo.org/64/140+vm | bash
./pharo Pharo.image eval "42 factorial"
```

## Configuration and usage
Evaluate a greeting in the image (Transcript is the system output stream):
```smalltalk
Transcript show: 'Hello from Smalltalk'; cr.
```

## Limitations and trade-offs
- Images are binary snapshots, so diff-based review and merge of changes is awkward compared with text source.
- Dialects (Pharo, Squeak, GNU Smalltalk) differ in libraries and tooling; code rarely ports unchanged.
- Live object image and message-passing simplicity versus dialect fragmentation and a small hiring pool.

## Security and trust
- Treat downloaded images and third-party packages as code execution; inspect changes before loading them into a long-lived image.
- Keep production images minimal and reproducible; an image carries the whole runtime state, so audit what was loaded.

## Version notes
- Smalltalk is unversioned as a language; pin the Pharo/Squeak image release instead.
- Pharo releases land as VM-plus-image pairs; upgrade image and VM together, not separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pharo Consortium states the licence of Pharo is MIT with some original parts under Apache, showing Smalltalk implementations carry differing licences. | consortium.pharo.org/ | 2026-12-11 |
| `ev-002` | Pharo describes itself as a pure object-oriented Smalltalk-inspired language and environment, and its homepage gives a wget installer plus pharo eval example. | pharo.org/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: licensing varies between Pharo (MIT/Apache parts) and GNU Smalltalk (GPL). The exact latest stable Pharo release was not recorded; check pharo.org before pinning an image.
