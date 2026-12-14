---
schema_version: "2.0.0"
id: "tech:deprecated"
record_revision: 2
kind: "library"
name: "Deprecated"
aliases: []
summary: "Python @deprecated decorator to deprecate old python classes, functions or methods."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "deprecated", github_repo: "laurent-laporte-pro/deprecated"}
links:
  official_site: "https://deprecated.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/laurent-laporte-pro/deprecated"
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
  note: "Listed on the PyPI registry at version 3.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2017-11-20"}, {major: "3", status: "current", released_at: "2026-09-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python @deprecated decorator to deprecate old python classes, functions or methods."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sphinx
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists deprecated version 3.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/deprecated/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 147,912,866 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/deprecated", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms deprecated module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/deprecated/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:deprecated: versions.tracked_majors (source: https://pypi.org/pypi/deprecated/json).'
    source_url: https://pypi.org/pypi/deprecated/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:deprecated: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/laurent-laporte-pro/deprecated).'
    source_url: https://github.com/laurent-laporte-pro/deprecated
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:sphinx for tech:deprecated: README: docstring formats include deprecated.sphinx: "reStructuredText directives (.. deprecated::)" for Sphinx documentation (source:…'
    source_url: https://raw.githubusercontent.com/laurent-laporte-pro/deprecated/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "deprecated"
  install_command: "pip install deprecated"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: laurent-laporte-pro
  type: unknown
  url: https://github.com/laurent-laporte-pro
---

# Deprecated

## Overview
Python @deprecated decorator to deprecate old python classes, functions or methods.

## When to use
- You are working on a pypi project and need: Python @deprecated decorator to deprecate old python classes, functions or methods.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install deprecated
```

## Configuration and usage
See the upstream documentation at https://deprecated.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists deprecated version 3.0.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/deprecated/json | 2026-12-12 |
| `ev-002` | Demand evidence: 147,912,866 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/deprecated | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
