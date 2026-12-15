---
schema_version: "2.0.0"
id: "tech:questionary"
record_revision: 3
kind: "library"
name: "questionary"
aliases: []
summary: "Python library to build pretty command line user prompts ⭐️."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "questionary", github_repo: "tmbo/questionary"}
links:
  official_site: "https://questionary.readthedocs.io/"
  documentation: "https://github.com/tmbo/questionary/blob/HEAD/README.md"
  repository: "https://github.com/tmbo/questionary"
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
  note: "Listed on the PyPI registry at version 2.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-12-14"},{"major":"2","status":"current","released_at":"2023-08-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python library to build pretty command line user prompts ⭐️."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:prompt-toolkit
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Questionary is a Python library for building command line prompts."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:inquirer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Questionary provides interactive prompts for Python CLIs, while Inquirer provides interactive prompts for JavaScript CLIs."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tmbo/questionary LICENSE file is the license text for questionary (MIT).", source_url: "https://github.com/tmbo/questionary/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tmbo/questionary release 2.1.1 confirms version 2.1.1 of questionary.", source_url: "https://github.com/tmbo/questionary/releases/tag/2.1.1", source_tier: "tier1_official_primary", version_scope: "2.1.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD is the package manifest for questionary in the tmbo/questionary repository.", source_url: "https://github.com/tmbo/questionary/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tmbo/questionary release 2.1.1 is part of the published release history for questionary."
    source_url: "https://github.com/tmbo/questionary/releases/tag/2.1.1"
    source_tier: "tier1_official_primary"
    version_scope: "2.1.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml at HEAD lists prompt_toolkit among questionary's dependency fields."
    source_url: "https://github.com/tmbo/questionary/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for questionary in the tmbo/questionary repository."
    source_url: "https://github.com/tmbo/questionary/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "questionary"
  install_command: "pip install questionary"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Tom Bocklisch
  type: unknown
---

# questionary

## Overview
Python library to build pretty command line user prompts ⭐️.

## When to use
- You are working on a pypi project and need: Python library to build pretty command line user prompts ⭐️.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install questionary
```

## Configuration and usage
See the upstream documentation at https://questionary.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists questionary version 2.1.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/questionary/json | 2026-12-12 |
| `ev-002` | Demand evidence: 32,367,248 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/questionary | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
