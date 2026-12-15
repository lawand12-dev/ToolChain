---
schema_version: "2.0.0"
id: "tech:pyjwt"
record_revision: 4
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
  documentation: "https://pyjwt.readthedocs.io/en/stable/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:flask"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PyJWT is commonly used to issue and verify tokens in Flask APIs."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jpadilla/pyjwt LICENSE at HEAD states MIT terms for PyJWT.", source_url: "https://raw.githubusercontent.com/jpadilla/pyjwt/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jpadilla/pyjwt release 2.15.1 confirms PyJWT version 2.15.1.", source_url: "https://github.com/jpadilla/pyjwt/releases/tag/2.15.1", source_tier: "tier1_official_primary", version_scope: "2.15.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jpadilla/pyjwt pyproject.toml manifest at HEAD identifies the pyjwt package.", source_url: "https://raw.githubusercontent.com/jpadilla/pyjwt/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jpadilla/pyjwt releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/jpadilla/pyjwt/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jpadilla/pyjwt repository is published under the jpadilla GitHub account and hosts the PyJWT source."
    source_url: "https://github.com/jpadilla/pyjwt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jpadilla/pyjwt pyproject.toml manifest at HEAD lists cryptography for the pyjwt package."
    source_url: "https://raw.githubusercontent.com/jpadilla/pyjwt/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jpadilla/pyjwt releases page lists versioned PyJWT releases with their publication history."
    source_url: "https://github.com/jpadilla/pyjwt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Flask documentation describes Flask as a lightweight Python web framework."
    source_url: "https://flask.palletsprojects.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
