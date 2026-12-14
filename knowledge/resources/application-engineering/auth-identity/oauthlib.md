---
schema_version: "2.0.0"
id: "tech:oauthlib"
record_revision: 2
kind: "library"
name: "oauthlib"
aliases: []
summary: "A generic, spec-compliant, thorough implementation of the OAuth request-signing logic."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["python"]
external_ids: {pypi_package: "oauthlib", github_repo: "oauthlib/oauthlib"}
links:
  official_site: "https://oauthlib.readthedocs.io/"
  documentation: https://oauthlib.readthedocs.io/en/latest/
  repository: "https://github.com/oauthlib/oauthlib"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License section: OAuthLib is under the BSD-3-Clause license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-04-11"},{"major":"1","status":"eol","released_at":"2015-07-20","snapshot_path":"knowledge/versions/tech-oauthlib/1.md","migration_url":"https://pypi.org/pypi/oauthlib/json"},{"major":"2","status":"eol","released_at":"2016-09-03","snapshot_path":"knowledge/versions/tech-oauthlib/2.md","migration_url":"https://pypi.org/pypi/oauthlib/json"},{"major":"3","status":"unknown","released_at":"2019-01-08"},{"major":"4","status":"current","released_at":"2026-09-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A generic, spec-compliant, thorough implementation of the OAuth request-signing logic."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:blinker
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists oauthlib version 4.0.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/oauthlib/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 264,217,036 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/oauthlib", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies BSD-3-Clause terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/oauthlib/oauthlib/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: License section: OAuthLib is under the BSD-3-Clause license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/oauthlib/oauthlib", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms oauthlib module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/oauthlib/json","source_tier":"tier2_registry_advisory","version_scope":"4.0.1","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:oauthlib: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/oauthlib/json).'
    source_url: https://pypi.org/pypi/oauthlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:oauthlib: links.documentation (source: https://github.com/oauthlib/oauthlib).'
    source_url: https://github.com/oauthlib/oauthlib
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:oauthlib: PyPI requires_dist of oauthlib@4.0.1: cryptography>=3.0.0; extra == "rsa" (source: https://pypi.org/pypi/oauthlib/json).'
    source_url: https://pypi.org/pypi/oauthlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:oauthlib: PyPI requires_dist of oauthlib@4.0.1: pyjwt<3,>=2.0.0; extra == "signedtoken" (source: https://pypi.org/pypi/oauthlib/json).'
    source_url: https://pypi.org/pypi/oauthlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:blinker for tech:oauthlib: PyPI requires_dist of oauthlib@4.0.1: blinker>=1.4.0; extra == "signals" (source: https://pypi.org/pypi/oauthlib/json).'
    source_url: https://pypi.org/pypi/oauthlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/oauthlib/json). pypi releases: major 0 last published 2014-11-13; major 2 first published 2016-09-03; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/oauthlib/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "oauthlib"
  install_command: "pip install oauthlib"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jonathan Huot
  type: unknown
---

# oauthlib

## Overview
A generic, spec-compliant, thorough implementation of the OAuth request-signing logic.

## When to use
- You are working on a pypi project and need: A generic, spec-compliant, thorough implementation of the OAuth request-signing logic.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install oauthlib
```

## Configuration and usage
See the upstream documentation at https://oauthlib.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists oauthlib version 4.0.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/oauthlib/json | 2026-12-12 |
| `ev-002` | Demand evidence: 264,217,036 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/oauthlib | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
