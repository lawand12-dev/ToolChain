---
schema_version: "2.0.0"
id: "tech:urllib3"
record_revision: 2
kind: "library"
name: "urllib3"
aliases: []
summary: "HTTP library with thread-safe connection pooling, file post, and more."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "urllib3", github_repo: "urllib3/urllib3"}
links:
  official_site: "https://urllib3.readthedocs.io"
  documentation: null
  repository: "https://github.com/urllib3/urllib3"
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
  note: "Listed on the PyPI registry at version 2.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.8.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-12-11"},{"major":"1","status":"unknown","released_at":"2011-10-09"},{"major":"2","status":"current","released_at":"2023-04-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: HTTP library with thread-safe connection pooling, file post, and more."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:requests", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Urllib3's documentation states it is a dependency of popular Python packages like Requests.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:pip", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Urllib3's documentation states it is a dependency of popular Python packages like Pip.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:h2
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists urllib3 version 2.8.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/urllib3/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.8.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,599,022,152 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/urllib3", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:requests documented: Urllib3's documentation states it is a dependency of popular Python packages like Requests.", "source_url": "https://urllib3.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms urllib3 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/urllib3/json","source_tier":"tier2_registry_advisory","version_scope":"2.8.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:urllib3: versions.tracked_majors (source: https://pypi.org/pypi/urllib3/json).'
    source_url: https://pypi.org/pypi/urllib3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:urllib3: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/urllib3/urllib3).'
    source_url: https://github.com/urllib3/urllib3
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:brotli for tech:urllib3: PyPI requires_dist of urllib3@2.8.0: brotli>=1.2.0; platform_python_implementation == "CPython" and extra == "brotli" (source: https://pypi.org/pypi/urllib3/json).'
    source_url: https://pypi.org/pypi/urllib3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:h2 for tech:urllib3: PyPI requires_dist of urllib3@2.8.0: h2<5,>=4; extra == "h2" (source: https://pypi.org/pypi/urllib3/json).'
    source_url: https://pypi.org/pypi/urllib3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/urllib3/json). pypi releases: major 0 last published 2009-12-11; major 1 first published 2011-10-09; zero publishes since'
    source_url: https://pypi.org/pypi/urllib3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "urllib3"
  install_command: "pip install urllib3"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: urllib3
  type: company
  url: https://github.com/urllib3
---

# urllib3

## Overview
HTTP library with thread-safe connection pooling, file post, and more.

## When to use
- You are working on a pypi project and need: HTTP library with thread-safe connection pooling, file post, and more.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install urllib3
```

## Configuration and usage
See the upstream documentation at https://urllib3.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists urllib3 version 2.8.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/urllib3/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,599,022,152 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/urllib3 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
