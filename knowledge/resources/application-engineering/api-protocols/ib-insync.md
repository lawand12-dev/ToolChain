---
schema_version: "2.0.0"
id: "tech:ib-insync"
record_revision: 3
kind: "library"
name: "ib-insync"
aliases: []
summary: "Python sync/async framework for Interactive Brokers API."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "ib-insync", github_repo: "erdewit/ib_insync"}
links:
  official_site: null
  documentation: "https://github.com/erdewit/ib_insync/blob/HEAD/README.rst"
  repository: "https://github.com/erdewit/ib_insync"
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
  note: "Listed on the PyPI registry at version 0.9.86 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.9.86", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-07-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python sync/async framework for Interactive Brokers API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "IB-insync is a Python framework for the Interactive Brokers API."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pandas"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Traders commonly load IB-insync market data into pandas for analysis."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:nest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official erdewit/ib_insync LICENSE file states BSD 2-Clause License terms for ib-insync.", source_url: "https://raw.githubusercontent.com/erdewit/ib_insync/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official erdewit/ib_insync setup.py describes ib-insync as a Python sync/async framework for Interactive Brokers API.", source_url: "https://raw.githubusercontent.com/erdewit/ib_insync/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official erdewit/ib_insync setup.py uses README.rst as the package long description.", source_url: "https://raw.githubusercontent.com/erdewit/ib_insync/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official erdewit/ib_insync releases page publishes the ib-insync release history."
    source_url: "https://github.com/erdewit/ib_insync/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official erdewit/ib_insync setup.py lists nest_asyncio in install_requires."
    source_url: "https://raw.githubusercontent.com/erdewit/ib_insync/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ib-insync"
  install_command: "pip install ib-insync"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ewald R. de Wit
  type: unknown
---

# ib-insync

## Overview
Python sync/async framework for Interactive Brokers API.

## When to use
- You are working on a pypi project and need: Python sync/async framework for Interactive Brokers API.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ib-insync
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
- Latest stable recorded at creation: 0.9.86 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ib-insync version 0.9.86 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/ib-insync/json | 2026-12-12 |
| `ev-002` | Demand evidence: 406,149 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/ib-insync | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
