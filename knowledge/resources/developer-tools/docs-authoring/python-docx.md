---
schema_version: "2.0.0"
id: "tech:python-docx"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists python-docx version 1.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/python-docx/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 155,129,694 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/python-docx", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms python-docx module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/python-docx/json","source_tier":"tier2_registry_advisory","version_scope":"1.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:python-docx: versions.tracked_majors (source: https://pypi.org/pypi/python-docx/json).'
    source_url: https://pypi.org/pypi/python-docx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:python-docx: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/python-openxml/python-docx).'
    source_url: https://github.com/python-openxml/python-docx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:python-docx: PyPI requires_dist of python-docx@1.2.0: lxml>=3.1.0 (source: https://pypi.org/pypi/python-docx/json).'
    source_url: https://pypi.org/pypi/python-docx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/python-docx/json). pypi releases: major 0 last published 2021-05-15; major 1 first published 2023-10-02; zero publishes since'
    source_url: https://pypi.org/pypi/python-docx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
