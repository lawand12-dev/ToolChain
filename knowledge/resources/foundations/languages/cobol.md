---
schema_version: "2.0.0"
id: "tech:cobol"
record_revision: 1
kind: "language"
name: "COBOL"
aliases: []
summary: "Business-oriented procedural language for high-volume data processing, transaction systems, and long-lived enterprise applications."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-standard", "cross-platform", "typed"]
maintainer: {name: "COBOL community and standards bodies", type: "community", url: "https://www.cobol.org/"}
links:
  official_site: "https://www.cobol.org/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: null, status: "unknown", evidence_ids: ["ev-001"]}
pricing: {"model":"open_source_free","summary":"COBOL via GnuCOBOL, the GPLv3 free-software compiler; commercial COBOL compilers are separate products.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"GPLv3 COPYING in the GnuCOBOL mirror repository."}]}
platforms: ["linux", "windows", "cross-platform"]
languages: ["COBOL"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "COBOL remains in long-lived banking, insurance, and government transaction systems maintained for decades."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You maintain or modernise high-volume business transaction systems built in COBOL on mainframe or distributed platforms."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You build a new greenfield product outside legacy enterprise data processing; modern languages fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Proven high-volume business processing and data handling versus tiered legacy platforms and a shrinking hiring pool."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:sql", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "COBOL programs commonly embed SQL for database access in transaction systems.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:java", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Modernised enterprise transaction systems often migrate COBOL workloads to Java platforms.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "COBOL batch and transaction programs process sensitive business data; run them under the same controls as other native code."}
evidence:
  - {"id": "ev-001", "claim": "The COBOL community site at cobol.org presents COBOL as a standardised business programming language.", "source_url": "https://www.cobol.org/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "GnuCOBOL presents a free COBOL compiler implementing the ISO COBOL standard for open platforms.", "source_url": "https://gnucobol.sourceforge.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/OCamlPro/gnucobol). OCamlPro/gnucobol (described in GitHub search as a clone of the SourceForge GnuCOBOL compiler) COPYING fetched via GitHu…","source_url":"https://github.com/OCamlPro/gnucobol","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No SPDX identifier was recorded: licensing varies between COBOL compilers such as GnuCOBOL and commercial mainframe compilers."
  - "The exact ISO COBOL edition your compiler implements was not recorded; check your compiler documentation."
spec:
  paradigms: ["procedural", "object-oriented"]
  typing_discipline: "static"
  memory_model: "Explicit WORKING-STORAGE records with compiler-managed files and tables"
  execution_modes: ["compiled"]
  standard_body: "ISO/IEC 1989"
  package_ecosystems: []
  interop_targets: ["C", "SQL"]
  edition_or_spec: "ISO/IEC 1989"
---

# COBOL

## Overview
COBOL is a standardised, business-oriented compiled language designed for high-volume file and transaction processing. Programs declare data records explicitly in WORKING-STORAGE, process them with procedural divisions, and integrate with databases through embedded SQL. COBOL still runs core banking, insurance, payroll, and government systems on mainframes and distributed platforms, often for decades.

## When to use
- You maintain or modernise high-volume business transaction systems built in COBOL on mainframe or distributed platforms.

## When to avoid
- You build a new greenfield product outside legacy enterprise data processing; modern languages fit better there.

## Installation and setup
Install an open COBOL compiler such as GnuCOBOL from your distribution, then verify:
```bash
sudo apt install -y gnucobol
cobc --version
cobc -x -o hello hello.cob
```

## Configuration and usage
A minimal free-format COBOL program:
```cobol
       IDENTIFICATION DIVISION.
       PROGRAM-ID. HELLO.
       PROCEDURE DIVISION.
           DISPLAY "Hello from COBOL".
           STOP RUN.
```

## Limitations and trade-offs
- COBOL skills and new tooling are concentrated in legacy enterprise environments.
- Platform compilers differ in extensions, so code is less portable than the standard suggests.
- Proven high-volume business processing versus tiered legacy platforms and a shrinking hiring pool.

## Security and trust
- COBOL batch and transaction programs process sensitive business data; run them under the same controls as other native code.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- COBOL is standardised by ISO/IEC 1989 editions rather than product semver; compilers pin their own releases.
- Check which standard edition and compiler extensions your platform supports before migrating code.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The COBOL community site at cobol.org presents COBOL as a standardised business programming language. | www.cobol.org | 2026-12-11 |
| `ev-002` | GnuCOBOL presents a free COBOL compiler implementing the ISO COBOL standard for open platforms. | gnucobol.sourceforge.io | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: licensing varies between COBOL compilers such as GnuCOBOL and commercial mainframe compilers. The exact ISO COBOL edition your compiler implements was not recorded; check your compiler documentation.
