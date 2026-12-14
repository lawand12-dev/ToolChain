---
schema_version: "2.0.0"
id: "tech:marshmallow"
record_revision: 2
kind: "library"
name: "Marshmallow"
aliases: []
summary: "Object serialization/deserialization library converting complex data types to and from primitive types."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {pypi_package: "marshmallow", github_repo: "marshmallow-code/marshmallow"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/marshmallow-code/marshmallow"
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
  note: "Listed on the PyPI registry at version 4.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-11-11"},{"major":"1","status":"eol","released_at":"2014-11-16","snapshot_path":"knowledge/versions/tech-marshmallow/1.md","migration_url":"https://pypi.org/pypi/marshmallow/json"},{"major":"2","status":"eol","released_at":"2015-09-25","snapshot_path":"knowledge/versions/tech-marshmallow/2.md","migration_url":"https://pypi.org/pypi/marshmallow/json"},{"major":"3","status":"unknown","released_at":"2019-08-18"},{"major":"4","status":"current","released_at":"2025-04-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Object serialization/deserialization library converting complex data types to and from primitive types."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:pydantic", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Marshmallow validates, deserializes, and serializes Python objects to primitives for formats such as JSON, overlapping Pydantic's data-validation role with schema classes instead of typed models.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists marshmallow version 4.4.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/marshmallow/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 93,284,881 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/marshmallow", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:pydantic documented: Marshmallow validates, deserializes, and serializes Python objects to primitives for formats such as JSON, overlapping Pydantic's data-validation role with schema classes instead of typed models.", "source_url": "https://marshmallow.readthedocs.io/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms marshmallow module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/marshmallow/json","source_tier":"tier2_registry_advisory","version_scope":"4.4.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:marshmallow: versions.tracked_majors (source: https://pypi.org/pypi/marshmallow/json).'
    source_url: https://pypi.org/pypi/marshmallow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:marshmallow: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/marshmallow-code/marshmallow).'
    source_url: https://github.com/marshmallow-code/marshmallow
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/marshmallow/json). pypi releases: major 0 last published 2014-06-22; major 3 first published 2017-02-26; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/marshmallow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "marshmallow"
  install_command: "pip install marshmallow"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: marshmallow-code
  type: company
  url: https://github.com/marshmallow-code
---

# Marshmallow

## Overview
Object serialization/deserialization library converting complex data types to and from primitive types.

## When to use
- You are working on a pypi project and need: Object serialization/deserialization library converting complex data types to and from primitive types.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install marshmallow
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
- Latest stable recorded at creation: 4.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists marshmallow version 4.4.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/marshmallow/json | 2026-12-12 |
| `ev-002` | Demand evidence: 93,284,881 PyPI downloads last month (pypistats.org). | pypistats.org/packages/marshmallow | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
