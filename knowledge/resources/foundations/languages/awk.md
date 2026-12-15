---
schema_version: "2.0.0"
id: "tech:awk"
record_revision: 2
kind: "language"
name: "Awk"
aliases: []
summary: "Pattern-action text-processing language for scanning, transforming, and reporting on line-oriented data in shell pipelines and log processing."
primary_category: "foundations"
subcategory: "languages"
tags: ["terminal", "cli-first", "cross-platform"]
maintainer: {name: "One True Awk community", type: "community", url: "https://github.com/onetrueawk/awk"}
external_ids: {github_repo: "onetrueawk/awk"}
links:
  official_site: null
  documentation: "https://www.gnu.org/software/gawk/manual/gawk.html"
  repository: "https://github.com/onetrueawk/awk"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {"model":"open_source_free","summary":"The One True Awk implementation is licensed by Lucent for use and distribution without fee, with copyright notice retained.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Lucent license permits use for any purpose and without fee."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Awk"]
software_status:
  state: "active"
  replaced_by: null
  note: "Awk programs are pattern-action rules applied to input records; implementations include BWK awk, gawk, and mawk."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You need to filter, aggregate, or reformat line-oriented text (logs, CSV-like data) inside a shell pipeline with a one-liner or short script."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need general application logic, rich libraries, or robust handling of arbitrary binary/structured data; Python or Perl fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Concise record-at-a-time text processing in every shell versus limited libraries and awkwardness beyond simple line transforms."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:bash", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Awk is routinely invoked from Bash pipelines, with shell fields and variables passed into awk programs.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:perl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Perl is a fuller general-purpose alternative where awk programs outgrow simple pattern-action processing.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:ruby", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Ruby is a fuller scripting alternative for text-processing pipelines that awk one-liners handle in shell scripts.", status: "conditional", evidence_ids: ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Awk scripts run with the invoking user's privileges and read whatever files the pipeline feeds them; review scripts from untrusted sources."}
evidence:
  - {id: "ev-001", claim: "The onetrueawk/awk repository presents the BWK (One True Awk) implementation of the awk pattern-action language, whose licence terms differ from GNU awk.", source_url: "https://github.com/onetrueawk/awk", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The GNU Awk manual describes awk as a pattern-scanning and processing language applied to lines of input text files.", source_url: "https://www.gnu.org/software/gawk/manual/gawk.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/onetrueawk/awk). onetrueawk/awk LICENSE grants permission to use, copy, modify and distribute the software for any purpose and without fee.","source_url":"https://github.com/onetrueawk/awk","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-004"
    claim: "Official onetrueawk/awk LICENSE grants permission to use, copy, modify, and distribute the software and documentation for any purpose without fee, with notice."
    source_url: "https://raw.githubusercontent.com/onetrueawk/awk/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: Awk implementations vary (BWK awk uses BSD-style terms; gawk is GPL-licensed), so no single licence covers the language."
  - "Which awk implementation (BWK awk, gawk, mawk) your target system ships was not recorded; check feature support before using extensions."
spec:
  paradigms: ["procedural", "pattern-action", "data-driven"]
  typing_discipline: "dynamic (strings and numbers coerced as needed)"
  memory_model: "Associative arrays plus automatic field splitting over input records"
  execution_modes: ["interpreted"]
  standard_body: null
  package_ecosystems: []
  interop_targets: ["shell pipelines", "stdin/stdout text streams"]
  edition_or_spec: null
---

# Awk

## Overview
Pattern-action text-processing language for scanning, transforming, and reporting on line-oriented data in shell pipelines and log processing. Awk programs are pattern-action rules applied to input records; implementations include BWK awk, gawk, and mawk.

## When to use
- You need to filter, aggregate, or reformat line-oriented text (logs, CSV-like data) inside a shell pipeline with a one-liner or short script.

## When to avoid
- You need general application logic, rich libraries, or robust handling of arbitrary binary/structured data; Python or Perl fit better there.

## Installation and setup
Install an Awk implementation (gawk shown) and verify it:
```bash
sudo apt install -y gawk
awk --version
```

## Configuration and usage
Print the last field of each non-empty line of a log file, counting lines:
```awk
awk 'NF {count++; last=$NF} END {print count, last}' app.log
```

## Limitations and trade-offs
- Extensions differ between implementations: gawk-specific features (intervals, arrays of arrays) may not run under mawk or BWK awk.
- Awk has no modules or rich string libraries, so complex parsing quickly becomes unreadable.
- Concise record-at-a-time text processing in every shell versus limited libraries and awkwardness beyond simple line transforms.

## Security and trust
- Awk scripts run with the invoking user's privileges and read whatever files the pipeline feeds them; review scripts from untrusted sources.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- POSIX defines a common awk core; extensions are implementation-specific, so pin the awk implementation on target systems.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The onetrueawk/awk repository presents the BWK (One True Awk) implementation of the awk pattern-action language, whose licence terms differ from GNU awk. | github.com/onetrueawk/awk | 2026-12-11 |
| `ev-002` | The GNU Awk manual describes awk as a pattern-scanning and processing language applied to lines of input text files. | www.gnu.org/software/gawk/manual/gawk.html | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: Awk implementations vary (BWK awk uses BSD-style terms; gawk is GPL-licensed), so no single licence covers the language. Which awk implementation (BWK awk, gawk, mawk) your target system ships was not recorded; check feature support before using extensions.
