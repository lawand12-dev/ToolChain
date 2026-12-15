---
schema_version: "2.0.0"
id: "tech:python-slugify"
record_revision: 3
kind: "library"
name: "python-slugify"
aliases: []
summary: "A Python slugify application that also handles Unicode."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "python-slugify", github_repo: "un33k/python-slugify"}
links:
  official_site: null
  documentation: "https://github.com/un33k/python-slugify/blob/HEAD/README.md"
  repository: "https://github.com/un33k/python-slugify"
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
  note: "Listed on the PyPI registry at version 9.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.2.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-10-15"},{"major":"1","status":"eol","released_at":"2015-04-15","snapshot_path":"knowledge/versions/tech-python-slugify/1.md","migration_url":"https://pypi.org/pypi/python-slugify/json"},{"major":"2","status":"eol","released_at":"2018-12-25","snapshot_path":"knowledge/versions/tech-python-slugify/2.md","migration_url":"https://pypi.org/pypi/python-slugify/json"},{"major":"3","status":"eol","released_at":"2019-03-03","snapshot_path":"knowledge/versions/tech-python-slugify/3.md","migration_url":"https://pypi.org/pypi/python-slugify/json"},{"major":"4","status":"eol","released_at":"2019-10-20","snapshot_path":"knowledge/versions/tech-python-slugify/4.md","migration_url":"https://pypi.org/pypi/python-slugify/json"},{"major":"5","status":"eol","released_at":"2021-04-30","snapshot_path":"knowledge/versions/tech-python-slugify/5.md","migration_url":"https://pypi.org/pypi/python-slugify/json"},{"major":"6","status":"eol","released_at":"2022-02-16","snapshot_path":"knowledge/versions/tech-python-slugify/6.md","migration_url":"https://pypi.org/pypi/python-slugify/json"},{"major":"7","status":"eol","released_at":"2022-11-18","snapshot_path":"knowledge/versions/tech-python-slugify/7.md","migration_url":"https://pypi.org/pypi/python-slugify/json"},{"major":"8","status":"unknown","released_at":"2023-01-28"},{"major":"9","status":"current","released_at":"2026-09-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python slugify application that also handles Unicode."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:text-unidecode
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "python-slugify is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:django"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "python-slugify generates URL slugs for Django models, views, and form-cleaned text."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official un33k/python-slugify LICENSE states MIT license terms for python-slugify.", source_url: "https://raw.githubusercontent.com/un33k/python-slugify/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official un33k/python-slugify README describes python-slugify and its usage.", source_url: "https://raw.githubusercontent.com/un33k/python-slugify/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official un33k/python-slugify pyproject.toml declares the python-slugify package metadata.", source_url: "https://raw.githubusercontent.com/un33k/python-slugify/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official un33k/python-slugify releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/un33k/python-slugify/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official un33k/python-slugify repository contains the python-slugify source code."
    source_url: "https://github.com/un33k/python-slugify"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official un33k/python-slugify pyproject.toml declares a dependency on text-unidecode>=1.3 for python-slugify."
    source_url: "https://raw.githubusercontent.com/un33k/python-slugify/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official un33k/python-slugify release v9.2.1 publishes python-slugify version 9.2.1."
    source_url: "https://github.com/un33k/python-slugify/releases/tag/v9.2.1"
    source_tier: "tier1_official_primary"
    version_scope: "9.2.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Django documentation describes Django as a Python web framework."
    source_url: "https://docs.djangoproject.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-slugify"
  install_command: "pip install python-slugify"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: un33k
  type: unknown
  url: https://github.com/un33k
---

# python-slugify

## Overview
A Python slugify application that also handles Unicode.

## When to use
- You are working on a pypi project and need: A Python slugify application that also handles Unicode.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-slugify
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
- Latest stable recorded at creation: 9.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-slugify version 9.2.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/python-slugify/json | 2026-12-12 |
| `ev-002` | Demand evidence: 85,577,951 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/python-slugify | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
