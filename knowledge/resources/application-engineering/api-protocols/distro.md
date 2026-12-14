---
schema_version: "2.0.0"
id: "tech:distro"
record_revision: 2
kind: "library"
name: "distro"
aliases: []
summary: "Distro - an OS platform information API."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "distro", github_repo: "python-distro/distro"}
links:
  official_site: null
  documentation: https://distro.readthedocs.io/
  repository: "https://github.com/python-distro/distro"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2016-04-21"}, {major: "1", status: "current", released_at: "2016-09-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Distro - an OS platform information API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists distro version 1.9.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/distro/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.9.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 350,233,508 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/distro", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms distro module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/distro/json","source_tier":"tier2_registry_advisory","version_scope":"1.9.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:distro: maintainer.name, maintainer.type (source: https://pypi.org/pypi/distro/json).'
    source_url: https://pypi.org/pypi/distro/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:distro: links.documentation (source: https://github.com/python-distro/distro).'
    source_url: https://github.com/python-distro/distro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:distro: README: ''`distro` provides information about the OS distribution it runs on ... It is the recommended replacement for Python\''s original [`platform.linux_distribution`] function…'
    source_url: https://raw.githubusercontent.com/python-distro/distro/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "distro"
  install_command: "pip install distro"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Nir Cohen
  type: unknown
---

# distro

## Overview
Distro - an OS platform information API.

## When to use
- You are working on a pypi project and need: Distro - an OS platform information API.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install distro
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
- Latest stable recorded at creation: 1.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists distro version 1.9.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/distro/json | 2026-12-12 |
| `ev-002` | Demand evidence: 350,233,508 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/distro | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
