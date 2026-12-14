---
schema_version: "2.0.0"
id: "tech:wheel"
record_revision: 1
kind: "developer_tool"
name: "wheel"
aliases: []
summary: "Command line tool for manipulating wheel files."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {pypi_package: "wheel", github_repo: "pypa/wheel"}
links:
  official_site: "https://wheel.readthedocs.io/"
  documentation: null
  repository: "https://github.com/pypa/wheel"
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
  note: "Listed on the PyPI registry at version 0.48.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.48.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-07-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Command line tool for manipulating wheel files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists wheel version 0.48.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/wheel/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.48.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 378,958,974 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/wheel", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:wheel: versions.tracked_majors (source: https://pypi.org/pypi/wheel/json).'
    source_url: https://pypi.org/pypi/wheel/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wheel: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pypa/wheel).'
    source_url: https://github.com/pypa/wheel
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:wheel: PyPI requires_dist of wheel@0.48.0: packaging>=24.0 (source: https://pypi.org/pypi/wheel/json).'
    source_url: https://pypi.org/pypi/wheel/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pypa/wheel). README for pypa/wheel describes “Command line tool for manipulating wheel files.”; install tokens seen: pip.'
    source_url: https://github.com/pypa/wheel
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pypa
  type: company
  url: https://github.com/pypa
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - wheel_file_manipulation
    - binary_package_building
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# wheel

## Overview
Command line tool for manipulating wheel files.

## When to use
- You are working on a pypi project and need: Command line tool for manipulating wheel files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install wheel
```

## Configuration and usage
See the upstream documentation at https://wheel.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.48.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists wheel version 0.48.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/wheel/json | 2026-12-12 |
| `ev-002` | Demand evidence: 378,958,974 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/wheel | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
