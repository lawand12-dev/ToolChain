---
schema_version: "2.0.0"
id: "tech:itsdangerous"
record_revision: 3
kind: "library"
name: "itsdangerous"
aliases: []
summary: "Safely pass data to untrusted environments and back."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "itsdangerous", github_repo: "pallets/itsdangerous"}
links:
  official_site: "https://itsdangerous.palletsprojects.com/"
  documentation: "https://itsdangerous.palletsprojects.com/en/stable/"
  repository: "https://github.com/pallets/itsdangerous"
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
  note: "Listed on the PyPI registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-06-24"},{"major":"1","status":"eol","released_at":"2018-10-27","snapshot_path":"knowledge/versions/tech-itsdangerous/1.md","migration_url":"https://pypi.org/pypi/itsdangerous/json"},{"major":"2","status":"current","released_at":"2021-05-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Safely pass data to untrusted environments and back."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:flask
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "itsdangerous is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:werkzeug"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "itsdangerous participates in the Flask and Werkzeug web stack for signed cookies and session data."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pallets/itsdangerous LICENSE.txt states BSD License license terms for itsdangerous.", source_url: "https://raw.githubusercontent.com/pallets/itsdangerous/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pallets/itsdangerous README describes itsdangerous and its usage.", source_url: "https://raw.githubusercontent.com/pallets/itsdangerous/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pallets/itsdangerous pyproject.toml declares the itsdangerous package metadata.", source_url: "https://raw.githubusercontent.com/pallets/itsdangerous/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pallets/itsdangerous releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/pallets/itsdangerous/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pallets/itsdangerous repository contains the itsdangerous source code."
    source_url: "https://github.com/pallets/itsdangerous"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pallets/itsdangerous release 2.2.0 publishes itsdangerous version 2.2.0."
    source_url: "https://github.com/pallets/itsdangerous/releases/tag/2.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.2.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Flask tutorial notes that Flask uses ItsDangerous behind the scenes."
    source_url: "https://flask.palletsprojects.com/en/stable/tutorial/next/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Werkzeug documentation describes Werkzeug as a WSGI utility library for Python web applications."
    source_url: "https://werkzeug.palletsprojects.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "itsdangerous"
  install_command: "pip install itsdangerous"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets
  type: company
  url: https://github.com/pallets
---

# itsdangerous

## Overview
Safely pass data to untrusted environments and back.

## When to use
- You are working on a pypi project and need: Safely pass data to untrusted environments and back.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install itsdangerous
```

## Configuration and usage
See the upstream documentation at https://itsdangerous.palletsprojects.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists itsdangerous version 2.2.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/itsdangerous/json | 2026-12-12 |
| `ev-002` | Demand evidence: 202,207,501 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/itsdangerous | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
