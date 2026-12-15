---
schema_version: "2.0.0"
id: "tech:requests-toolbelt"
record_revision: 3
kind: "library"
name: "requests-toolbelt"
aliases: []
summary: "A utility belt for advanced users of python-requests."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "requests-toolbelt", github_repo: "requests/toolbelt"}
links:
  official_site: "https://toolbelt.readthedocs.io/"
  documentation: https://toolbelt.readthedocs.org
  repository: "https://github.com/requests/toolbelt"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.0.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-01-18"}, {major: "1", status: "current", released_at: "2023-05-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A utility belt for advanced users of python-requests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:httpx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "requests-toolbelt extends requests for advanced HTTP tasks while httpx is a standalone modern HTTP client; both serve Python HTTP users."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "requests-toolbelt is a Python extension library for the requests HTTP library."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official requests/toolbelt LICENSE file states Apache License Version 2.0 terms for requests-toolbelt.", source_url: "https://raw.githubusercontent.com/requests/toolbelt/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official requests/toolbelt release 1.0.0 confirms requests-toolbelt version 1.0.0.", source_url: "https://github.com/requests/toolbelt/releases/tag/1.0.0", source_tier: "tier1_official_primary", version_scope: "1.0.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official requests/toolbelt repository presents requests-toolbelt: a utility belt for advanced python-requests users.", source_url: "https://github.com/requests/toolbelt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official requests-toolbelt documentation describes a utility belt for advanced python-requests users."
    source_url: "https://toolbelt.readthedocs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official requests/toolbelt repository is the canonical source repository for requests-toolbelt."
    source_url: "https://github.com/requests/toolbelt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official toolbelt documentation describes a utility belt for advanced python-requests users."
    source_url: "https://toolbelt.readthedocs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "requests-toolbelt"
  install_command: "pip install requests-toolbelt"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ian Cordasco, Cory Benfield
  type: unknown
---

# requests-toolbelt

## Overview
A utility belt for advanced users of python-requests.

## When to use
- You are working on a pypi project and need: A utility belt for advanced users of python-requests.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install requests-toolbelt
```

## Configuration and usage
See the upstream documentation at https://toolbelt.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists requests-toolbelt version 1.0.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/requests-toolbelt/json | 2026-12-12 |
| `ev-002` | Demand evidence: 226,334,557 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/requests-toolbelt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
