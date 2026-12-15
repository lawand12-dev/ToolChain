---
schema_version: "2.0.0"
id: "tech:pyperclip"
record_revision: 3
kind: "library"
name: "pyperclip"
aliases: []
summary: "A cross-platform clipboard module for Python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pyperclip", github_repo: "asweigart/pyperclip"}
links:
  official_site: null
  documentation: https://pypi.python.org/pypi/pyperclip
  repository: "https://github.com/asweigart/pyperclip"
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
  note: "Listed on the PyPI registry at version 1.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.11.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2013-12-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A cross-platform clipboard module for Python."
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
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:pip"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pyperclip is installed as a Python package with pip."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Clipboard handling implemented with pyperclip can be exercised in automated Python test suites run with pytest."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official asweigart/pyperclip LICENSE.txt file states BSD license terms for pyperclip.", source_url: "https://raw.githubusercontent.com/asweigart/pyperclip/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official asweigart/pyperclip releases page publishes the 1.x release history for pyperclip.", source_url: "https://github.com/asweigart/pyperclip/releases", source_tier: "tier1_official_primary", version_scope: "1.x", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official asweigart/pyperclip repository presents pyperclip: a cross-platform clipboard module for Python.", source_url: "https://github.com/asweigart/pyperclip", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official asweigart/pyperclip repository is the canonical source repository for pyperclip."
    source_url: "https://github.com/asweigart/pyperclip"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official asweigart/pyperclip releases page lists versioned pyperclip releases."
    source_url: "https://github.com/asweigart/pyperclip/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyperclip README describes pyperclip as a cross-platform Python clipboard module that works with Python 2 and 3."
    source_url: "https://raw.githubusercontent.com/asweigart/pyperclip/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyperclip"
  install_command: "pip install pyperclip"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: asweigart
  type: unknown
  url: https://github.com/asweigart
---

# pyperclip

## Overview
A cross-platform clipboard module for Python.

## When to use
- You are working on a pypi project and need: A cross-platform clipboard module for Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyperclip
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
- Latest stable recorded at creation: 1.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyperclip version 1.11.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/pyperclip/json | 2026-12-12 |
| `ev-002` | Demand evidence: 119,444,890 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pyperclip | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
