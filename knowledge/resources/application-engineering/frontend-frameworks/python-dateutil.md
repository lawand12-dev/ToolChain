---
schema_version: "2.0.0"
id: "tech:python-dateutil"
record_revision: 2
kind: "library"
name: "python-dateutil"
aliases: []
summary: "Extensions to the standard datetime module including parsing and relativedelta."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "python-dateutil", github_repo: "dateutil/dateutil"}
links:
  official_site: "https://dateutil.readthedocs.io/en/stable/"
  documentation: null
  repository: "https://github.com/dateutil/dateutil"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.0","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":null},{"major":"1","status":"eol","released_at":"2008-08-06","snapshot_path":"knowledge/versions/tech-python-dateutil/1.md","migration_url":"https://pypi.org/pypi/python-dateutil/json"},{"major":"2","status":"unknown","released_at":"2012-03-28"},{"major":"3","status":"unknown","released_at":"2026-10-21"},{"major":"4","status":"current","released_at":"2026-11-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Extensions to the standard datetime module including parsing and relativedelta."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists python-dateutil version 4.0.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/python-dateutil/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~1.20B PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms python-dateutil module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/python-dateutil/json","source_tier":"tier2_registry_advisory","version_scope":"4.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:python-dateutil: versions.tracked_majors (source: https://pypi.org/pypi/python-dateutil/json).'
    source_url: https://pypi.org/pypi/python-dateutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:python-dateutil: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/dateutil/dateutil).'
    source_url: https://github.com/dateutil/dateutil
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/python-dateutil/json). pypi releases: major 1 last published 2010-11-08; major 2 first published 2012-03-28; zero publishes since'
    source_url: https://pypi.org/pypi/python-dateutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:python-dateutil: README: ''The `dateutil` module provides powerful extensions to the standard `datetime` module, available in Python.'' (source:…'
    source_url: https://raw.githubusercontent.com/dateutil/dateutil/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-dateutil"
  install_command: "pip install python-dateutil"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: dateutil
  type: company
  url: https://github.com/dateutil
---

# python-dateutil

## Overview
Extensions to the standard datetime module including parsing and relativedelta.

## When to use
- You are working on a pypi project and need: Extensions to the standard datetime module including parsing and relativedelta.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-dateutil
```

## Configuration and usage
See the upstream documentation at https://dateutil.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-dateutil version 4.0.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/python-dateutil/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~1.20B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
