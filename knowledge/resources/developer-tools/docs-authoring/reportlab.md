---
schema_version: "2.0.0"
id: "tech:reportlab"
record_revision: 2
kind: "library"
name: "reportlab"
aliases: []
summary: ReportLab is a PDF toolkit for generating PDF documents, with ReportLab describing its solutions to generate rich, attractive and fully bespoke PDF documents at incredible speeds.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "reportlab"}
links:
  official_site: "https://www.reportlab.com/"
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
  note: "Listed on the PyPI registry at version 5.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.1.3","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2009-02-04"},{"major":"3","status":"eol","released_at":"2014-02-14","snapshot_path":"knowledge/versions/tech-reportlab/3.md","migration_url":"https://pypi.org/pypi/reportlab/json"},{"major":"4","status":"unknown","released_at":"2023-05-04"},{"major":"5","status":"current","released_at":"2026-06-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The Reportlab Toolkit."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pillow
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists reportlab version 5.1.3 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/reportlab/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.1.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 136,849,285 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/reportlab", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms reportlab module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/reportlab/json","source_tier":"tier2_registry_advisory","version_scope":"5.1.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:reportlab: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/reportlab/json).'
    source_url: https://pypi.org/pypi/reportlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:reportlab: PyPI requires_dist of reportlab@5.1.3: pillow>=13.0.0 (source: https://pypi.org/pypi/reportlab/json).'
    source_url: https://pypi.org/pypi/reportlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/reportlab/json). pypi releases: major 2 last published 2013-04-04; major 4 first published 2023-05-04; zero publishes since || pypi releases: major 3…'
    source_url: https://pypi.org/pypi/reportlab/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.reportlab.com/). Official site metadata: ''We build solutions to generate rich, attractive and fully bespoke PDF documents at incredible speeds.'' and site text ''marries the Repo…'
    source_url: https://www.reportlab.com/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "reportlab"
  install_command: "pip install reportlab"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Andy Robinson, Robin Becker, the ReportLab team and the community
  type: unknown
---

# reportlab

## Overview
The Reportlab Toolkit.

## When to use
- You are working on a pypi project and need: The Reportlab Toolkit.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install reportlab
```

## Configuration and usage
See the upstream documentation at https://www.reportlab.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists reportlab version 5.1.3 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/reportlab/json | 2026-12-12 |
| `ev-002` | Demand evidence: 136,849,285 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/reportlab | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
