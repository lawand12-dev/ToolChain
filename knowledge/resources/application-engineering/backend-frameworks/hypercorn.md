---
schema_version: "2.0.0"
id: "tech:hypercorn"
record_revision: 2
kind: "library"
name: "Hypercorn"
aliases: []
summary: "A ASGI Server based on Hyper libraries and inspired by Gunicorn."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "Hypercorn"}
links:
  official_site: null
  documentation: null
  repository: null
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
  note: "Listed on the PyPI registry at version 0.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.18.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-06-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A ASGI Server based on Hyper libraries and inspired by Gunicorn."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:h11
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:h2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:wsproto
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:trio
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists Hypercorn version 0.18.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/Hypercorn/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.18.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,918,719 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/hypercorn", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms Hypercorn module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/Hypercorn/json","source_tier":"tier2_registry_advisory","version_scope":"0.18.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hypercorn: versions.tracked_majors (source: https://pypi.org/pypi/Hypercorn/json).'
    source_url: https://pypi.org/pypi/Hypercorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:h11 for tech:hypercorn: PyPI requires_dist of Hypercorn@0.18.0: h11 (source: https://pypi.org/pypi/Hypercorn/json).'
    source_url: https://pypi.org/pypi/Hypercorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:h2 for tech:hypercorn: PyPI requires_dist of Hypercorn@0.18.0: h2>=4.3.0 (source: https://pypi.org/pypi/Hypercorn/json).'
    source_url: https://pypi.org/pypi/Hypercorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:hypercorn: PyPI requires_dist of Hypercorn@0.18.0: tomli; python_version < "3.11" (source: https://pypi.org/pypi/Hypercorn/json).'
    source_url: https://pypi.org/pypi/Hypercorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:wsproto for tech:hypercorn: PyPI requires_dist of Hypercorn@0.18.0: wsproto>=0.14.0 (source: https://pypi.org/pypi/Hypercorn/json).'
    source_url: https://pypi.org/pypi/Hypercorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:trio for tech:hypercorn: PyPI requires_dist of Hypercorn@0.18.0: trio; extra == "trio" (source: https://pypi.org/pypi/Hypercorn/json).'
    source_url: https://pypi.org/pypi/Hypercorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:uvloop for tech:hypercorn: PyPI requires_dist of Hypercorn@0.18.0: uvloop; extra == "uvloop" (source: https://pypi.org/pypi/Hypercorn/json).'
    source_url: https://pypi.org/pypi/Hypercorn/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: registry draft applied to tech:hypercorn: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pgjones/hypercorn).'
    source_url: https://github.com/pgjones/hypercorn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "Hypercorn"
  install_command: "pip install Hypercorn"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pgjones
  type: individual
  url: https://github.com/pgjones
---

# Hypercorn

## Overview
A ASGI Server based on Hyper libraries and inspired by Gunicorn.

## When to use
- You are working on a pypi project and need: A ASGI Server based on Hyper libraries and inspired by Gunicorn.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install Hypercorn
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
- Latest stable recorded at creation: 0.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists Hypercorn version 0.18.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/Hypercorn/json | 2026-12-12 |
| `ev-002` | Demand evidence: 7,918,719 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/hypercorn | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
