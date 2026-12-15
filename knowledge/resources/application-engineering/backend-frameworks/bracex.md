---
schema_version: "2.0.0"
id: "tech:bracex"
record_revision: 3
kind: "library"
name: "bracex"
aliases: []
summary: Bracex is a brace expanding library, a la Bash, for Python, used to generate arbitrary strings through brace expanding.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "bracex", github_repo: "facelessuser/bracex"}
links:
  official_site: null
  documentation: https://facelessuser.github.io/bracex/
  repository: "https://github.com/facelessuser/bracex"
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
  note: "Listed on the PyPI registry at version 3.2.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.2.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-05-17"},{"major":"2","status":"unknown","released_at":"2020-03-15"},{"major":"3","status":"current","released_at":"2026-06-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Bash style brace expander."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:micromatch"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bracex expands brace patterns into generated strings in Python, while Micromatch matches glob patterns with brace expansion in JavaScript."
    status: "conditional"
    evidence_ids: ["ev-009"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Brace expanding generates arbitrary strings, which can supply parameterized test cases in pytest suites."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official facelessuser/bracex LICENSE.md file states the MIT license terms for bracex.", source_url: "https://raw.githubusercontent.com/facelessuser/bracex/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official facelessuser/bracex README presents the bracex project.", source_url: "https://raw.githubusercontent.com/facelessuser/bracex/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official facelessuser/bracex release 3.2.4 confirms bracex version 3.2.4.", source_url: "https://github.com/facelessuser/bracex/releases/tag/3.2.4", source_tier: "tier1_official_primary", version_scope: "3.2.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official facelessuser/bracex releases page publishes the versioned release history for bracex."
    source_url: "https://github.com/facelessuser/bracex/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official facelessuser/bracex repository contains the bracex source code and project files."
    source_url: "https://github.com/facelessuser/bracex"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official facelessuser/bracex releases page lists versioned releases of bracex."
    source_url: "https://github.com/facelessuser/bracex/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official facelessuser/bracex README describes Bracex as a brace expanding library for Python."
    source_url: "https://raw.githubusercontent.com/facelessuser/bracex/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/facelessuser/bracex). README: ''Bracex is a brace expanding library (a la Bash) for Python. Brace expanding is used to generate arbitrary strings.'''
    source_url: https://github.com/facelessuser/bracex
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official micromatch/micromatch repository presents micromatch."
    source_url: "https://github.com/micromatch/micromatch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pytest-dev/pytest repository presents Pytest."
    source_url: "https://github.com/pytest-dev/pytest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "bracex"
  install_command: "pip install bracex"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: facelessuser
  type: unknown
  url: https://github.com/facelessuser
---

# bracex

## Overview
Bash style brace expander.

## When to use
- You are working on a pypi project and need: Bash style brace expander.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install bracex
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
- Latest stable recorded at creation: 3.2.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists bracex version 3.2.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/bracex/json | 2026-12-12 |
| `ev-002` | Demand evidence: 65,985,230 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/bracex | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
