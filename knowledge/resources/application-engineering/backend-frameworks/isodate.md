---
schema_version: "2.0.0"
id: "tech:isodate"
record_revision: 3
kind: "library"
name: "isodate"
aliases: []
summary: "An ISO 8601 date/time/duration parser and formatter."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "isodate", github_repo: "gweis/isodate"}
links:
  official_site: null
  documentation: "https://github.com/gweis/isodate/blob/HEAD/README.rst"
  repository: "https://github.com/gweis/isodate"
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
  note: "Listed on the PyPI registry at version 0.7.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2009-01-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An ISO 8601 date/time/duration parser and formatter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:python-dateutil"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "isodate and python-dateutil both parse dates in Python; isodate focuses on ISO 8601 formats while dateutil handles broader date strings."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:pendulum"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "isodate and pendulum both work with dates in Python; isodate parses ISO 8601 values while pendulum provides a datetime wrapper."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official gweis/isodate LICENSE file states BSD license terms for isodate.", source_url: "https://raw.githubusercontent.com/gweis/isodate/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official gweis/isodate release 0.7.2 publishes isodate version 0.7.2.", source_url: "https://github.com/gweis/isodate/releases/tag/0.7.2", source_tier: "tier1_official_primary", version_scope: "0.7.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official gweis/isodate pyproject.toml at HEAD defines the isodate package metadata.", source_url: "https://raw.githubusercontent.com/gweis/isodate/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official gweis/isodate releases page publishes the isodate release history."
    source_url: "https://github.com/gweis/isodate/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official gweis/isodate README describes isodate and its purpose."
    source_url: "https://raw.githubusercontent.com/gweis/isodate/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "isodate"
  install_command: "pip install isodate"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Gerhard Weis
  type: unknown
---

# isodate

## Overview
An ISO 8601 date/time/duration parser and formatter.

## When to use
- You are working on a pypi project and need: An ISO 8601 date/time/duration parser and formatter.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install isodate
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
- Latest stable recorded at creation: 0.7.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists isodate version 0.7.2 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/isodate/json | 2026-12-12 |
| `ev-002` | Demand evidence: 206,450,311 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/isodate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
