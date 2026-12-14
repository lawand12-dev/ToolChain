---
schema_version: "2.0.0"
id: "tech:werkzeug"
record_revision: 2
kind: "library"
name: "Werkzeug"
aliases: []
summary: "The comprehensive WSGI web application library."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "werkzeug", github_repo: "pallets/werkzeug"}
links:
  official_site: "https://werkzeug.palletsprojects.com/"
  documentation: null
  repository: "https://github.com/pallets/werkzeug"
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
  note: "Listed on the PyPI registry at version 3.1.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.9","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2007-12-09"},{"major":"1","status":"eol","released_at":"2020-02-06","snapshot_path":"knowledge/versions/tech-werkzeug/1.md","migration_url":"https://pypi.org/pypi/werkzeug/json"},{"major":"2","status":"unknown","released_at":"2021-05-11"},{"major":"3","status":"current","released_at":"2023-09-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The comprehensive WSGI web application library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:markupsafe
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:watchdog
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists werkzeug version 3.1.9 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/werkzeug/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.9", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 237,924,508 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/werkzeug", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms werkzeug module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/werkzeug/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:werkzeug: versions.tracked_majors (source: https://pypi.org/pypi/werkzeug/json).'
    source_url: https://pypi.org/pypi/werkzeug/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:werkzeug: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pallets/werkzeug).'
    source_url: https://github.com/pallets/werkzeug
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:markupsafe for tech:werkzeug: PyPI requires_dist of werkzeug@3.1.9: markupsafe>=2.1.1 (source: https://pypi.org/pypi/werkzeug/json).'
    source_url: https://pypi.org/pypi/werkzeug/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:watchdog for tech:werkzeug: PyPI extra "watchdog" of werkzeug@3.1.9 optionally pulls in watchdog>=2.3 (source: https://pypi.org/pypi/werkzeug/json).'
    source_url: https://pypi.org/pypi/werkzeug/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/werkzeug/json). pypi releases: major 0 last published 2020-01-27; major 2 first published 2021-02-08; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/werkzeug/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "werkzeug"
  install_command: "pip install werkzeug"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets
  type: company
  url: https://github.com/pallets
---

# Werkzeug

## Overview
The comprehensive WSGI web application library.

## When to use
- You are working on a pypi project and need: The comprehensive WSGI web application library.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install werkzeug
```

## Configuration and usage
See the upstream documentation at https://werkzeug.palletsprojects.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists werkzeug version 3.1.9 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/werkzeug/json | 2026-12-12 |
| `ev-002` | Demand evidence: 237,924,508 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/werkzeug | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
