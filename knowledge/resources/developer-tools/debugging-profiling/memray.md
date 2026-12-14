---
schema_version: "2.0.0"
id: "tech:memray"
record_revision: 1
kind: "developer_tool"
name: "memray"
aliases: []
summary: "A memory profiler for Python applications."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source"]
external_ids: {pypi_package: "memray", github_repo: "bloomberg/memray"}
links:
  official_site: null
  documentation: https://bloomberg.github.io/memray/
  repository: "https://github.com/bloomberg/memray"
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
  note: "Listed on the PyPI registry at version 1.21.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.21.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2022-04-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A memory profiler for Python applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:textual
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:greenlet
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists memray version 1.21.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/memray/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.21.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,722,590 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/memray", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:memray: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:memray: links.documentation (source: https://github.com/bloomberg/memray).'
    source_url: https://github.com/bloomberg/memray
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:memray: PyPI requires_dist of memray@1.21.0: jinja2>=2.9 (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:memray: PyPI requires_dist of memray@1.21.0: rich>=11.2.0 (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:textual for tech:memray: PyPI requires_dist of memray@1.21.0: textual>=0.41.0 (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:memray: PyPI requires_dist of memray@1.21.0: Cython; extra == "test" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:greenlet for tech:memray: PyPI requires_dist of memray@1.21.0: greenlet; python_version < "3.15" and extra == "test" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:memray: PyPI requires_dist of memray@1.21.0: pytest; extra == "test" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:memray: PyPI requires_dist of memray@1.21.0: pytest-cov; extra == "test" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:memray: PyPI requires_dist of memray@1.21.0: ipython; extra == "test" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:memray: PyPI requires_dist of memray@1.21.0: setuptools; extra == "test" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:memray: PyPI requires_dist of memray@1.21.0: packaging; extra == "test" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:memray: PyPI requires_dist of memray@1.21.0: sphinx; extra == "docs" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:memray: PyPI requires_dist of memray@1.21.0: mypy; extra == "lint" (source: https://pypi.org/pypi/memray/json).'
    source_url: https://pypi.org/pypi/memray/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/bloomberg/memray). README for bloomberg/memray describes “A memory profiler for Python applications.” (heading: Help us improve Memray!); install tokens seen: pip,…'
    source_url: https://github.com/bloomberg/memray
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Pablo Galindo Salgado, Matt Wozniski
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
    - homebrew
    - apt
  primary_workflows:
    - python_memory_profiling
    - leak_detection
  config_files:
    - pytest.ini
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# memray

## Overview
A memory profiler for Python applications.

## When to use
- You are working on a pypi project and need: A memory profiler for Python applications.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install memray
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
- Latest stable recorded at creation: 1.21.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists memray version 1.21.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/memray/json | 2026-12-12 |
| `ev-002` | Demand evidence: 8,722,590 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/memray | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
