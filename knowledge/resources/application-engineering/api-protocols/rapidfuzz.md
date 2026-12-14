---
schema_version: "2.0.0"
id: "tech:rapidfuzz"
record_revision: 2
kind: "library"
name: "RapidFuzz"
aliases: []
summary: RapidFuzz is a Python library for comparing strings and finding the closest matches in large collections, with a C++ core using algorithmic optimizations and SIMD.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "rapidfuzz", github_repo: "rapidfuzz/RapidFuzz"}
links:
  official_site: "https://rapidfuzz.github.io/RapidFuzz/"
  documentation: null
  repository: "https://github.com/rapidfuzz/RapidFuzz"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.14.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.14.7","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-03-18"},{"major":"1","status":"eol","released_at":"2021-02-12","snapshot_path":"knowledge/versions/tech-rapidfuzz/1.md","migration_url":"https://pypi.org/pypi/rapidfuzz/json"},{"major":"2","status":"unknown","released_at":"2022-02-09"},{"major":"3","status":"current","released_at":"2023-04-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: rapid fuzzy string matching."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists rapidfuzz version 3.14.7 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/rapidfuzz/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.14.7", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 150,228,975 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/rapidfuzz", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms rapidfuzz module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/rapidfuzz/json","source_tier":"tier2_registry_advisory","version_scope":"3.14.7","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rapidfuzz: versions.tracked_majors (source: https://pypi.org/pypi/rapidfuzz/json).'
    source_url: https://pypi.org/pypi/rapidfuzz/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:rapidfuzz: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/rapidfuzz/RapidFuzz).'
    source_url: https://github.com/rapidfuzz/RapidFuzz
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:numpy for tech:rapidfuzz: PyPI extra "all" of rapidfuzz@3.14.7 optionally pulls in numpy (source: https://pypi.org/pypi/rapidfuzz/json).'
    source_url: https://pypi.org/pypi/rapidfuzz/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/rapidfuzz/json). pypi releases: major 0 last published 2020-12-31; major 2 first published 2022-02-09; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/rapidfuzz/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://rapidfuzz.github.io/RapidFuzz/). Official site: ''RapidFuzz is a Python library for comparing strings and finding the closest matches in large collections.'' and ''A C++ core with alg…'
    source_url: https://rapidfuzz.github.io/RapidFuzz/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rapidfuzz"
  install_command: "pip install rapidfuzz"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: rapidfuzz
  type: company
  url: https://github.com/rapidfuzz
---

# RapidFuzz

## Overview
rapid fuzzy string matching.

## When to use
- You are working on a pypi project and need: rapid fuzzy string matching.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rapidfuzz
```

## Configuration and usage
See the upstream documentation at https://rapidfuzz.github.io/RapidFuzz/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.14.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rapidfuzz version 3.14.7 under license MIT (accessed 2026-12-12). | pypi.org/pypi/rapidfuzz/json | 2026-12-12 |
| `ev-002` | Demand evidence: 150,228,975 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/rapidfuzz | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
