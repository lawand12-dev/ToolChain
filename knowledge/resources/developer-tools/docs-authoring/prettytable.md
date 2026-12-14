---
schema_version: "2.0.0"
id: "tech:prettytable"
record_revision: 2
kind: "library"
name: "prettytable"
aliases: []
summary: "A simple Python library for easily displaying tabular data in a visually appealing ASCII table format."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "prettytable", github_repo: "prettytable/prettytable"}
links:
  official_site: null
  documentation: https://pypi.org/project/PrettyTable/
  repository: "https://github.com/prettytable/prettytable"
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
  note: "Listed on the PyPI registry at version 3.19.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.19.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-04-28"},{"major":"1","status":"eol","released_at":"2020-10-04","snapshot_path":"knowledge/versions/tech-prettytable/1.md","migration_url":"https://pypi.org/pypi/prettytable/json"},{"major":"2","status":"unknown","released_at":"2020-11-14"},{"major":"3","status":"current","released_at":"2022-01-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A simple Python library for easily displaying tabular data in a visually appealing ASCII table format."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:wcwidth
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists prettytable version 3.19.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/prettytable/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.19.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 52,464,249 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/prettytable", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms prettytable module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/prettytable/json","source_tier":"tier2_registry_advisory","version_scope":"3.19.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:prettytable: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/prettytable/json).'
    source_url: https://pypi.org/pypi/prettytable/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:prettytable: links.documentation (source: https://github.com/prettytable/prettytable).'
    source_url: https://github.com/prettytable/prettytable
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:wcwidth for tech:prettytable: PyPI requires_dist of prettytable@3.19.0: wcwidth>=0.3.5 (source: https://pypi.org/pypi/prettytable/json).'
    source_url: https://pypi.org/pypi/prettytable/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:prettytable: PyPI requires_dist of prettytable@3.19.0: pytest-cov; extra == "tests" (source: https://pypi.org/pypi/prettytable/json).'
    source_url: https://pypi.org/pypi/prettytable/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:prettytable: PyPI requires_dist of prettytable@3.19.0: pytest>=9; extra == "tests" (source: https://pypi.org/pypi/prettytable/json).'
    source_url: https://pypi.org/pypi/prettytable/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/prettytable/json). pypi releases: major 0 last published 2013-04-07; major 1 first published 2020-10-04; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/prettytable/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "prettytable"
  install_command: "pip install prettytable"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Hugo van Kemenade
  type: unknown
---

# prettytable

## Overview
A simple Python library for easily displaying tabular data in a visually appealing ASCII table format.

## When to use
- You are working on a pypi project and need: A simple Python library for easily displaying tabular data in a visually appealing ASCII table format.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install prettytable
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
- Latest stable recorded at creation: 3.19.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists prettytable version 3.19.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/prettytable/json | 2026-12-12 |
| `ev-002` | Demand evidence: 52,464,249 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/prettytable | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
