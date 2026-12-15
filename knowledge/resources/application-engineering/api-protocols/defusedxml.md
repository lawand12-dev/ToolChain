---
schema_version: "2.0.0"
id: "tech:defusedxml"
record_revision: 3
kind: "library"
name: "defusedxml"
aliases: []
summary: "XML bomb protection for Python stdlib modules."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "defusedxml", github_repo: "tiran/defusedxml"}
links:
  official_site: null
  documentation: "https://github.com/tiran/defusedxml/blob/HEAD/README.md"
  repository: "https://github.com/tiran/defusedxml"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "PSF-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "PSF-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: XML bomb protection for Python stdlib modules."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept PSF-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:openpyxl
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:lxml"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "defusedxml provides hardened XML parsers while lxml is a general-purpose XML library with its own parser protections."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "defusedxml is a Python library for XML parsing."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tiran/defusedxml LICENSE contains the license text for defusedxml.", source_url: "https://raw.githubusercontent.com/tiran/defusedxml/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tiran/defusedxml release v0.7.1 confirms latest stable defusedxml version 0.7.1.", source_url: "https://github.com/tiran/defusedxml/releases/tag/v0.7.1", source_tier: "tier1_official_primary", version_scope: "0.7.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tiran/defusedxml setup.py declares distribution name defusedxml.", source_url: "https://raw.githubusercontent.com/tiran/defusedxml/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tiran/defusedxml repository hosts the defusedxml source code."
    source_url: "https://github.com/tiran/defusedxml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official openpyxl documentation describes openpyxl as a Python library to read and write Excel xlsx files."
    source_url: "https://openpyxl.readthedocs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "defusedxml"
  install_command: "pip install defusedxml"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Christian Heimes
  type: unknown
---

# defusedxml

## Overview
XML bomb protection for Python stdlib modules.

## When to use
- You are working on a pypi project and need: XML bomb protection for Python stdlib modules.

## When to avoid
- Your license policy cannot accept PSF-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install defusedxml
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
- Latest stable recorded at creation: 0.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists defusedxml version 0.7.1 under license PSF-2.0 (accessed 2026-12-12). | pypi.org/pypi/defusedxml/json | 2026-12-12 |
| `ev-002` | Demand evidence: 325,242,690 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/defusedxml | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
