---
schema_version: "2.0.0"
id: "tech:tenacity"
record_revision: 3
kind: "library"
name: "tenacity"
aliases: []
summary: "General-purpose retrying library stopping, waiting and retrying calls with configurable strategies."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "tenacity", github_repo: "jd/tenacity"}
links:
  official_site: "https://tenacity.readthedocs.io"
  documentation: "https://tenacity.readthedocs.io/en/latest/"
  repository: "https://github.com/jd/tenacity"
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
  note: "Listed on the PyPI registry at version 9.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.2.1","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2016-08-25"},{"major":"3","status":"eol","released_at":"2016-08-26","snapshot_path":"knowledge/versions/tech-tenacity/3.md","migration_url":"https://pypi.org/pypi/tenacity/json"},{"major":"4","status":"eol","released_at":"2017-03-06","snapshot_path":"knowledge/versions/tech-tenacity/4.md","migration_url":"https://pypi.org/pypi/tenacity/json"},{"major":"5","status":"eol","released_at":"2018-08-20","snapshot_path":"knowledge/versions/tech-tenacity/5.md","migration_url":"https://pypi.org/pypi/tenacity/json"},{"major":"6","status":"eol","released_at":"2019-11-06","snapshot_path":"knowledge/versions/tech-tenacity/6.md","migration_url":"https://pypi.org/pypi/tenacity/json"},{"major":"7","status":"eol","released_at":"2021-03-03","snapshot_path":"knowledge/versions/tech-tenacity/7.md","migration_url":"https://pypi.org/pypi/tenacity/json"},{"major":"8","status":"unknown","released_at":"2021-07-08"},{"major":"9","status":"current","released_at":"2024-07-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: General-purpose retrying library stopping, waiting and retrying calls with configurable strategies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:requests"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tenacity retry decorators can wrap HTTP request calls made with Requests."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tenacity can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jd/tenacity LICENSE states Apache-2.0 license terms for tenacity.", source_url: "https://raw.githubusercontent.com/jd/tenacity/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jd/tenacity README describes tenacity and its usage.", source_url: "https://raw.githubusercontent.com/jd/tenacity/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jd/tenacity pyproject.toml declares the tenacity package metadata.", source_url: "https://raw.githubusercontent.com/jd/tenacity/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jd/tenacity releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/jd/tenacity/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jd/tenacity repository contains the tenacity source code."
    source_url: "https://github.com/jd/tenacity"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jd/tenacity release 9.2.1 publishes tenacity version 9.2.1."
    source_url: "https://github.com/jd/tenacity/releases/tag/9.2.1"
    source_tier: "tier1_official_primary"
    version_scope: "9.2.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Tenacity README describes Tenacity as an Apache-2.0 retrying library written in Python."
    source_url: "https://raw.githubusercontent.com/jd/tenacity/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Requests documentation describes a Python HTTP library for sending requests."
    source_url: "https://requests.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tenacity"
  install_command: "pip install tenacity"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jd
  type: unknown
  url: https://github.com/jd
---

# tenacity

## Overview
General-purpose retrying library stopping, waiting and retrying calls with configurable strategies.

## When to use
- You are working on a pypi project and need: General-purpose retrying library stopping, waiting and retrying calls with configurable strategies.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tenacity
```

## Configuration and usage
See the upstream documentation at https://tenacity.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tenacity version 9.2.1 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/tenacity/json | 2026-12-12 |
| `ev-002` | Demand evidence: 437,440,307 PyPI downloads last month (pypistats.org). | pypistats.org/packages/tenacity | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
