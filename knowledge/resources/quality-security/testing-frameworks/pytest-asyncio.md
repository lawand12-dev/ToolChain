---
schema_version: "2.0.0"
id: "tech:pytest-asyncio"
record_revision: 2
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
  documentation: "https://pytest-asyncio.readthedocs.io/en/stable/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytest-asyncio pyproject.toml declares requires-python >=3.11 for its pytest plugin."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:anyio"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pytest-asyncio provides pytest support specifically for asyncio tests while AnyIO unifies asyncio and Trio including pytest plugin support."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pytest-dev/pytest-asyncio LICENSE contains Apache License 2.0 terms for pytest-asyncio.", source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-asyncio/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pytest-asyncio pyproject.toml describes the project as 'Pytest support for asyncio'.", source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-asyncio/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official pytest-dev/pytest-asyncio releases page publishes the pytest-asyncio release history used to track current majors."
    source_url: "https://github.com/pytest-dev/pytest-asyncio/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official pytest-asyncio pyproject.toml lists maintainers Tom Kuson and Michael Seifert."
    source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-asyncio/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pytest-asyncio pyproject.toml declares dependency pytest>=8.4 and requires-python >=3.11."
    source_url: "https://raw.githubusercontent.com/pytest-dev/pytest-asyncio/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
  - id: "ev-008"
    claim: "Official AnyIO GitHub repository describes a high-level asynchronous networking and concurrency framework presenting a unified asyncio/Trio API."
    source_url: "https://github.com/agronholm/anyio"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
