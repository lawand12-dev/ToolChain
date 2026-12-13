---
schema_version: "2.0.0"
id: "tech:asttokens"
record_revision: 2
kind: "library"
name: "asttokens"
aliases: []
summary: "Annotate AST trees with source code positions."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["python"]
external_ids: {pypi_package: "asttokens", github_repo: "gristlabs/asttokens"}
links:
  official_site: "https://asttokens.readthedocs.io/en/latest/index.html"
  documentation: null
  repository: "https://github.com/gristlabs/asttokens"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states Apache-2.0 license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.2", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2024-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Annotate AST trees with source code positions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists asttokens version 3.0.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/asttokens/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 120,248,071 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/asttokens", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/asttokens/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/gristlabs/asttokens/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repo About/Resources states Apache-2.0 license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/gristlabs/asttokens", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-006","claim":"PyPI registry confirms asttokens module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/asttokens/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.2","observed_at":"2026-12-12"}
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:asttokens: maintainer.name, maintainer.type (source: https://pypi.org/pypi/asttokens/json).'
    source_url: https://pypi.org/pypi/asttokens/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:asttokens: PyPI requires_dist of asttokens@3.0.2: pytest<9.0; extra == "test" (source: https://pypi.org/pypi/asttokens/json).'
    source_url: https://pypi.org/pypi/asttokens/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:asttokens: PyPI requires_dist of asttokens@3.0.2: pytest-cov; extra == "test" (source: https://pypi.org/pypi/asttokens/json).'
    source_url: https://pypi.org/pypi/asttokens/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:asttokens: PyPI requires_dist of asttokens@3.0.2: pytest-xdist; extra == "test" (source: https://pypi.org/pypi/asttokens/json).'
    source_url: https://pypi.org/pypi/asttokens/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "asttokens"
  install_command: "pip install asttokens"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Dmitry Sagalovskiy, Grist Labs
  type: unknown
---

# asttokens

## Overview
Annotate AST trees with source code positions.

## When to use
- You are working on a pypi project and need: Annotate AST trees with source code positions.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install asttokens
```

## Configuration and usage
See the upstream documentation at https://asttokens.readthedocs.io/en/latest/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists asttokens version 3.0.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/asttokens/json | 2026-12-12 |
| `ev-002` | Demand evidence: 120,248,071 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/asttokens | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
