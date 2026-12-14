---
schema_version: "2.0.0"
id: "tech:fake-useragent"
record_revision: 2
kind: "library"
name: "fake-useragent"
aliases: []
summary: "Up-to-date simple useragent faker with real world database."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "fake-useragent", github_repo: "fake-useragent/fake-useragent"}
links:
  official_site: null
  documentation: https://pypi.python.org/pypi/fake-useragent
  repository: "https://github.com/fake-useragent/fake-useragent"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-03-04"},{"major":"1","status":"eol","released_at":"2022-11-18"},{"major":"2","status":"current","released_at":"2024-12-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Up-to-date simple useragent faker with real world database."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:importlib-resources
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists fake-useragent version 2.2.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/fake-useragent/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,471,422 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/fake-useragent", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms fake-useragent module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fake-useragent/json","source_tier":"tier2_registry_advisory","version_scope":"2.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fake-useragent: versions.tracked_majors (source: https://pypi.org/pypi/fake-useragent/json).'
    source_url: https://pypi.org/pypi/fake-useragent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:fake-useragent: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/fake-useragent/fake-useragent).'
    source_url: https://github.com/fake-useragent/fake-useragent
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:importlib-resources for tech:fake-useragent: PyPI requires_dist of fake-useragent@2.2.0: importlib-resources>=6; python_version < "3.10" (source: https://pypi.org/pypi/fake-useragent/json).'
    source_url: https://pypi.org/pypi/fake-useragent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/fake-useragent/fake-useragent). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/fake-useragent/fake-useragent
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "fake-useragent"
  install_command: "pip install fake-useragent"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: fake-useragent
  type: company
  url: https://github.com/fake-useragent
---

# fake-useragent

## Overview
Up-to-date simple useragent faker with real world database.

## When to use
- You are working on a pypi project and need: Up-to-date simple useragent faker with real world database.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install fake-useragent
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fake-useragent version 2.2.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/fake-useragent/json | 2026-12-12 |
| `ev-002` | Demand evidence: 7,471,422 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/fake-useragent | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
