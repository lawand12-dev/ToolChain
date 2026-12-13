---
schema_version: "2.0.0"
id: "tech:strawberry-graphql"
record_revision: 2
kind: "library"
name: "Strawberry GraphQL"
aliases: []
summary: "Modern GraphQL library for Python leveraging type hints to define schemas elegantly."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {pypi_package: "strawberry-graphql", github_repo: "sponsors/strawberry-graphql"}
links:
  official_site: "https://strawberry.rocks/"
  documentation: null
  repository: "https://github.com/sponsors/strawberry-graphql"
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
  note: "Listed on the PyPI registry at version 0.345.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.345.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-03-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern GraphQL library for Python leveraging type hints to define schemas elegantly."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists strawberry-graphql version 0.345.3 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/strawberry-graphql/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.345.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,030,113 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/strawberry-graphql", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms strawberry-graphql module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/strawberry-graphql/json","source_tier":"tier2_registry_advisory","version_scope":"0.345.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:strawberry-graphql: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/strawberry-graphql/json).'
    source_url: https://pypi.org/pypi/strawberry-graphql/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "strawberry-graphql"
  install_command: "pip install strawberry-graphql"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Patrick Arminio
  type: unknown
---

# Strawberry GraphQL

## Overview
Modern GraphQL library for Python leveraging type hints to define schemas elegantly.

## When to use
- You are working on a pypi project and need: Modern GraphQL library for Python leveraging type hints to define schemas elegantly.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install strawberry-graphql
```

## Configuration and usage
See the upstream documentation at https://strawberry.rocks/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.345.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists strawberry-graphql version 0.345.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/strawberry-graphql/json | 2026-12-12 |
| `ev-002` | Demand evidence: 7,030,113 PyPI downloads last month (pypistats.org). | pypistats.org/packages/strawberry-graphql | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
