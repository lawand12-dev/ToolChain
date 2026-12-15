---
schema_version: "2.0.0"
id: "tech:pyfiglet"
record_revision: 3
kind: "library"
name: "pyfiglet"
aliases: []
summary: pyfiglet is a full port of FIGlet into pure Python that takes ASCII text and renders it in ASCII art fonts.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "pyfiglet", github_repo: "pwaller/pyfiglet"}
links:
  official_site: null
  documentation: "https://github.com/pwaller/pyfiglet/blob/HEAD/README.md"
  repository: "https://github.com/pwaller/pyfiglet"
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
  note: "Listed on the PyPI registry at version 1.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.0.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-09-14"},{"major":"1","status":"current","released_at":"2023-09-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-python FIGlet implementation."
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
    evidence_ids: ["ev-006"]
  - target_id: "tech:colorama"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pyfiglet renders ASCII art text for terminals, where colorama provides cross-platform terminal colors."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:pip"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pyfiglet is distributed as a PyPI package installed with pip."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pwaller/pyfiglet LICENSE file is the license text for pyfiglet (MIT).", source_url: "https://github.com/pwaller/pyfiglet/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pwaller/pyfiglet release v1.0.4 confirms version 1.0.4 of pyfiglet.", source_url: "https://github.com/pwaller/pyfiglet/releases/tag/v1.0.4", source_tier: "tier1_official_primary", version_scope: "1.0.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD is the package manifest for pyfiglet in the pwaller/pyfiglet repository.", source_url: "https://github.com/pwaller/pyfiglet/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pwaller/pyfiglet release v1.0.4 is part of the published release history for pyfiglet."
    source_url: "https://github.com/pwaller/pyfiglet/releases/tag/v1.0.4"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.4"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README at HEAD presents pyfiglet as a full port of FIGlet into pure Python that renders ASCII art fonts."
    source_url: "https://github.com/pwaller/pyfiglet/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD describes pyfiglet as a full port of FIGlet into pure Python that renders ASCII art fonts."
    source_url: "https://github.com/pwaller/pyfiglet/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pwaller/pyfiglet). README: ''pyfiglet is a full port of FIGlet into pure python. It takes ASCII text and renders it in ASCII art fonts''.'
    source_url: https://github.com/pwaller/pyfiglet
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyfiglet"
  install_command: "pip install pyfiglet"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Peter Waller (Thanks to Christopher Jones and Stefano Rivera)
  type: unknown
---

# pyfiglet

## Overview
Pure-python FIGlet implementation.

## When to use
- You are working on a pypi project and need: Pure-python FIGlet implementation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyfiglet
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
- Latest stable recorded at creation: 1.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyfiglet version 1.0.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pyfiglet/json | 2026-12-12 |
| `ev-002` | Demand evidence: 6,943,008 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/pyfiglet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
