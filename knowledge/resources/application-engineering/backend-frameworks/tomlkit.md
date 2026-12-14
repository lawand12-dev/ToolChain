---
schema_version: "2.0.0"
id: "tech:tomlkit"
record_revision: 2
kind: "library"
name: "tomlkit"
aliases: []
summary: 'TOML Kit is a style-preserving TOML library for Python: its 1.1.0-compliant parser preserves comments, indentation, whitespace and element ordering, accessible via an intuitive API.'
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "tomlkit", github_repo: "python-poetry/tomlkit"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/python-poetry/tomlkit"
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
  note: "Listed on the PyPI registry at version 0.15.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.15.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-07-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Style preserving TOML library."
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
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists tomlkit version 0.15.3 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/tomlkit/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.15.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 638,076,867 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/tomlkit", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms tomlkit module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/tomlkit/json","source_tier":"tier2_registry_advisory","version_scope":"0.15.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tomlkit: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/tomlkit/json).'
    source_url: https://pypi.org/pypi/tomlkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:tomlkit: README heading: ''# TOML Kit - Style-preserving TOML library for Python'' (source: https://raw.githubusercontent.com/python-poetry/tomlkit/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/python-poetry/tomlkit/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python-poetry/tomlkit). README: ''# TOML Kit - Style-preserving TOML library for Python''; ''It includes a parser that preserves all comments, indentations, whitespace and…'
    source_url: https://github.com/python-poetry/tomlkit
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tomlkit"
  install_command: "pip install tomlkit"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Sébastien Eustace
  type: unknown
---

# tomlkit

## Overview
Style preserving TOML library.

## When to use
- You are working on a pypi project and need: Style preserving TOML library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tomlkit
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
- Latest stable recorded at creation: 0.15.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tomlkit version 0.15.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/tomlkit/json | 2026-12-12 |
| `ev-002` | Demand evidence: 638,076,867 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tomlkit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
