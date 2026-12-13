---
schema_version: "2.0.0"
id: "tech:mdit-py-plugins"
record_revision: 2
kind: "library"
name: "mdit-py-plugins"
aliases: []
summary: "Collection of plugins for markdown-it-py."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "mdit-py-plugins", github_repo: "executablebooks/mdit-py-plugins"}
links:
  official_site: "https://mdit-py-plugins.readthedocs.io"
  documentation: null
  repository: "https://github.com/executablebooks/mdit-py-plugins"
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
  note: "Listed on the PyPI registry at version 0.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-12-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Collection of plugins for markdown-it-py."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:markdown-it-py
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mdit-py-plugins version 0.7.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/mdit-py-plugins/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 78,140,753 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/mdit-py-plugins", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms mdit-py-plugins module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mdit-py-plugins/json","source_tier":"tier2_registry_advisory","version_scope":"0.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mdit-py-plugins: versions.tracked_majors (source: https://pypi.org/pypi/mdit-py-plugins/json).'
    source_url: https://pypi.org/pypi/mdit-py-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mdit-py-plugins: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/executablebooks/mdit-py-plugins).'
    source_url: https://github.com/executablebooks/mdit-py-plugins
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:markdown-it-py for tech:mdit-py-plugins: PyPI requires_dist of mdit-py-plugins@0.7.0: markdown-it-py<5.0.0,>=3.0.0 (source: https://pypi.org/pypi/mdit-py-plugins/json).'
    source_url: https://pypi.org/pypi/mdit-py-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:mdit-py-plugins: PyPI requires_dist of mdit-py-plugins@0.7.0: coverage; extra == "testing" (source: https://pypi.org/pypi/mdit-py-plugins/json).'
    source_url: https://pypi.org/pypi/mdit-py-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:mdit-py-plugins: PyPI requires_dist of mdit-py-plugins@0.7.0: pytest; extra == "testing" (source: https://pypi.org/pypi/mdit-py-plugins/json).'
    source_url: https://pypi.org/pypi/mdit-py-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:mdit-py-plugins: PyPI requires_dist of mdit-py-plugins@0.7.0: pytest-cov; extra == "testing" (source: https://pypi.org/pypi/mdit-py-plugins/json).'
    source_url: https://pypi.org/pypi/mdit-py-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:mdit-py-plugins: PyPI requires_dist of mdit-py-plugins@0.7.0: pytest-timeout; extra == "testing" (source: https://pypi.org/pypi/mdit-py-plugins/json).'
    source_url: https://pypi.org/pypi/mdit-py-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mdit-py-plugins"
  install_command: "pip install mdit-py-plugins"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: executablebooks
  type: company
  url: https://github.com/executablebooks
---

# mdit-py-plugins

## Overview
Collection of plugins for markdown-it-py.

## When to use
- You are working on a pypi project and need: Collection of plugins for markdown-it-py.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mdit-py-plugins
```

## Configuration and usage
See the upstream documentation at https://mdit-py-plugins.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mdit-py-plugins version 0.7.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/mdit-py-plugins/json | 2026-12-12 |
| `ev-002` | Demand evidence: 78,140,753 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/mdit-py-plugins | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
