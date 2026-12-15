---
schema_version: "2.0.0"
id: "tech:qrcode"
record_revision: 3
kind: "library"
name: "qrcode"
aliases: []
summary: 'qrcode is a pure Python QR Code generator: a standard install uses pypng to generate PNG files and can also render QR codes directly to the console.'
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "qrcode", github_repo: "lincolnloop/python-qrcode"}
links:
  official_site: null
  documentation: https://pypi.python.org/pypi/qrcode
  repository: "https://github.com/lincolnloop/python-qrcode"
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
  note: "Listed on the PyPI registry at version 8.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-11-10"},{"major":"2","status":"eol","released_at":"2011-11-28","snapshot_path":"knowledge/versions/tech-qrcode/2.md","migration_url":"https://pypi.org/pypi/qrcode/json"},{"major":"3","status":"eol","released_at":"2013-06-25","snapshot_path":"knowledge/versions/tech-qrcode/3.md","migration_url":"https://pypi.org/pypi/qrcode/json"},{"major":"4","status":"eol","released_at":"2013-09-03","snapshot_path":"knowledge/versions/tech-qrcode/4.md","migration_url":"https://pypi.org/pypi/qrcode/json"},{"major":"5","status":"eol","released_at":"2014-06-17","snapshot_path":"knowledge/versions/tech-qrcode/5.md","migration_url":"https://pypi.org/pypi/qrcode/json"},{"major":"6","status":"eol","released_at":"2018-03-23","snapshot_path":"knowledge/versions/tech-qrcode/6.md","migration_url":"https://pypi.org/pypi/qrcode/json"},{"major":"7","status":"eol","released_at":"2021-06-29","snapshot_path":"knowledge/versions/tech-qrcode/7.md","migration_url":"https://pypi.org/pypi/qrcode/json"},{"major":"8","status":"current","released_at":"2024-10-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: QR Code image generator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:pillow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:qr-code-styling"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "python-qrcode and QR Code Styling both generate QR codes; python-qrcode is pure Python while QR Code Styling is a JavaScript browser library."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lincolnloop/python-qrcode LICENSE file contains BSD redistribution terms under Copyright 2011 Lincoln Loop.", source_url: "https://raw.githubusercontent.com/lincolnloop/python-qrcode/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official lincolnloop/python-qrcode release v8.2 is the qrcode 8.2 release recorded for this package.", source_url: "https://github.com/lincolnloop/python-qrcode/releases/tag/v8.2", source_tier: "tier1_official_primary", version_scope: "8.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at tag v8.2 declares name qrcode, version 8.2, license BSD and description QR Code image generator.", source_url: "https://raw.githubusercontent.com/lincolnloop/python-qrcode/v8.2/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "8.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pyproject.toml at tag v8.2 lists Lincoln Loop as the qrcode author."
    source_url: "https://raw.githubusercontent.com/lincolnloop/python-qrcode/v8.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "8.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-qrcode README describes a pure Python QR Code generator whose standard install uses pypng to generate PNG files."
    source_url: "https://raw.githubusercontent.com/lincolnloop/python-qrcode/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml at tag v8.2 lists colorama as a qrcode dependency on win32."
    source_url: "https://raw.githubusercontent.com/lincolnloop/python-qrcode/v8.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "8.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml at tag v8.2 lists pillow >=9.1.0 as an optional qrcode dependency."
    source_url: "https://raw.githubusercontent.com/lincolnloop/python-qrcode/v8.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "8.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official lincolnloop/python-qrcode releases page lists the 8.x release history for this package."
    source_url: "https://github.com/lincolnloop/python-qrcode/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/lincolnloop/python-qrcode). README.rst: ''Pure python QR Code generator'' ''Generate QR codes. A standard install uses pypng to generate PNG files and can also render QR co…'
    source_url: https://github.com/lincolnloop/python-qrcode
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official kozakdenys/qr-code-styling repository describes QR Code Styling as a JavaScript library for generating QR codes with a logo and styling."
    source_url: "https://github.com/kozakdenys/qr-code-styling"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "qrcode"
  install_command: "pip install qrcode"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Lincoln Loop
  type: unknown
---

# qrcode

## Overview
QR Code image generator.

## When to use
- You are working on a pypi project and need: QR Code image generator.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install qrcode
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
- Latest stable recorded at creation: 8.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists qrcode version 8.2 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/qrcode/json | 2026-12-12 |
| `ev-002` | Demand evidence: 37,626,360 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/qrcode | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
