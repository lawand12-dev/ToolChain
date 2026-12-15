---
schema_version: "2.0.0"
id: "tech:validators"
record_revision: 3
kind: "library"
name: "validators"
aliases: []
summary: 'validators is a Python data validation library for humans: validating a simple value, such as an email address, requires no schema or form definition.'
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "validators", github_repo: "python-validators/validators"}
links:
  official_site: "https://nandgator.github.io/pyvalidators"
  documentation: "https://github.com/python-validators/validators/blob/HEAD/README.md"
  repository: "https://github.com/python-validators/validators"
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
  note: "Listed on the PyPI registry at version 0.36.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.36.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-10-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python Data Validation for Humans™."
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
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:pydantic"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Validators and Pydantic both validate Python data; Validators provides standalone validator functions while Pydantic validates typed models."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Validators functions can check request and form data in FastAPI applications before handling."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-validators/validators LICENSE.txt file states MIT license terms.", source_url: "https://raw.githubusercontent.com/python-validators/validators/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-validators/validators release 0.36.0 confirms version 0.36.0.", source_url: "https://github.com/python-validators/validators/releases/tag/0.36.0", source_tier: "tier1_official_primary", version_scope: "0.36.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official validators pyproject.toml manifest at HEAD names the project validators and describes Python Data Validation for Humans.", source_url: "https://raw.githubusercontent.com/python-validators/validators/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-validators/validators releases page publishes the 0.x release history."
    source_url: "https://github.com/python-validators/validators/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-validators/validators repository hosts the source code for validators."
    source_url: "https://github.com/python-validators/validators"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official validators README documents Python data validation helpers."
    source_url: "https://raw.githubusercontent.com/python-validators/validators/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/python-validators/validators). README: ''# validators - Python Data Validation for Humans™''; ''I wanted to create a simple validation library where validating a simple val…'
    source_url: https://github.com/python-validators/validators
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "validators"
  install_command: "pip install validators"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-validators
  type: company
  url: https://github.com/python-validators
---

# validators

## Overview
Python Data Validation for Humans™.

## When to use
- You are working on a pypi project and need: Python Data Validation for Humans™.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install validators
```

## Configuration and usage
See the upstream documentation at https://nandgator.github.io/pyvalidators; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.36.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists validators version 0.36.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/validators/json | 2026-12-12 |
| `ev-002` | Demand evidence: 26,775,388 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/validators | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
