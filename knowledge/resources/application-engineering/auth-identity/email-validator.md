---
schema_version: "2.0.0"
id: "tech:email-validator"
record_revision: 3
kind: "library"
name: "email-validator"
aliases: []
summary: "A robust email address syntax and deliverability validation library."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "email-validator", github_repo: "JoshData/python-email-validator"}
links:
  official_site: null
  documentation: "https://github.com/JoshData/python-email-validator/blob/HEAD/README.md"
  repository: "https://github.com/JoshData/python-email-validator"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "The Unlicense (Unlicense)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "The Unlicense (Unlicense) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-06-15"},{"major":"1","status":"unknown","released_at":"2015-09-05"},{"major":"2","status":"current","released_at":"2023-04-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A robust email address syntax and deliverability validation library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept The Unlicense (Unlicense) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "email-validator runs in Python applications that validate email addresses."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:pydantic"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "email-validator provides the email address validation used with Pydantic email types."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official email-validator LICENSE file releases the software into the public domain under Unlicense terms.", source_url: "https://raw.githubusercontent.com/JoshData/python-email-validator/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.4.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official email-validator README describes a robust email address syntax and deliverability validation library for Python.", source_url: "https://github.com/JoshData/python-email-validator/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official email-validator setup.cfg defines the email-validator package metadata with Unlicense license metadata.", source_url: "https://raw.githubusercontent.com/JoshData/python-email-validator/HEAD/setup.cfg", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official JoshData/python-email-validator releases page publishes the project versioned release history."
    source_url: "https://github.com/JoshData/python-email-validator/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official email-validator setup.cfg lists dnspython>=2.0.0 under install_requires."
    source_url: "https://raw.githubusercontent.com/JoshData/python-email-validator/HEAD/setup.cfg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official JoshData/python-email-validator releases page lists published releases used to track the current release line."
    source_url: "https://github.com/JoshData/python-email-validator/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Python website is the home of the Python programming language."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Pydantic documentation describes Pydantic as a data validation library for Python using type annotations."
    source_url: "https://docs.pydantic.dev/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "email-validator"
  install_command: "pip install email-validator"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Joshua Tauberer
  type: unknown
---

# email-validator

## Overview
A robust email address syntax and deliverability validation library.

## When to use
- You are working on a pypi project and need: A robust email address syntax and deliverability validation library.

## When to avoid
- Your license policy cannot accept The Unlicense (Unlicense) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install email-validator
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
- Latest stable recorded at creation: 2.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists email-validator version 2.4.0 under license The Unlicense (Unlicense) (accessed 2026-12-12). | pypi.org/pypi/email-validator/json | 2026-12-12 |
| `ev-002` | Demand evidence: 250,679,866 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/email-validator | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
