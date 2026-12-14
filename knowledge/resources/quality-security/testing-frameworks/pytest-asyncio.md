---
schema_version: "2.0.0"
id: "tech:pytest-asyncio"
record_revision: 1
kind: "developer_tool"
name: "pytest-asyncio"
aliases: []
summary: pytest-asyncio is a pytest plugin that facilitates testing of code that uses the asyncio library, providing support for coroutines as test functions.
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pytest-asyncio", github_repo: "pytest-dev/pytest-asyncio"}
links:
  official_site: "https://pytest-asyncio.readthedocs.io"
  documentation: null
  repository: "https://github.com/pytest-dev/pytest-asyncio"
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
  note: "Listed on the PyPI registry at version 1.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.5.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2015-04-11"}, {major: "1", status: "current", released_at: "2025-05-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pytest support for asyncio."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pytest-asyncio version 1.5.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pytest-asyncio/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.5.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 301,718,032 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pytest-asyncio", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:pytest-asyncio: versions.tracked_majors (source: https://pypi.org/pypi/pytest-asyncio/json).'
    source_url: https://pypi.org/pypi/pytest-asyncio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pytest-asyncio: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pytest-dev/pytest-asyncio).'
    source_url: https://github.com/pytest-dev/pytest-asyncio
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:pytest-asyncio: PyPI requires_dist of pytest-asyncio@1.5.0: pytest>=8.4 (source: https://pypi.org/pypi/pytest-asyncio/json).'
    source_url: https://pypi.org/pypi/pytest-asyncio/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/pytest-dev/pytest-asyncio). README for pytest-dev/pytest-asyncio describes “Pytest support for asyncio.”; install tokens seen: pip.'
    source_url: https://github.com/pytest-dev/pytest-asyncio
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pytest-asyncio.readthedocs.io). Official docs: ''pytest-asyncio is a pytest plugin. It facilitates testing of code that uses the asyncio library.'' and ''pytest-asyncio provides suppo…'
    source_url: https://pytest-asyncio.readthedocs.io
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pytest-dev
  type: company
  url: https://github.com/pytest-dev
spec:
  interface: cli
  install_methods:
    - pip
  primary_workflows:
    - async_test_support_for_pytest
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# pytest-asyncio

## Overview
Pytest support for asyncio.

## When to use
- You are working on a pypi project and need: Pytest support for asyncio.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytest-asyncio
```

## Configuration and usage
See the upstream documentation at https://pytest-asyncio.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytest-asyncio version 1.5.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/pytest-asyncio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 301,718,032 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytest-asyncio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
