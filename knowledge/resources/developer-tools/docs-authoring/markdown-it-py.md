---
schema_version: "2.0.0"
id: "tech:markdown-it-py"
record_revision: 2
kind: "library"
name: "markdown-it-py"
aliases: []
summary: markdown-it-py is a Python port of the well-used markdown-it and some of its associated plugins.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "markdown-it-py", github_repo: "executablebooks/markdown-it-py"}
links:
  official_site: "https://markdown-it-py.readthedocs.io"
  documentation: null
  repository: "https://github.com/executablebooks/markdown-it-py"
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
  note: "Listed on the PyPI registry at version 4.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-03-25"},{"major":"1","status":"eol","released_at":"2021-05-02","snapshot_path":"knowledge/versions/tech-markdown-it-py/1.md","migration_url":"https://pypi.org/pypi/markdown-it-py/json"},{"major":"2","status":"eol","released_at":"2021-12-03","snapshot_path":"knowledge/versions/tech-markdown-it-py/2.md","migration_url":"https://pypi.org/pypi/markdown-it-py/json"},{"major":"3","status":"eol","released_at":"2023-06-03","snapshot_path":"knowledge/versions/tech-markdown-it-py/3.md","migration_url":"https://pypi.org/pypi/markdown-it-py/json"},{"major":"4","status":"current","released_at":"2025-08-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python port of markdown-it."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:mistune
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:linkify-it-py
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:mdit-py-plugins
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists markdown-it-py version 4.3.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/markdown-it-py/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 661,635,752 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/markdown-it-py", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms markdown-it-py module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/markdown-it-py/json","source_tier":"tier2_registry_advisory","version_scope":"4.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:markdown-it-py: versions.tracked_majors (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:markdown-it-py: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/executablebooks/markdown-it-py).'
    source_url: https://github.com/executablebooks/markdown-it-py
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: psutil; extra == "benchmarking" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: pytest; extra == "benchmarking" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:markdown for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: markdown~=3.4; extra == "compare" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:mistune for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: mistune~=3.0; extra == "compare" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: coverage; extra == "coverage" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: pytest-cov; extra == "coverage" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:linkify-it-py for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: linkify-it-py<3,>=1; extra == "linkify" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:mdit-py-plugins for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: mdit-py-plugins>=0.5.0; extra == "plugins" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: pyyaml; extra == "rtd" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: sphinx; extra == "rtd" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: pytest-timeout; extra == "testing" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:markdown-it-py: PyPI requires_dist of markdown-it-py@4.3.0: requests; extra == "testing" (source: https://pypi.org/pypi/markdown-it-py/json).'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/markdown-it-py/json). pypi releases: major 0 last published 2021-02-06; major 3 first published 2023-06-03; zero publishes since || pypi releases: maj…'
    source_url: https://pypi.org/pypi/markdown-it-py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-019
    claim: 'Staging draft evidence: summary enriched from official page (source: https://markdown-it-py.readthedocs.io). Official docs: ''This is a Python port of the well used markdown-it, and some of its associated plugins.'''
    source_url: https://markdown-it-py.readthedocs.io
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "markdown-it-py"
  install_command: "pip install markdown-it-py"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: executablebooks
  type: company
  url: https://github.com/executablebooks
---

# markdown-it-py

## Overview
Python port of markdown-it.

## When to use
- You are working on a pypi project and need: Python port of markdown-it.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install markdown-it-py
```

## Configuration and usage
See the upstream documentation at https://markdown-it-py.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists markdown-it-py version 4.3.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/markdown-it-py/json | 2026-12-12 |
| `ev-002` | Demand evidence: 661,635,752 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/markdown-it-py | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
