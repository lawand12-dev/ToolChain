---
schema_version: "2.0.0"
id: "tech:pyjwt"
record_revision: 3
kind: "library"
name: "PyJWT"
aliases: []
summary: "JSON Web Token implementation in Python for signing and verifying tokens."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: [open-source]
external_ids: {pypi_package: "pyjwt", github_repo: "jpadilla/pyjwt"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/jpadilla/pyjwt"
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
  note: "Listed on the PyPI registry at version 2.15.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.15.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-02-24"},{"major":"1","status":"eol","released_at":"2015-03-18","snapshot_path":"knowledge/versions/tech-pyjwt/1.md","migration_url":"https://pypi.org/pypi/pyjwt/json"},{"major":"2","status":"current","released_at":"2020-12-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: JSON Web Token implementation in Python for signing and verifying tokens."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:jsonwebtoken", relation: "alternative_to", status: "conditional", conditions: "PyJWT implements JSON Web Tokens in Python for signing and verifying tokens, while JsonWebToken signs and verifies JSON Web Tokens for Node.js auth tokens.", evidence_ids: ["ev-001"]}
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyjwt version 2.15.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pyjwt/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.15.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~752M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pyjwt module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pyjwt/json","source_tier":"tier2_registry_advisory","version_scope":"2.15.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pyjwt: versions.tracked_majors (source: https://pypi.org/pypi/pyjwt/json).'
    source_url: https://pypi.org/pypi/pyjwt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pyjwt: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jpadilla/pyjwt).'
    source_url: https://github.com/jpadilla/pyjwt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:pyjwt: PyPI requires_dist of pyjwt@2.15.1: cryptography>=3.4.0; extra == "crypto" (source: https://pypi.org/pypi/pyjwt/json).'
    source_url: https://pypi.org/pypi/pyjwt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/pyjwt/json). pypi releases: major 0 last published 2015-02-18; major 2 first published 2020-11-02; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/pyjwt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyjwt"
  install_command: "pip install pyjwt"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jpadilla
  type: unknown
  url: https://github.com/jpadilla
---

# PyJWT

## Overview
JSON Web Token implementation in Python for signing and verifying tokens.

## When to use
- You are working on a pypi project and need: JSON Web Token implementation in Python for signing and verifying tokens.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyjwt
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
- Latest stable recorded at creation: 2.15.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyjwt version 2.15.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pyjwt/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~752M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
