---
schema_version: "2.0.0"
id: "tech:pyinstrument"
record_revision: 1
kind: "developer_tool"
name: "pyinstrument"
aliases: []
summary: "Call stack profiler for Python."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source"]
external_ids: {pypi_package: "pyinstrument", github_repo: "joerick/pyinstrument"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/joerick/pyinstrument"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.1.4", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-06-06"}, {major: "2", status: "unknown", released_at: "2017-12-15"}, {major: "3", status: "unknown", released_at: "2019-01-09"}, {major: "4", status: "unknown", released_at: "2021-07-25"}, {major: "5", status: "current", released_at: "2024-10-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Call stack profiler for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyinstrument version 5.1.4 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pyinstrument/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,535,936 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/pyinstrument", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:pyinstrument: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pyinstrument/json).'
    source_url: https://pypi.org/pypi/pyinstrument/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Joe Rickerby
  type: unknown
---

# pyinstrument

## Overview
Call stack profiler for Python.

## When to use
- You are working on a pypi project and need: Call stack profiler for Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyinstrument
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyinstrument version 5.1.4 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/pyinstrument/json | 2026-12-12 |
| `ev-002` | Demand evidence: 9,535,936 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/pyinstrument | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
