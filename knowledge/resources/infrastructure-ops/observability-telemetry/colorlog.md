---
schema_version: "2.0.0"
id: "tech:colorlog"
record_revision: 2
kind: "library"
name: "colorlog"
aliases: []
summary: "Add colours to the output of Python's logging module."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {pypi_package: "colorlog", github_repo: "borntyping/python-colorlog"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/borntyping/python-colorlog"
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
  note: "Listed on the PyPI registry at version 6.12.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.12.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-09-05"},{"major":"1","status":"eol","released_at":"2012-10-11","snapshot_path":"knowledge/versions/tech-colorlog/1.md","migration_url":"https://pypi.org/pypi/colorlog/json"},{"major":"2","status":"eol","released_at":"2013-09-06","snapshot_path":"knowledge/versions/tech-colorlog/2.md","migration_url":"https://pypi.org/pypi/colorlog/json"},{"major":"3","status":"eol","released_at":"2017-07-25","snapshot_path":"knowledge/versions/tech-colorlog/3.md","migration_url":"https://pypi.org/pypi/colorlog/json"},{"major":"4","status":"unknown","released_at":"2018-12-14"},{"major":"5","status":"unknown","released_at":"2021-04-13"},{"major":"6","status":"current","released_at":"2021-08-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Add colours to the output of Python's logging module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists colorlog version 6.12.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/colorlog/json", "source_tier": "tier2_registry_advisory", "version_scope": "6.12.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 49,426,901 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup).", "source_url": "https://pypistats.org/packages/colorlog", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms colorlog module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/colorlog/json","source_tier":"tier2_registry_advisory","version_scope":"6.12.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:colorlog: maintainer.name, maintainer.type (source: https://pypi.org/pypi/colorlog/json).'
    source_url: https://pypi.org/pypi/colorlog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:colorlog: PyPI requires_dist of colorlog@6.12.0: colorama; sys_platform == "win32" (source: https://pypi.org/pypi/colorlog/json).'
    source_url: https://pypi.org/pypi/colorlog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:colorlog: PyPI requires_dist of colorlog@6.12.0: mypy; extra == "development" (source: https://pypi.org/pypi/colorlog/json).'
    source_url: https://pypi.org/pypi/colorlog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:colorlog: PyPI requires_dist of colorlog@6.12.0: pytest; extra == "development" (source: https://pypi.org/pypi/colorlog/json).'
    source_url: https://pypi.org/pypi/colorlog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/colorlog/json). pypi releases: major 0 last published 2012-09-06; major 2 first published 2013-09-06; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/colorlog/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "colorlog"
  install_command: "pip install colorlog"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Sam Clements
  type: unknown
---

# colorlog

## Overview
Add colours to the output of Python's logging module.

## When to use
- You are working on a pypi project and need: Add colours to the output of Python's logging module.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install colorlog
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
- Latest stable recorded at creation: 6.12.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists colorlog version 6.12.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/colorlog/json | 2026-12-12 |
| `ev-002` | Demand evidence: 49,426,901 PyPI downloads last month (pypistats.org); ORM/driver territory surfaced via Context.dev web-search (pythondataengineering.net ORM roundup). | pypistats.org/packages/colorlog | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
