---
schema_version: "2.0.0"
id: "tech:hypercorn"
record_revision: 3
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
  documentation: https://hypercorn.readthedocs.io/en/latest/
  repository: https://github.com/pgjones/hypercorn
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official pgjones/hypercorn release 0.18.0 confirms Hypercorn version 0.18.0.", source_url: "https://github.com/pgjones/hypercorn/releases/tag/0.18.0", source_tier: "tier1_official_primary", version_scope: "0.18.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Hypercorn pyproject.toml at HEAD lists Hypercorn version 0.18.0 under the MIT license.", source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.18.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Hypercorn pyproject.toml describes Hypercorn as an ASGI server based on Hyper libraries, inspired by Gunicorn.", source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "0.18.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pgjones/hypercorn releases page publishes the Hypercorn release history used for tracked majors."
    source_url: "https://github.com/pgjones/hypercorn/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Hypercorn pyproject.toml at 0.18.0 lists h11 among Hypercorn runtime dependencies."
    source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/0.18.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Hypercorn pyproject.toml lists h2>=4.3.0 among Hypercorn runtime dependencies."
    source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Hypercorn pyproject.toml lists tomli as a dependency for Python versions below 3.11."
    source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Hypercorn pyproject.toml lists wsproto>=0.14.0 among Hypercorn runtime dependencies."
    source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Hypercorn pyproject.toml declares a trio extra that depends on trio."
    source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official Hypercorn pyproject.toml declares a uvloop extra that depends on uvloop."
    source_url: "https://raw.githubusercontent.com/pgjones/hypercorn/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pgjones/hypercorn repository is the canonical source repository for Hypercorn, an ASGI and WSGI server."
    source_url: "https://github.com/pgjones/hypercorn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
