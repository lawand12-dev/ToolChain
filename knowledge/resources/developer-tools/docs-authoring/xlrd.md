---
schema_version: "2.0.0"
id: "tech:xlrd"
record_revision: 2
kind: "library"
name: "xlrd"
aliases: []
summary: "Library for developers to extract data from Microsoft Excel (tm) .xls spreadsheet files."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "xlrd"}
links:
  official_site: null
  documentation: null
  repository: null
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
  note: "Listed on the PyPI registry at version 2.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2006-03-17"},{"major":"1","status":"eol","released_at":"2016-06-03","snapshot_path":"knowledge/versions/tech-xlrd/1.md","migration_url":"https://pypi.org/pypi/xlrd/json"},{"major":"2","status":"current","released_at":"2020-12-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Library for developers to extract data from Microsoft Excel (tm) .xls spreadsheet files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pandas
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists xlrd version 2.0.2 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/xlrd/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 94,949,189 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/xlrd", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms xlrd module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/xlrd/json","source_tier":"tier2_registry_advisory","version_scope":"2.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:xlrd: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/xlrd/json).'
    source_url: https://pypi.org/pypi/xlrd/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/xlrd/json). pypi releases: major 0 last published 2016-06-03; major 2 first published 2020-12-11; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/xlrd/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:pandas for tech:xlrd: Target-side (pandas docs): ''pandas.read_excel'' engine list + ''xlrd supports old-style Excel files (.xls).'' (source:…'
    source_url: https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.read_excel.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "xlrd"
  install_command: "pip install xlrd"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Chris Withers
  type: unknown
---

# xlrd

## Overview
Library for developers to extract data from Microsoft Excel (tm) .xls spreadsheet files.

## When to use
- You are working on a pypi project and need: Library for developers to extract data from Microsoft Excel (tm) .xls spreadsheet files.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install xlrd
```

## Configuration and usage
See the upstream documentation at http://www.python-excel.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists xlrd version 2.0.2 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/xlrd/json | 2026-12-12 |
| `ev-002` | Demand evidence: 94,949,189 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/xlrd | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
