---
schema_version: "2.0.0"
id: "tech:apl"
record_revision: 1
kind: "language"
name: "APL"
aliases: []
summary: "Array-oriented language applying verbs to whole arrays with concise notation, built for numeric computation and exploratory data analysis."
primary_category: "foundations"
subcategory: "languages"
tags: [gpl, performance, cross-platform, extensible]
maintainer: {"name": "GNU APL project (Free Software Foundation)", "type": "community", "url": "https://www.gnu.org/software/apl/"}
links:
  official_site: "https://www.gnu.org/software/apl/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-or-later", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"GNU APL, the GNU Project implementation, is distributed as a free download from GNU mirrors; commercial APL products are separate records.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Release tarballs downloadable from GNU mirrors per the official GNU APL page."}]}
platforms: [linux, macos, windows, cross-platform]
languages: ["APL"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Living implementations include GNU APL and Dyalog APL; classic APL dialects differ in symbols and libraries."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You explore numeric data, linear algebra, or array algorithms and want whole-array operations instead of explicit loops."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You build large conventional applications needing mainstream hiring, typing discipline, and web frameworks."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Extreme array conciseness for numerics versus symbol-heavy syntax and fragmented dialects with small ecosystems."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python with NumPy covers array numerics with mainstream syntax instead of APL notation.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:fortran", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Fortran is the compiled array language for production HPC kernels; APL favours interactive exploration.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "The GNU Project presents GNU APL as a free implementation of APL, while other APL implementations such as Dyalog are commercial, so licensing varies by implementation.", "source_url": "https://www.gnu.org/software/apl/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "GNU APL documentation describes an interpreter implementing APL array operations for numeric and general programming.", "source_url": "https://www.gnu.org/software/apl/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://www.gnu.org/software/apl/). The GNU APL page instructs downloading the apl-2.0.tar.gz release tarball from GNU mirrors or the GNU Savannah repository.","source_url":"https://www.gnu.org/software/apl/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:apl: license.spdx (source: https://ftp.gnu.org/gnu/apl/apl-2.0.tar.gz).'
    source_url: https://ftp.gnu.org/gnu/apl/apl-2.0.tar.gz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No single SPDX identifier was recorded: GNU APL is free software while Dyalog APL is commercial."
  - "The exact latest stable GNU APL minor was not recorded; check gnu.org/software/apl before pinning."
  - "Dialect differences (GNU APL vs Dyalog vs classic IBM APL) were not recorded."
spec:
  paradigms: ["array-oriented", "functional", "imperative"]
  typing_discipline: "dynamic, implicit types from values"
  memory_model: "Value-based arrays; garbage-collected storage in GNU APL"
  execution_modes: ["interpreted", "interactive"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["C via GNU APL foreign functions"]
  edition_or_spec: "ISO/IEC 13751 Extended APL"
---

# APL

## Overview
APL treats arrays as first-class values and applies verbs to whole arrays at once: reducing, reshaping, and indexing expressions that take lines in most languages fit on one line. Execution is interactive and exploratory, which made APL a tool for finance, engineering, and data analysis long before NumPy. Dialects differ, but the core model of verbs, adverbs, and array rank carries across implementations.

## When to use
- You explore numeric data, linear algebra, or array algorithms and want whole-array operations instead of explicit loops.
- Exploratory numeric analysis, prototyping array algorithms, and finance/engineering calculations.

## When to avoid
- You build large conventional applications needing mainstream hiring, typing discipline, and web frameworks.
- Large product codebases, web services, or teams that need readable shared code and mainstream hiring.

## Installation and setup
Install GNU APL from your distribution:
```bash
sudo apt install -y gnu-apl
apl --version
```

## Configuration and usage
Reduce and measure vectors in the APL interpreter (run `apl` and paste these lines):
```apl
     +/ 1 2 3 4
     ⍴ 'hello'
```

## Limitations and trade-offs
- Dense symbol notation has a steep reading curve for newcomers and reviewers.
- Dialects differ in libraries and extensions, so portable APL is limited to the common core.
- Extreme array conciseness for numerics versus symbol-heavy syntax and fragmented dialects with small ecosystems.

## Security and trust
- APL workspaces and loaded libraries execute with your privileges; inspect untrusted workspaces before loading.
- GNU APL foreign functions cross into C; audit any native extensions.

## Version notes
- APL is unversioned as a language; pin the implementation dialect (for example GNU APL) instead.
- Check dialect extensions before sharing code: symbols and library functions differ between implementations.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GNU Project presents GNU APL as a free implementation of APL, while other APL implementations such as Dyalog are commercial, so licensing varies by implementation. | www.gnu.org/software/apl/ | 2026-12-11 |
| `ev-002` | GNU APL documentation describes an interpreter implementing APL array operations for numeric and general programming. | www.gnu.org/software/apl/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: GNU APL is free software while Dyalog APL is commercial. The exact latest stable GNU APL minor was not recorded; check gnu.org/software/apl before pinning. Dialect differences (GNU APL vs Dyalog vs classic IBM APL) were not recorded.
