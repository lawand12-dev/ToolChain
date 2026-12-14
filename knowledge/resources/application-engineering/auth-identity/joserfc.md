---
schema_version: "2.0.0"
id: "tech:joserfc"
record_revision: 3
kind: "library"
name: "joserfc"
aliases: []
summary: "The ultimate Python library for JOSE RFCs, including JWS, JWE, JWK, JWA, JWT."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "joserfc", github_repo: "sponsors/authlib"}
links:
  official_site: "https://jose.authlib.org/"
  documentation: null
  repository: "https://github.com/sponsors/authlib"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.8.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-03-05"}, {major: "1", status: "current", released_at: "2024-07-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The ultimate Python library for JOSE RFCs, including JWS, JWE, JWK, JWA, JWT."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:jose", relation: "alternative_to", status: "conditional", conditions: "Joserfc is a Python library for JOSE RFCs including JWS, JWE, JWK, JWA and JWT, while Jose covers JWA, JWS, JWE, JWT, JWK and JWKS for Node.js, browsers and other web-interoperable runtimes.", evidence_ids: ["ev-001"]}
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pycryptodome
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists joserfc version 1.8.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/joserfc/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.8.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 173,709,657 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/joserfc", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms joserfc module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/joserfc/json","source_tier":"tier2_registry_advisory","version_scope":"1.8.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:joserfc: versions.tracked_majors (source: https://pypi.org/pypi/joserfc/json).'
    source_url: https://pypi.org/pypi/joserfc/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:joserfc: PyPI requires_dist of joserfc@1.8.0: cryptography>=45.0.1 (source: https://pypi.org/pypi/joserfc/json).'
    source_url: https://pypi.org/pypi/joserfc/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pycryptodome for tech:joserfc: PyPI requires_dist of joserfc@1.8.0: pycryptodome; extra == "drafts" (source: https://pypi.org/pypi/joserfc/json).'
    source_url: https://pypi.org/pypi/joserfc/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:joserfc: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/authlib).'
    source_url: https://github.com/authlib
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "joserfc"
  install_command: "pip install joserfc"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: authlib
  type: company
  url: https://github.com/authlib
---

# joserfc

## Overview
The ultimate Python library for JOSE RFCs, including JWS, JWE, JWK, JWA, JWT.

## When to use
- You are working on a pypi project and need: The ultimate Python library for JOSE RFCs, including JWS, JWE, JWK, JWA, JWT.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install joserfc
```

## Configuration and usage
See the upstream documentation at https://jose.authlib.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists joserfc version 1.8.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/joserfc/json | 2026-12-12 |
| `ev-002` | Demand evidence: 173,709,657 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/joserfc | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
