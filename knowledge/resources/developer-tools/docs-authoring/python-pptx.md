---
schema_version: "2.0.0"
id: "tech:python-pptx"
record_revision: 4
kind: "library"
name: "python-pptx"
aliases: []
summary: "Create, read, and update PowerPoint 2007+ (.pptx) files."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "python-pptx", github_repo: "scanny/python-pptx"}
links:
  official_site: "https://python-pptx.readthedocs.io/en/latest/"
  documentation: "https://github.com/scanny/python-pptx/blob/HEAD/README.rst"
  repository: "https://github.com/scanny/python-pptx"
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
  note: "Listed on the PyPI registry at version 1.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-02-11"}, {major: "1", status: "current", released_at: "2024-08-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Create, read, and update PowerPoint 2007+ (.pptx) files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pillow
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:xlsxwriter
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:lxml
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official scanny/python-pptx LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/scanny/python-pptx/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.0.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official scanny/python-pptx repository contains the python-pptx source code.", source_url: "https://github.com/scanny/python-pptx", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official scanny/python-pptx release v1.0.2 confirms version 1.0.2.", source_url: "https://github.com/scanny/python-pptx/releases/tag/v1.0.2", source_tier: "tier1_official_primary", version_scope: "1.0.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official scanny/python-pptx releases page publishes the release history for tracked majors."
    source_url: "https://github.com/scanny/python-pptx/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official scanny/python-pptx repository is the source repository for python-pptx."
    source_url: "https://github.com/scanny/python-pptx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official scanny/python-pptx pyproject.toml at tag v1.0.2 lists Pillow>=3.3.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official scanny/python-pptx pyproject.toml at tag v1.0.2 lists XlsxWriter>=0.5.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official scanny/python-pptx pyproject.toml at tag v1.0.2 lists lxml>=3.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/scanny/python-pptx/v1.0.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.2"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-pptx"
  install_command: "pip install python-pptx"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: scanny
  type: unknown
  url: https://github.com/scanny
---

# python-pptx

## Overview
Create, read, and update PowerPoint 2007+ (.pptx) files.

## When to use
- You are working on a pypi project and need: Create, read, and update PowerPoint 2007+ (.pptx) files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-pptx
```

## Configuration and usage
See the upstream documentation at https://python-pptx.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-pptx version 1.0.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/python-pptx/json | 2026-12-12 |
| `ev-002` | Demand evidence: 115,003,575 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/python-pptx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
