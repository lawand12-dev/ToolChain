---
schema_version: "2.0.0"
id: "tech:pdfplumber"
record_revision: 2
kind: "library"
name: "pdfplumber"
aliases: []
summary: "Plumb a PDF for detailed information about each char, rectangle, and line."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "pdfplumber", github_repo: "jsvine/pdfplumber"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jsvine/pdfplumber"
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
  note: "Listed on the PyPI registry at version 0.11.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.11.11", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2015-08-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Plumb a PDF for detailed information about each char, rectangle, and line."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pdfminer-six
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pypdfium2
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pdfplumber version 0.11.11 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pdfplumber/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.11.11", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 74,844,264 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pdfplumber", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pdfplumber module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pdfplumber/json","source_tier":"tier2_registry_advisory","version_scope":"0.11.11","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pdfplumber: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pdfplumber/json).'
    source_url: https://pypi.org/pypi/pdfplumber/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pdfminer-six for tech:pdfplumber: PyPI requires_dist of pdfplumber@0.11.11: pdfminer.six==20260107 (source: https://pypi.org/pypi/pdfplumber/json).'
    source_url: https://pypi.org/pypi/pdfplumber/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:pdfplumber: PyPI requires_dist of pdfplumber@0.11.11: Pillow>=13.0.0 (source: https://pypi.org/pypi/pdfplumber/json).'
    source_url: https://pypi.org/pypi/pdfplumber/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pypdfium2 for tech:pdfplumber: PyPI requires_dist of pdfplumber@0.11.11: pypdfium2>=5.15.2 (source: https://pypi.org/pypi/pdfplumber/json).'
    source_url: https://pypi.org/pypi/pdfplumber/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pdfplumber"
  install_command: "pip install pdfplumber"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jeremy Singer-Vine
  type: unknown
---

# pdfplumber

## Overview
Plumb a PDF for detailed information about each char, rectangle, and line.

## When to use
- You are working on a pypi project and need: Plumb a PDF for detailed information about each char, rectangle, and line.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pdfplumber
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
- Latest stable recorded at creation: 0.11.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pdfplumber version 0.11.11 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pdfplumber/json | 2026-12-12 |
| `ev-002` | Demand evidence: 74,844,264 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pdfplumber | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
