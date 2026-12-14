---
schema_version: "2.0.0"
id: "tech:linkify-it-py"
record_revision: 2
kind: "library"
name: "linkify-it-py"
aliases: []
summary: "Links recognition library with FULL unicode support."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "linkify-it-py", github_repo: "tsutsu3/linkify-it-py"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/tsutsu3/linkify-it-py"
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
  note: "Listed on the PyPI registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-11-11"},{"major":"1","status":"unknown","released_at":"2020-11-14"},{"major":"2","status":"current","released_at":"2022-05-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Links recognition library with FULL unicode support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists linkify-it-py version 2.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/linkify-it-py/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 70,206,911 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/linkify-it-py", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms linkify-it-py module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/linkify-it-py/json","source_tier":"tier2_registry_advisory","version_scope":"2.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:linkify-it-py: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/linkify-it-py/json).'
    source_url: https://pypi.org/pypi/linkify-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:linkify-it-py: PyPI requires_dist of linkify-it-py@2.2.1: pytest; extra == "test" (source: https://pypi.org/pypi/linkify-it-py/json).'
    source_url: https://pypi.org/pypi/linkify-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:linkify-it-py: PyPI requires_dist of linkify-it-py@2.2.1: coverage; extra == "test" (source: https://pypi.org/pypi/linkify-it-py/json).'
    source_url: https://pypi.org/pypi/linkify-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:linkify-it-py: PyPI requires_dist of linkify-it-py@2.2.1: pytest-cov; extra == "test" (source: https://pypi.org/pypi/linkify-it-py/json).'
    source_url: https://pypi.org/pypi/linkify-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:linkify-it-py: PyPI requires_dist of linkify-it-py@2.2.1: pytest-timeout; extra == "test" (source: https://pypi.org/pypi/linkify-it-py/json).'
    source_url: https://pypi.org/pypi/linkify-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:linkify-it-py: PyPI requires_dist of linkify-it-py@2.2.1: sphinx; extra == "doc" (source: https://pypi.org/pypi/linkify-it-py/json).'
    source_url: https://pypi.org/pypi/linkify-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/linkify-it-py/json). pypi releases: major 0 last published 2020-11-11; major 2 first published 2022-05-07; zero publishes since'
    source_url: https://pypi.org/pypi/linkify-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "linkify-it-py"
  install_command: "pip install linkify-it-py"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tsutsu3
  type: unknown
---

# linkify-it-py

## Overview
Links recognition library with FULL unicode support.

## When to use
- You are working on a pypi project and need: Links recognition library with FULL unicode support.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install linkify-it-py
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists linkify-it-py version 2.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/linkify-it-py/json | 2026-12-12 |
| `ev-002` | Demand evidence: 70,206,911 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/linkify-it-py | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
