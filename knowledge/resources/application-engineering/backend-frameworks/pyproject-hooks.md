---
schema_version: "2.0.0"
id: "tech:pyproject-hooks"
record_revision: 2
kind: "library"
name: "pyproject-hooks"
aliases: []
summary: "Wrappers to call pyproject.toml-based build backend hooks."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pyproject-hooks", github_repo: "pypa/pyproject-hooks"}
links:
  official_site: "https://pyproject-hooks.readthedocs.io/"
  documentation: null
  repository: "https://github.com/pypa/pyproject-hooks"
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
  note: "Listed on the PyPI registry at version 1.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.3.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-12-03"}, {major: "1", status: "current", released_at: "2022-11-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Wrappers to call pyproject.toml-based build backend hooks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pip
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyproject-hooks version 1.3.3 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pyproject-hooks/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.3.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 106,222,944 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pyproject-hooks", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pyproject-hooks module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pyproject-hooks/json","source_tier":"tier2_registry_advisory","version_scope":"1.3.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pyproject-hooks: versions.tracked_majors (source: https://pypi.org/pypi/pyproject-hooks/json).'
    source_url: https://pypi.org/pypi/pyproject-hooks/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pyproject-hooks: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pypa/pyproject-hooks).'
    source_url: https://github.com/pypa/pyproject-hooks
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:pip for tech:pyproject-hooks: README title ''``pyproject-hooks``'' + ''This is an underlying piece for `pip`, `build` and other "build frontends" use to call "build backends" within them.'' (This =…'
    source_url: https://raw.githubusercontent.com/pypa/pyproject-hooks/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyproject-hooks"
  install_command: "pip install pyproject-hooks"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pypa
  type: company
  url: https://github.com/pypa
---

# pyproject-hooks

## Overview
Wrappers to call pyproject.toml-based build backend hooks.

## When to use
- You are working on a pypi project and need: Wrappers to call pyproject.toml-based build backend hooks.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyproject-hooks
```

## Configuration and usage
See the upstream documentation at https://pyproject-hooks.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyproject-hooks version 1.3.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pyproject-hooks/json | 2026-12-12 |
| `ev-002` | Demand evidence: 106,222,944 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pyproject-hooks | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
