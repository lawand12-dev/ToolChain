---
schema_version: "2.0.0"
id: "tech:pytest-xdist"
record_revision: 1
kind: "developer_tool"
name: "pytest-xdist"
aliases: []
summary: "pytest xdist plugin for distributed testing, most importantly across multiple CPUs."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pytest-xdist", github_repo: "pytest-dev/pytest-xdist"}
links:
  official_site: "https://pytest-xdist.readthedocs.io/en/latest"
  documentation: https://pytest-xdist.readthedocs.io
  repository: "https://github.com/pytest-dev/pytest-xdist"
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
  note: "Listed on the PyPI registry at version 3.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.9.0","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":"2022-10-25"},{"major":"1","status":"eol","released_at":"2010-01-18","snapshot_path":"knowledge/versions/tech-pytest-xdist/1.md","migration_url":"https://pypi.org/pypi/pytest-xdist/json"},{"major":"2","status":"unknown","released_at":"2020-08-14"},{"major":"3","status":"current","released_at":"2022-10-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: pytest xdist plugin for distributed testing, most importantly across multiple CPUs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:execnet
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:psutil
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pytest-xdist version 3.9.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pytest-xdist/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.9.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 242,060,362 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pytest-xdist", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:pytest-xdist: versions.tracked_majors (source: https://pypi.org/pypi/pytest-xdist/json).'
    source_url: https://pypi.org/pypi/pytest-xdist/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pytest-xdist: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pytest-dev/pytest-xdist).'
    source_url: https://github.com/pytest-dev/pytest-xdist
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:execnet for tech:pytest-xdist: PyPI requires_dist of pytest-xdist@3.9.0: execnet>=2.1 (source: https://pypi.org/pypi/pytest-xdist/json).'
    source_url: https://pypi.org/pypi/pytest-xdist/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:pytest-xdist: PyPI requires_dist of pytest-xdist@3.9.0: pytest>=7.0.0 (source: https://pypi.org/pypi/pytest-xdist/json).'
    source_url: https://pypi.org/pypi/pytest-xdist/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:psutil for tech:pytest-xdist: PyPI extra "psutil" of pytest-xdist@3.9.0 optionally pulls in psutil>=3.0 (source: https://pypi.org/pypi/pytest-xdist/json).'
    source_url: https://pypi.org/pypi/pytest-xdist/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pytest-dev/pytest-xdist). README for pytest-dev/pytest-xdist describes “pytest xdist plugin for distributed testing, most importantly across multiple CPUs.”; insta…'
    source_url: https://github.com/pytest-dev/pytest-xdist
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/pytest-xdist/json). pypi releases: major 1 last published 2020-07-27; major 3 first published 2022-10-25; zero publishes since'
    source_url: https://pypi.org/pypi/pytest-xdist/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pytest-dev
  type: company
  url: https://github.com/pytest-dev
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - distributed_parallel_testing
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# pytest-xdist

## Overview
pytest xdist plugin for distributed testing, most importantly across multiple CPUs.

## When to use
- You are working on a pypi project and need: pytest xdist plugin for distributed testing, most importantly across multiple CPUs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytest-xdist
```

## Configuration and usage
See the upstream documentation at https://pytest-xdist.readthedocs.io/en/latest; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytest-xdist version 3.9.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pytest-xdist/json | 2026-12-12 |
| `ev-002` | Demand evidence: 242,060,362 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytest-xdist | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
