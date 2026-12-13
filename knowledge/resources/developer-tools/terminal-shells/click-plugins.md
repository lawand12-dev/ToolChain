---
schema_version: "2.0.0"
id: "tech:click-plugins"
record_revision: 2
kind: "library"
name: "click-plugins"
aliases: []
summary: "An extension module for click to enable registering CLI commands via setuptools entry-points."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "click-plugins", github_repo: "click-contrib/click-plugins"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/click-contrib/click-plugins"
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
  note: "Listed on the PyPI registry at version 1.1.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.1.1.2", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2015-07-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An extension module for click to enable registering CLI commands via setuptools entry-points."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:wheel
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists click-plugins version 1.1.1.2 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/click-plugins/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.1.1.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 60,636,260 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/click-plugins", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms click-plugins module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/click-plugins/json","source_tier":"tier2_registry_advisory","version_scope":"1.1.1.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:click-plugins: maintainer.name, maintainer.type (source: https://pypi.org/pypi/click-plugins/json).'
    source_url: https://pypi.org/pypi/click-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:click for tech:click-plugins: PyPI requires_dist of click-plugins@1.1.1.2: click>=4.0 (source: https://pypi.org/pypi/click-plugins/json).'
    source_url: https://pypi.org/pypi/click-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:click-plugins: PyPI requires_dist of click-plugins@1.1.1.2: pytest>=3.6; extra == "dev" (source: https://pypi.org/pypi/click-plugins/json).'
    source_url: https://pypi.org/pypi/click-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:click-plugins: PyPI requires_dist of click-plugins@1.1.1.2: pytest-cov; extra == "dev" (source: https://pypi.org/pypi/click-plugins/json).'
    source_url: https://pypi.org/pypi/click-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:wheel for tech:click-plugins: PyPI requires_dist of click-plugins@1.1.1.2: wheel; extra == "dev" (source: https://pypi.org/pypi/click-plugins/json).'
    source_url: https://pypi.org/pypi/click-plugins/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "click-plugins"
  install_command: "pip install click-plugins"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kevin Wurster, Sean Gillies
  type: unknown
---

# click-plugins

## Overview
An extension module for click to enable registering CLI commands via setuptools entry-points.

## When to use
- You are working on a pypi project and need: An extension module for click to enable registering CLI commands via setuptools entry-points.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install click-plugins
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
- Latest stable recorded at creation: 1.1.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists click-plugins version 1.1.1.2 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/click-plugins/json | 2026-12-12 |
| `ev-002` | Demand evidence: 60,636,260 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/click-plugins | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
