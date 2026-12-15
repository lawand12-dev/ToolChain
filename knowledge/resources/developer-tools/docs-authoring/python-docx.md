---
schema_version: "2.0.0"
id: "tech:python-docx"
record_revision: 3
kind: "library"
name: "python-docx"
aliases: []
summary: "Create, read, and update Microsoft Word .docx files."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "python-docx", github_repo: "python-openxml/python-docx"}
links:
  official_site: "https://python-docx.readthedocs.org/en/latest/"
  documentation: "https://python-docx.readthedocs.org/en/latest/user/documents.html"
  repository: "https://github.com/python-openxml/python-docx"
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
  note: "Listed on the PyPI registry at version 1.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-03-01"},{"major":"1","status":"current","released_at":"2023-10-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Create, read, and update Microsoft Word .docx files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:lxml
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "python-docx is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pillow"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "python-docx embeds images and uses Pillow to detect image dimensions."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-openxml/python-docx LICENSE states MIT license terms for python-docx.", source_url: "https://raw.githubusercontent.com/python-openxml/python-docx/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-openxml/python-docx README describes python-docx and its usage.", source_url: "https://raw.githubusercontent.com/python-openxml/python-docx/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-openxml/python-docx pyproject.toml declares the python-docx package metadata.", source_url: "https://raw.githubusercontent.com/python-openxml/python-docx/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-openxml/python-docx releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/python-openxml/python-docx/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-openxml/python-docx repository contains the python-docx source code."
    source_url: "https://github.com/python-openxml/python-docx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-openxml/python-docx pyproject.toml declares a dependency on lxml>=3.1.0 for python-docx."
    source_url: "https://raw.githubusercontent.com/python-openxml/python-docx/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-openxml/python-docx release v1.2.0 publishes python-docx version 1.2.0."
    source_url: "https://github.com/python-openxml/python-docx/releases/tag/v1.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Pillow documentation describes Pillow as the Python imaging library."
    source_url: "https://pillow.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-docx"
  install_command: "pip install python-docx"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-openxml
  type: company
  url: https://github.com/python-openxml
---

# python-docx

## Overview
Create, read, and update Microsoft Word .docx files.

## When to use
- You are working on a pypi project and need: Create, read, and update Microsoft Word .docx files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-docx
```

## Configuration and usage
See the upstream documentation at https://python-docx.readthedocs.org/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-docx version 1.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/python-docx/json | 2026-12-12 |
| `ev-002` | Demand evidence: 155,129,694 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/python-docx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
