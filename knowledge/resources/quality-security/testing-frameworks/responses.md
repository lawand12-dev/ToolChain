---
schema_version: "2.0.0"
id: "tech:responses"
record_revision: 1
kind: "developer_tool"
name: "responses"
aliases: []
summary: "A utility library for mocking out the `requests` Python library."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["python"]
external_ids: {pypi_package: "responses", github_repo: "getsentry/responses"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/getsentry/responses"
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
  note: "Listed on the PyPI registry at version 0.26.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-11-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A utility library for mocking out the `requests` Python library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:urllib3
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pyyaml
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists responses version 0.26.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/responses/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.26.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 76,956,450 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/responses", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/getsentry/responses/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states Apache-2.0 license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/getsentry/responses", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:responses: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/responses/json).'
    source_url: https://pypi.org/pypi/responses/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:responses: PyPI requires_dist of responses@0.26.3: requests<3.0,>=2.30.0 (source: https://pypi.org/pypi/responses/json).'
    source_url: https://pypi.org/pypi/responses/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:responses: PyPI requires_dist of responses@0.26.3: urllib3<3.0,>=1.25.10 (source: https://pypi.org/pypi/responses/json).'
    source_url: https://pypi.org/pypi/responses/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:responses: PyPI requires_dist of responses@0.26.3: pyyaml (source: https://pypi.org/pypi/responses/json).'
    source_url: https://pypi.org/pypi/responses/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/getsentry/responses). README for getsentry/responses describes “A utility library for mocking out the requests Python library.”; install tokens seen: pip; config f…'
    source_url: https://github.com/getsentry/responses
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
maintainer:
  name: David Cramer
  type: unknown
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - requests_http_mocking
    - outgoing_http_interception
  config_files:
    - mypy.ini
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# responses

## Overview
A utility library for mocking out the `requests` Python library.

## When to use
- You are working on a pypi project and need: A utility library for mocking out the `requests` Python library.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install responses
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists responses version 0.26.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/responses/json | 2026-12-12 |
| `ev-002` | Demand evidence: 76,956,450 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/responses | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
