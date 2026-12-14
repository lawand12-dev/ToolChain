---
schema_version: "2.0.0"
id: "tech:xlsxwriter"
record_revision: 2
kind: "library"
name: "xlsxwriter"
aliases: []
summary: "A Python module for creating Excel XLSX files."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "xlsxwriter", github_repo: "jmcnamara/XlsxWriter"}
links:
  official_site: "https://xlsxwriter.readthedocs.io"
  documentation: null
  repository: "https://github.com/jmcnamara/XlsxWriter"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.3.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-02-17"},{"major":"1","status":"unknown","released_at":"2017-09-15"},{"major":"2","status":"unknown","released_at":"2021-08-09"},{"major":"3","status":"current","released_at":"2021-08-10"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python module for creating Excel XLSX files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pandas
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:polars
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists xlsxwriter version 3.3.5 under license BSD-2-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/xlsxwriter/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.3.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 186,746,555 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/xlsxwriter", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms xlsxwriter module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/xlsxwriter/json","source_tier":"tier2_registry_advisory","version_scope":"3.3.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:xlsxwriter: versions.tracked_majors (source: https://pypi.org/pypi/xlsxwriter/json).'
    source_url: https://pypi.org/pypi/xlsxwriter/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:xlsxwriter: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jmcnamara/XlsxWriter).'
    source_url: https://github.com/jmcnamara/XlsxWriter
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:pandas for tech:xlsxwriter: README features list: "Integration with Pandas and Polars" (source: https://raw.githubusercontent.com/jmcnamara/XlsxWriter/HEAD/README.rst).'
    source_url: https://raw.githubusercontent.com/jmcnamara/XlsxWriter/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:polars for tech:xlsxwriter: README features list: "Integration with Pandas and Polars" (source: https://raw.githubusercontent.com/jmcnamara/XlsxWriter/HEAD/README.rst).'
    source_url: https://raw.githubusercontent.com/jmcnamara/XlsxWriter/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/xlsxwriter/json). pypi releases: major 0 last published 2017-09-05; major 2 first published 2021-08-09; zero publishes since'
    source_url: https://pypi.org/pypi/xlsxwriter/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "xlsxwriter"
  install_command: "pip install xlsxwriter"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jmcnamara
  type: unknown
  url: https://github.com/jmcnamara
---

# xlsxwriter

## Overview
A Python module for creating Excel XLSX files.

## When to use
- You are working on a pypi project and need: A Python module for creating Excel XLSX files.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install xlsxwriter
```

## Configuration and usage
See the upstream documentation at https://xlsxwriter.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.3.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists xlsxwriter version 3.3.5 under license BSD-2-Clause (accessed 2026-12-12). | pypi.org/pypi/xlsxwriter/json | 2026-12-12 |
| `ev-002` | Demand evidence: 186,746,555 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/xlsxwriter | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
