---
schema_version: "2.0.0"
id: "tech:python-json-logger"
record_revision: 3
kind: "library"
name: "python-json-logger"
aliases: []
summary: "JSON Log Formatter for the Python Logging Package."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {pypi_package: "python-json-logger", github_repo: "nhairs/python-json-logger"}
links:
  official_site: "https://nhairs.github.io/python-json-logger"
  documentation: "https://github.com/nhairs/python-json-logger/blob/HEAD/README.md"
  repository: "https://github.com/nhairs/python-json-logger"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-02-25"},{"major":"2","status":"eol","released_at":"2020-09-26","snapshot_path":"knowledge/versions/tech-python-json-logger/2.md","migration_url":"https://pypi.org/pypi/python-json-logger/json"},{"major":"3","status":"unknown","released_at":"2024-12-12"},{"major":"4","status":"current","released_at":"2025-10-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: JSON Log Formatter for the Python Logging Package."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:django"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "python-json-logger formats Python logging records as JSON for Django applications."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:structlog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "python-json-logger and structlog are alternative approaches to structured logging in Python applications."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official nhairs/python-json-logger LICENSE states BSD-2-Clause license terms for python-json-logger.", source_url: "https://raw.githubusercontent.com/nhairs/python-json-logger/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nhairs/python-json-logger README describes python-json-logger and its usage.", source_url: "https://raw.githubusercontent.com/nhairs/python-json-logger/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official nhairs/python-json-logger pyproject.toml declares the python-json-logger package metadata.", source_url: "https://raw.githubusercontent.com/nhairs/python-json-logger/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nhairs/python-json-logger releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/nhairs/python-json-logger/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nhairs/python-json-logger repository contains the python-json-logger source code."
    source_url: "https://github.com/nhairs/python-json-logger"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nhairs/python-json-logger release v4.2.0 publishes python-json-logger version 4.2.0."
    source_url: "https://github.com/nhairs/python-json-logger/releases/tag/v4.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.2.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-json-logger README describes producing JSON logs with Python's logging package."
    source_url: "https://raw.githubusercontent.com/nhairs/python-json-logger/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Django documentation describes Django as a Python web framework."
    source_url: "https://docs.djangoproject.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official structlog documentation describes structlog for Python logging."
    source_url: "https://www.structlog.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-json-logger"
  install_command: "pip install python-json-logger"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: nhairs
  type: unknown
  url: https://github.com/nhairs
---

# python-json-logger

## Overview
JSON Log Formatter for the Python Logging Package.

## When to use
- You are working on a pypi project and need: JSON Log Formatter for the Python Logging Package.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-json-logger
```

## Configuration and usage
See the upstream documentation at https://nhairs.github.io/python-json-logger; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-json-logger version 4.2.0 under license BSD-2-Clause (accessed 2026-12-12). | pypi.org/pypi/python-json-logger/json | 2026-12-12 |
| `ev-002` | Demand evidence: 105,909,752 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/python-json-logger | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
