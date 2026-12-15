---
schema_version: "2.0.0"
id: "tech:rexx"
record_revision: 2
kind: "language"
name: "REXX"
aliases: ["Rexx", "Object REXX"]
summary: "Procedural scripting language with readable, English-like syntax designed for command execution, string handling, data manipulation, and system automation."
primary_category: "foundations"
subcategory: "languages"
tags: ["systems-programming", "cross-platform", "extensible"]
maintainer: {"name": "Rexx Language Association", "type": "community", "url": "https://rexxla.org/"}
links:
  official_site: "https://www.oorexx.org/"
  documentation: "https://rexxla.org/products.srsp"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "CPL-1.0", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Open Object Rexx is distributed under the Common Public License 1.0 in the official ooRexx/oorexx repository.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"CPL-1.0 licensed implementation; official site links downloads for current releases."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["REXX"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Classic REXX remains maintained through implementations such as ooRexx and Regina, especially on mainframe and legacy automation estates."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You automate system commands, file processing, or host tasks where readable procedure-oriented scripts and strong string handling matter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a modern application language with a large library ecosystem and hiring pool; Python fits greenfield scripting better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Readable automation syntax and mainframe heritage versus a small modern ecosystem and implementation differences."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python is the mainstream alternative for new scripting and automation work outside legacy REXX estates.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:awk", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Awk covers text-stream processing, while REXX covers broader command execution and general procedural scripts.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:perl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Perl is a mainstream scripting language for text and automation; REXX instead targets command execution and procedural scripts in legacy estates.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "REXX interpreters execute host commands by design; run only reviewed scripts and constrain command-host access in production."}
evidence:
  - {"id": "ev-001", "claim": "The ooRexx project site presents Open Object Rexx as a home for ooRexx products and projects, showing REXX is served by named implementations rather than one product.", "source_url": "https://www.oorexx.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "RexxLA describes ooRexx as a free Object REXX implementation providing a powerful full-featured language with human-oriented syntax.", "source_url": "https://rexxla.org/products.srsp", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/ooRexx/oorexx). ooRexx/oorexx CPLv1.0.txt states the accompanying program is provided under the Common Public License Version 1.0.","source_url":"https://github.com/ooRexx/oorexx","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-004"
    claim: "Official ooRexx CPLv1.0.txt states the accompanying program is provided under the Common Public License Version 1.0."
    source_url: "https://raw.githubusercontent.com/ooRexx/oorexx/master/CPLv1.0.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded: licensing varies between REXX implementations such as ooRexx and Regina."
  - "Which REXX implementation and dialect features your target host provides was not recorded."
spec:
  paradigms: ["procedural", "scripting", "object-oriented"]
  typing_discipline: "dynamic"
  memory_model: "Managed heap with automatic storage for compound variables; no manual memory management in the language"
  execution_modes: ["interpreted"]
  standard_body: "ANSI X3.274 / Rexx Language Association"
  package_ecosystems: []
  interop_targets: ["C", "host command environments"]
  edition_or_spec: null
---

# REXX

## Overview
REXX is a procedural scripting language originally designed at IBM for readable command execution and data manipulation. Its syntax favours plain English-like statements, strong string and decimal arithmetic, compound variables, and direct invocation of host command environments. Implementations such as ooRexx (Object REXX) and Regina supply the runtimes on modern systems, while classic REXX remains embedded in mainframe and enterprise automation. The Rexx Language Association coordinates products and standards activity around the language.

## When to use
- You automate system commands, file processing, or host tasks where readable procedure-oriented scripts and strong string handling matter.
- Maintaining or extending existing REXX automation on mainframe, OS/2-era, or enterprise hosts.

## When to avoid
- You need a modern application language with a large library ecosystem and hiring pool; Python fits greenfield scripting better.
- New general-purpose applications needing web frameworks, typed APIs, or broad package ecosystems.

## Installation and setup
Install an implementation such as ooRexx from oorexx.org for your platform, then confirm the interpreter runs:
```bash
# Install ooRexx from https://www.oorexx.org/ for your platform
rexx --version
```

## Configuration and usage
A minimal REXX script mixing computation and output:
```rexx
/* Say hello */
name = "REXX"
total = 6 * 7
say "Hello from" name "=" total
```

## Limitations and trade-offs
- Implementations differ in extensions and host interfaces, so scripts rarely move unchanged between classic REXX, ooRexx, and Regina.
- The modern library ecosystem is small compared with Python or PowerShell automation stacks.
- Readable automation syntax and mainframe heritage versus a small modern ecosystem and implementation differences.

## Security and trust
- REXX scripts commonly call host commands directly; treat every script as fully privileged local code.
- Review third-party REXX libraries and constrain command-host access before running scripts in production.

## Version notes
- REXX as a language is unversioned in this record; pin the exact implementation and release instead.
- Object REXX (ooRexx) extends classic REXX with classes; check which dialect your host supports.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ooRexx project site presents named REXX implementations rather than one product | oorexx.org | 2026-12-11 |
| `ev-002` | RexxLA describes ooRexx as a free Object REXX implementation | rexxla.org | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: licensing varies between REXX implementations such as ooRexx and Regina. Which REXX implementation and dialect features your target host provides was not recorded.
