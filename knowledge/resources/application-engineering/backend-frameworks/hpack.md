---
schema_version: "2.0.0"
id: "tech:hpack"
record_revision: 2
kind: "library"
name: "hpack"
aliases: []
summary: hpack is a pure-Python HTTP/2 header encoding (HPACK) logic module for use in Python programs that implement HTTP/2.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "hpack", github_repo: "python-hyper/hpack"}
links:
  official_site: "https://python-hyper.org/"
  documentation: null
  repository: "https://github.com/python-hyper/hpack"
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
  note: "Listed on the PyPI registry at version 4.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-04-13"},{"major":"2","status":"eol","released_at":"2015-10-12","snapshot_path":"knowledge/versions/tech-hpack/2.md","migration_url":"https://pypi.org/pypi/hpack/json"},{"major":"3","status":"eol","released_at":"2017-03-29","snapshot_path":"knowledge/versions/tech-hpack/3.md","migration_url":"https://pypi.org/pypi/hpack/json"},{"major":"4","status":"current","released_at":"2020-08-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-Python HPACK header encoding."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists hpack version 4.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/hpack/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 207,018,375 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/hpack", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms hpack module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/hpack/json","source_tier":"tier2_registry_advisory","version_scope":"4.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hpack: versions.tracked_majors (source: https://pypi.org/pypi/hpack/json).'
    source_url: https://pypi.org/pypi/hpack/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:hpack: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/python-hyper/hpack).'
    source_url: https://github.com/python-hyper/hpack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/hpack/json). pypi releases: major 1 last published 2015-07-07; major 3 first published 2017-03-29; zero publishes since || pypi releases: major 2 last…'
    source_url: https://pypi.org/pypi/hpack/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:hpack: README title: ''hpack: HTTP/2 Header Encoding for Python'' + ''This module contains a pure-Python HTTP/2 header encoding (HPACK) logic for use in Python programs that implement HTTP/2.''…'
    source_url: https://raw.githubusercontent.com/python-hyper/hpack/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python-hyper/hpack). README.rst heading: ''hpack: HTTP/2 Header Encoding for Python'' and ''This module contains a pure-Python HTTP/2 header encoding (HPACK) logic for use…'
    source_url: https://github.com/python-hyper/hpack
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "hpack"
  install_command: "pip install hpack"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-hyper
  type: company
  url: https://github.com/python-hyper
---

# hpack

## Overview
Pure-Python HPACK header encoding.

## When to use
- You are working on a pypi project and need: Pure-Python HPACK header encoding.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install hpack
```

## Configuration and usage
See the upstream documentation at https://python-hyper.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists hpack version 4.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/hpack/json | 2026-12-12 |
| `ev-002` | Demand evidence: 207,018,375 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/hpack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
