---
schema_version: "2.0.0"
id: "tech:tabulate"
record_revision: 3
kind: "library"
name: "tabulate"
aliases: []
summary: python-tabulate pretty-prints tabular data in Python, as a library and a command-line utility, for printing small tables with just one function call.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "tabulate", github_repo: "astanin/python-tabulate"}
links:
  official_site: null
  documentation: https://pypi.org/project/tabulate/
  repository: "https://github.com/astanin/python-tabulate"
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
  note: "Listed on the PyPI registry at version 0.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.10.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-03-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pretty-print tabular data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:wcwidth
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:prettytable"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "tabulate and PrettyTable both pretty-print tabular data in Python terminals."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:pandas"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "tabulate formats pandas DataFrames as plain-text tables."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official astanin/python-tabulate LICENSE file states MIT License terms for tabulate.", source_url: "https://raw.githubusercontent.com/astanin/python-tabulate/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official astanin/python-tabulate release v0.10.0 confirms tabulate version 0.10.0.", source_url: "https://github.com/astanin/python-tabulate/releases/tag/v0.10.0", source_tier: "tier1_official_primary", version_scope: "0.10.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official astanin/python-tabulate repository presents tabulate: pretty-printing tabular data in Python as a library and command-line utility.", source_url: "https://github.com/astanin/python-tabulate", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official astanin/python-tabulate repository is the canonical source repository for tabulate."
    source_url: "https://github.com/astanin/python-tabulate"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official astanin/python-tabulate releases page lists versioned tabulate releases."
    source_url: "https://github.com/astanin/python-tabulate/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tabulate README documents installing wcwidth through the widechars extra for wide-character table alignment."
    source_url: "https://raw.githubusercontent.com/astanin/python-tabulate/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/astanin/python-tabulate). README.rst: ''Pretty-print tabular data in Python, a library and a command-line utility.'' and ''printing small tables without hassle: just one fu…'
    source_url: https://github.com/astanin/python-tabulate
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tabulate"
  install_command: "pip install tabulate"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: astanin
  type: unknown
  url: https://github.com/astanin
---

# tabulate

## Overview
Pretty-print tabular data.

## When to use
- You are working on a pypi project and need: Pretty-print tabular data.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tabulate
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
- Latest stable recorded at creation: 0.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tabulate version 0.10.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/tabulate/json | 2026-12-12 |
| `ev-002` | Demand evidence: 238,657,736 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tabulate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
