---
schema_version: "2.0.0"
id: "tech:pymupdf"
record_revision: 2
kind: "library"
name: "pymupdf"
aliases: []
summary: "A high performance Python library for data extraction, analysis, conversion & manipulation of PDF (and other) documents."
primary_category: "ai-ml"
subcategory: "rag-retrieval"
tags: ["python"]
external_ids: {pypi_package: "pymupdf", github_repo: "pymupdf/pymupdf"}
links:
  official_site: "https://pymupdf.readthedocs.io/"
  documentation: https://pymupdf.io/?utm_source=github&utm_medium=referral&utm_campaign=pymupdf_github&utm_content=about&utm_term=docs
  repository: "https://github.com/pymupdf/pymupdf"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Licensing section: open source GNU AGPL v3 free for open-source projects, and separate commercial licences available for proprietary applications; no amount stated."
  status: verified
  tiers:
    - name: AGPL license
      price_usd_month: 0
      summary: Open-source AGPL license agreement; read COPYING/GNU text to ensure AGPL compliance.
    - name: Commercial license
      price_usd_month: null
      summary: Commercial license via Artifex (exclusive commercial licensing agent); contact Artifex for information.
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2017-11-27"}, {major: "2", status: "current", released_at: "2026-10-19"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A high performance Python library for data extraction, analysis, conversion & manipulation of PDF (and other) documents."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:networkx
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pymupdf version 2.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/pymupdf/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 186,539,300 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pymupdf", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Official pricing page states: Licensing section: open source GNU AGPL v3 free for open-source projects, and separate commercial licences available for proprietary applications; no amount stated. (accessed 2026-12-12).", "source_url": "https://github.com/pymupdf/pymupdf", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"GitHub latest release confirms pymupdf/pymupdf license AGPL-3.0 (accessed 2026-12-12).","source_url":"https://github.com/pymupdf/pymupdf/releases/latest","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms pymupdf module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pymupdf/json","source_tier":"tier2_registry_advisory","version_scope":"2.2","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pymupdf: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pymupdf/json).'
    source_url: https://pypi.org/pypi/pymupdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:pymupdf: links.documentation (source: https://github.com/pymupdf/PyMuPDF).'
    source_url: https://github.com/pymupdf/PyMuPDF
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:networkx for tech:pymupdf: PyPI requires_dist of pymupdf@2.2: networkx (source: https://pypi.org/pypi/pymupdf/json).'
    source_url: https://pypi.org/pypi/pymupdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:pymupdf: PyPI requires_dist of pymupdf@2.2: numpy (source: https://pypi.org/pypi/pymupdf/json).'
    source_url: https://pypi.org/pypi/pymupdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:onnx-runtime for tech:pymupdf: PyPI requires_dist of pymupdf@2.2: onnxruntime (source: https://pypi.org/pypi/pymupdf/json).'
    source_url: https://pypi.org/pypi/pymupdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:pymupdf: PyPI requires_dist of pymupdf@2.2: pyyaml (source: https://pypi.org/pypi/pymupdf/json).'
    source_url: https://pypi.org/pypi/pymupdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:pymupdf: PyPI requires_dist of pymupdf@2.2: psutil (source: https://pypi.org/pypi/pymupdf/json).'
    source_url: https://pypi.org/pypi/pymupdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:pymupdf: PyPI requires_dist of pymupdf@2.2: tabulate (source: https://pypi.org/pypi/pymupdf/json).'
    source_url: https://pypi.org/pypi/pymupdf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: context draft applied to tech:pymupdf: pricing.tiers (source: https://pymupdf.readthedocs.io/en/latest/about.html).'
    source_url: https://pymupdf.readthedocs.io/en/latest/about.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pymupdf"
  install_command: "pip install pymupdf"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Artifex
  type: unknown
---

# pymupdf

## Overview
A high performance Python library for data extraction, analysis, conversion & manipulation of PDF (and other) documents.

## When to use
- You are working on a pypi project and need: A high performance Python library for data extraction, analysis, conversion & manipulation of PDF (and other) documents.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pymupdf
```

## Configuration and usage
See the upstream documentation at https://pymupdf.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pymupdf version 2.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pymupdf/json | 2026-12-12 |
| `ev-002` | Demand evidence: 186,539,300 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pymupdf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
