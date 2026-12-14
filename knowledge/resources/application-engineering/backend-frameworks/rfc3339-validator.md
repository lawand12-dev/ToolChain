---
schema_version: "2.0.0"
id: "tech:rfc3339-validator"
record_revision: 2
kind: "library"
name: "rfc3339-validator"
aliases: []
summary: rfc3339-validator is a pure Python RFC3339 validator library.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "rfc3339-validator", github_repo: "naimetti/rfc3339-validator"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/naimetti/rfc3339-validator"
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
  note: "Listed on the PyPI registry at version 0.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.1.4", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-10-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A pure python RFC3339 validator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists rfc3339-validator version 0.1.4 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/rfc3339-validator/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 86,998,672 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/rfc3339-validator", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms rfc3339-validator module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/rfc3339-validator/json","source_tier":"tier2_registry_advisory","version_scope":"0.1.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rfc3339-validator: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/rfc3339-validator/json).'
    source_url: https://pypi.org/pypi/rfc3339-validator/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:rfc3339-validator: README heading ''# rfc3339-validator'' + ''A pure python RFC3339 validator'' (source: https://raw.githubusercontent.com/naimetti/rfc3339-validator/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/naimetti/rfc3339-validator/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/naimetti/rfc3339-validator). README: ''A pure python RFC3339 validator'' (under the rfc3339-validator heading).'
    source_url: https://github.com/naimetti/rfc3339-validator
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "rfc3339-validator"
  install_command: "pip install rfc3339-validator"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Nicolas Aimetti
  type: unknown
---

# rfc3339-validator

## Overview
A pure python RFC3339 validator.

## When to use
- You are working on a pypi project and need: A pure python RFC3339 validator.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install rfc3339-validator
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
- Latest stable recorded at creation: 0.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rfc3339-validator version 0.1.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/rfc3339-validator/json | 2026-12-12 |
| `ev-002` | Demand evidence: 86,998,672 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/rfc3339-validator | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
