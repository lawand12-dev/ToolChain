---
schema_version: "2.0.0"
id: "tech:j"
record_revision: 2
kind: "language"
name: "J"
aliases: ["J programming language", "Jsoftware J"]
summary: "Array-oriented functional language descending from APL, where whole arrays are the natural unit of computation expressed with terse high-level verbs."
primary_category: "foundations"
subcategory: "languages"
tags: ["cross-platform", "extensible", "performance"]
maintainer: {"name": "Jsoftware", "type": "community", "url": "https://www.jsoftware.com/"}
external_ids: {"github_repo": "jsoftware/jsource"}
links:
  official_site: "https://www.jsoftware.com/"
  documentation: "https://code.jsoftware.com/wiki/Main_Page"
  repository: "https://github.com/jsoftware/jsource"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-only", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"J source is dual-licensed with a GPLv3 option in jsoftware/jsource; a commercial Jsoftware license is the paid alternative.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"GPLv3 option in the official jsource license.txt; commercial license priced separately by Jsoftware, price not listed there."}]}
platforms: ["linux", "macos", "windows", "ios", "android", "cross-platform"]
languages: ["J"]
software_status:
  state: "active"
  replaced_by: null
  note: "J is written in portable C and distributed by Jsoftware for desktop and mobile platforms."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You manipulate arrays, matrices, or tabular data and want terse functional expressions applying operations to whole arrays at once."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a mainstream language with large hiring pools and conventional libraries, maintainable by generalist teams."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Concise array-level computation and fast iteration versus a steep notation learning curve and small ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:apl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "APL is the other major APL-family array language; J uses ASCII notation and explicit chaining instead of special characters.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python with NumPy is the mainstream alternative for array processing by generalist teams.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:matlab", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "J and MATLAB are both array-oriented languages used for numeric and data-processing work.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "J addons and scripts execute local code with your privileges; load only reviewed addons and pin the J version in projects."}
evidence:
  - {"id": "ev-001", "claim": "Jsoftware states J is written in portable C, available across platforms, installed and distributed for free, with source under both commercial and GPL 3 licences.", "source_url": "https://www.jsoftware.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Jsoftware documentation on its wiki and website describes J application development with built-in primitives applying directly to J nouns and arrays.", "source_url": "https://code.jsoftware.com/wiki/Main_Page", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/jsoftware/jsource). jsoftware/jsource license.txt states J Source can be used under GNU General Public License version 3 or under a separate…","source_url":"https://github.com/jsoftware/jsource","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-004"
    claim: "Official jsoftware/jsource license.txt states J Source is available under a commercial license or GNU GPL version 3."
    source_url: "https://raw.githubusercontent.com/jsoftware/jsource/master/license.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX identifier was recorded: Jsoftware offers source under both commercial and GPL 3 licence terms; confirm which applies to your use."
  - "The exact latest stable J release line for your platform was not recorded; check jsoftware.com before pinning."
spec:
  paradigms: ["array-oriented", "functional", "tacit"]
  typing_discipline: "dynamic"
  memory_model: "Managed array objects (nouns) on a garbage-collected heap; operations act on whole arrays"
  execution_modes: ["interpreted", "jit_compiled"]
  standard_body: "Jsoftware"
  package_ecosystems: ["Jsoftware addons"]
  interop_targets: ["C"]
  edition_or_spec: null
---

# J

## Overview
J is an array-oriented functional programming language in the APL family, created by Roger Hui and Arthur Whitney and maintained by Jsoftware. Whole arrays are the natural unit of computation: built-in verbs apply directly to nouns, and short tacit expressions compose operations over entire arrays instead of explicit loops. J is used for array processing, financial and statistical computing, and rapid prototyping of mathematical algorithms. It is implemented in portable C and distributed for Windows, Linux, macOS, iOS, Android, and Raspberry Pi.

## When to use
- You manipulate arrays, matrices, or tabular data and want terse functional expressions applying operations to whole arrays at once.
- Algorithm prototyping and data-processing tasks where whole-array verbs remove loop and indexing boilerplate.

## When to avoid
- You need a mainstream language with large hiring pools and conventional libraries, maintainable by generalist teams.
- Codebases where readability for non-specialists matters more than array-expression brevity.

## Installation and setup
Download J for your platform from jsoftware.com, install it, and confirm the console starts:
```bash
# Download the J installer for your platform from https://www.jsoftware.com/
jconsole --version
```

## Configuration and usage
Define the mean as a tacit verb and apply it to a whole array:
```j
   mean =: (+/%#)
   mean 1 2 3 4
2.5
```

## Limitations and trade-offs
- The terse ASCII notation has a steep learning curve for readers unfamiliar with APL-family languages.
- The ecosystem and hiring pool are small compared with Python and NumPy data stacks.
- Concise array-level computation and fast iteration versus a steep notation learning curve and small ecosystem.

## Security and trust
- J scripts and addons run as local code; install addons only from sources you trust.
- Pin the J release and addon versions per project, since addon APIs evolve independently.

## Version notes
- J releases are tracked by the Jsoftware distribution rather than a single language version in this record.
- The exact latest stable release for your platform was not recorded (see unknowns).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Jsoftware states portable C implementation, free distribution, and dual commercial/GPL 3 source terms | jsoftware.com | 2026-12-11 |
| `ev-002` | J documentation describes primitives applying directly to J nouns and arrays | code.jsoftware.com/wiki | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Jsoftware offers source under both commercial and GPL 3 licence terms; confirm which applies to your use. The exact latest stable J release line for your platform was not recorded; check jsoftware.com before pinning.
