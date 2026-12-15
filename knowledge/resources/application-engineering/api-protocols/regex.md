---
schema_version: "2.0.0"
id: "tech:regex"
record_revision: 3
kind: "library"
name: "regex"
aliases: []
summary: "Alternative regular expression module, to replace re."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "regex", github_repo: "mrabarnett/mrab-regex"}
links:
  official_site: null
  documentation: "https://github.com/mrabarnett/mrab-regex/blob/HEAD/README.rst"
  repository: "https://github.com/mrabarnett/mrab-regex"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0 AND CNRI-Python", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 AND CNRI-Python licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2026.12.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2026.12.10","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-02-17"},{"major":"2014","status":"eol","released_at":"2014-01-10","snapshot_path":"knowledge/versions/tech-regex/2014.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2015","status":"eol","released_at":"2015-03-18","snapshot_path":"knowledge/versions/tech-regex/2015.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2016","status":"eol","released_at":"2016-01-10","snapshot_path":"knowledge/versions/tech-regex/2016.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2017","status":"eol","released_at":"2017-01-13","snapshot_path":"knowledge/versions/tech-regex/2017.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2018","status":"eol","released_at":"2018-01-10","snapshot_path":"knowledge/versions/tech-regex/2018.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2019","status":"eol","released_at":"2019-01-23","snapshot_path":"knowledge/versions/tech-regex/2019.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2020","status":"eol","released_at":"2020-01-07","snapshot_path":"knowledge/versions/tech-regex/2020.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2021","status":"eol","released_at":"2021-03-17","snapshot_path":"knowledge/versions/tech-regex/2021.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2022","status":"eol","released_at":"2022-01-18","snapshot_path":"knowledge/versions/tech-regex/2022.md","migration_url":"https://pypi.org/pypi/regex/json"},{"major":"2023","status":"unknown","released_at":"2023-03-22"},{"major":"2024","status":"unknown","released_at":"2024-04-16"},{"major":"2025","status":"unknown","released_at":"2025-07-29"},{"major":"2026","status":"current","released_at":"2026-01-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Alternative regular expression module, to replace re."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 AND CNRI-Python terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "regex can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pyparsing"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "regex handles pattern matching while pyparsing builds grammar-based parsers, making them alternative Python text-parsing tools."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mrabarnett/mrab-regex LICENSE.txt states Apache-2.0 AND CNRI-Python license terms for regex.", source_url: "https://raw.githubusercontent.com/mrabarnett/mrab-regex/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mrabarnett/mrab-regex README describes regex and its usage.", source_url: "https://raw.githubusercontent.com/mrabarnett/mrab-regex/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official mrabarnett/mrab-regex pyproject.toml declares the regex package metadata.", source_url: "https://raw.githubusercontent.com/mrabarnett/mrab-regex/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mrabarnett/mrab-regex releases page publishes the 2026.x release history used for tracked majors."
    source_url: "https://github.com/mrabarnett/mrab-regex/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mrabarnett/mrab-regex repository contains the regex source code."
    source_url: "https://github.com/mrabarnett/mrab-regex"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mrabarnett/mrab-regex release 2026.12.10 publishes regex version 2026.12.10."
    source_url: "https://github.com/mrabarnett/mrab-regex/releases/tag/2026.12.10"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.10"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official regex README describes a regex implementation backwards-compatible with Python's standard re module."
    source_url: "https://raw.githubusercontent.com/mrabarnett/mrab-regex/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyparsing documentation describes pyparsing as a Python parsing module."
    source_url: "https://pyparsing-docs.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "regex"
  install_command: "pip install regex"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mrabarnett
  type: unknown
  url: https://github.com/mrabarnett
---

# regex

## Overview
Alternative regular expression module, to replace re.

## When to use
- You are working on a pypi project and need: Alternative regular expression module, to replace re.

## When to avoid
- Your license policy cannot accept Apache-2.0 AND CNRI-Python terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install regex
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
- Latest stable recorded at creation: 2026.12.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists regex version 2026.12.10 under license Apache-2.0 AND CNRI-Python (accessed 2026-12-12). | pypi.org/pypi/regex/json | 2026-12-12 |
| `ev-002` | Demand evidence: 441,702,287 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/regex | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
