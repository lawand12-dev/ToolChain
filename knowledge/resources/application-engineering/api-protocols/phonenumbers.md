---
schema_version: "2.0.0"
id: "tech:phonenumbers"
record_revision: 3
kind: "library"
name: "phonenumbers"
aliases: []
summary: "Python version of Google's common library for parsing, formatting, storing and validating international phone numbers."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "phonenumbers", github_repo: "daviddrysdale/python-phonenumbers"}
links:
  official_site: null
  documentation: "https://github.com/daviddrysdale/python-phonenumbers/blob/HEAD/README.md"
  repository: "https://github.com/daviddrysdale/python-phonenumbers"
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
  note: "Listed on the PyPI registry at version 9.0.45 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.45","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2013-12-16"},{"major":"6","status":"eol","released_at":"2014-02-28","snapshot_path":"knowledge/versions/tech-phonenumbers/6.md","migration_url":"https://pypi.org/pypi/phonenumbers/json"},{"major":"7","status":"eol","released_at":"2014-11-02","snapshot_path":"knowledge/versions/tech-phonenumbers/7.md","migration_url":"https://pypi.org/pypi/phonenumbers/json"},{"major":"8","status":"unknown","released_at":"2016-12-14"},{"major":"9","status":"current","released_at":"2025-03-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python version of Google's common library for parsing, formatting, storing and validating international phone numbers."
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
  - target_id: "tech:django"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "phonenumbers can validate phone numbers entered in Django forms and models."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "phonenumbers can be tested with pytest test suites in Python projects."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official daviddrysdale/python-phonenumbers LICENSE states Apache-2.0 license terms for phonenumbers.", source_url: "https://raw.githubusercontent.com/daviddrysdale/python-phonenumbers/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official daviddrysdale/python-phonenumbers README describes phonenumbers and its usage.", source_url: "https://raw.githubusercontent.com/daviddrysdale/python-phonenumbers/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official daviddrysdale/python-phonenumbers release v9.0.45 publishes phonenumbers version 9.0.45.", source_url: "https://github.com/daviddrysdale/python-phonenumbers/releases/tag/v9.0.45", source_tier: "tier1_official_primary", version_scope: "9.0.45", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official daviddrysdale/python-phonenumbers releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/daviddrysdale/python-phonenumbers/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official daviddrysdale/python-phonenumbers repository contains the phonenumbers source code."
    source_url: "https://github.com/daviddrysdale/python-phonenumbers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official daviddrysdale/python-phonenumbers release v9.0.45 publishes phonenumbers version 9.0.45."
    source_url: "https://github.com/daviddrysdale/python-phonenumbers/releases/tag/v9.0.45"
    source_tier: "tier1_official_primary"
    version_scope: "9.0.45"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official phonenumbers README describes phonenumbers as a Python port of Google's libphonenumber library."
    source_url: "https://raw.githubusercontent.com/daviddrysdale/python-phonenumbers/HEAD/README.md"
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
    claim: "Official pytest documentation describes the pytest framework for writing and running Python tests."
    source_url: "https://docs.pytest.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "phonenumbers"
  install_command: "pip install phonenumbers"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: daviddrysdale
  type: unknown
  url: https://github.com/daviddrysdale
---

# phonenumbers

## Overview
Python version of Google's common library for parsing, formatting, storing and validating international phone numbers.

## When to use
- You are working on a pypi project and need: Python version of Google's common library for parsing, formatting, storing and validating international phone numbers.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install phonenumbers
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
- Latest stable recorded at creation: 9.0.45 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists phonenumbers version 9.0.45 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/phonenumbers/json | 2026-12-12 |
| `ev-002` | Demand evidence: 54,079,513 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/phonenumbers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
