---
schema_version: "2.0.0"
id: "tech:openapi-pydantic"
record_revision: 2
kind: "library"
name: "openapi-pydantic"
aliases: []
summary: "Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "openapi-pydantic", github_repo: "mike-oakley/openapi-pydantic"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/mike-oakley/openapi-pydantic"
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
  note: "Listed on the PyPI registry at version 0.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-05-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists openapi-pydantic version 0.6.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/openapi-pydantic/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 106,659,604 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/openapi-pydantic", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms openapi-pydantic module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/openapi-pydantic/json","source_tier":"tier2_registry_advisory","version_scope":"0.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:openapi-pydantic: versions.tracked_majors (source: https://pypi.org/pypi/openapi-pydantic/json).'
    source_url: https://pypi.org/pypi/openapi-pydantic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:openapi-pydantic: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/mike-oakley/openapi-pydantic).'
    source_url: https://github.com/mike-oakley/openapi-pydantic
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:openapi-pydantic: PyPI requires_dist of openapi-pydantic@0.6.0: pydantic>=1.8 (source: https://pypi.org/pypi/openapi-pydantic/json).'
    source_url: https://pypi.org/pypi/openapi-pydantic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "openapi-pydantic"
  install_command: "pip install openapi-pydantic"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mike-oakley
  type: unknown
  url: https://github.com/mike-oakley
---

# openapi-pydantic

## Overview
Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x.

## When to use
- You are working on a pypi project and need: Modern, type-safe OpenAPI schemas in Python using Pydantic 1.8+ and 2.x.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install openapi-pydantic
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
- Latest stable recorded at creation: 0.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists openapi-pydantic version 0.6.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/openapi-pydantic/json | 2026-12-12 |
| `ev-002` | Demand evidence: 106,659,604 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/openapi-pydantic | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
