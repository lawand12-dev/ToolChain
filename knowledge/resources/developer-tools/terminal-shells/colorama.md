---
schema_version: "2.0.0"
id: "tech:colorama"
record_revision: 3
kind: "library"
name: "colorama"
aliases: []
summary: colorama makes ANSI escape character sequences for producing colored terminal text and cursor positioning work under MS Windows.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "colorama", github_repo: "tartley/colorama"}
links:
  official_site: null
  documentation: "https://github.com/tartley/colorama/blob/HEAD/README.rst"
  repository: "https://github.com/tartley/colorama"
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
  note: "Listed on the PyPI registry at version 0.4.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.6", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2010-04-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Cross-platform colored terminal text."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:termcolor"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Colorama and termcolor both colour terminal text from Python; colorama chiefly targets Windows ANSI support."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Colorama enables coloured terminal output in Python test runs under pytest on Windows."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.txt file in tartley/colorama states BSD license terms for colorama.", source_url: "https://raw.githubusercontent.com/tartley/colorama/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "0.4.6", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in tartley/colorama describes Colorama as making ANSI escape sequences work on Windows.", source_url: "https://raw.githubusercontent.com/tartley/colorama/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml in tartley/colorama at HEAD lists the colorama package metadata.", source_url: "https://raw.githubusercontent.com/tartley/colorama/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.4.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tartley/colorama releases page publishes the version release history for colorama."
    source_url: "https://github.com/tartley/colorama/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tartley/colorama repository is the project home of colorama."
    source_url: "https://github.com/tartley/colorama"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README.rst in tartley/colorama states it provides a simple cross-platform API for printing colored terminal text from Python."
    source_url: "https://raw.githubusercontent.com/tartley/colorama/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/tartley/colorama). README.rst: ''Makes ANSI escape character sequences (for producing colored terminal text and cursor positioning) work under MS Windows.'''
    source_url: https://github.com/tartley/colorama
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official termcolor/termcolor repository is the project home of termcolor."
    source_url: "https://github.com/termcolor/termcolor"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pytest site is the project home of pytest."
    source_url: "https://pytest.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "colorama"
  install_command: "pip install colorama"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tartley
  type: unknown
  url: https://github.com/tartley
---

# colorama

## Overview
Cross-platform colored terminal text.

## When to use
- You are working on a pypi project and need: Cross-platform colored terminal text.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install colorama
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
- Latest stable recorded at creation: 0.4.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists colorama version 0.4.6 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/colorama/json | 2026-12-12 |
| `ev-002` | Demand evidence: 304,201,843 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/colorama | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
