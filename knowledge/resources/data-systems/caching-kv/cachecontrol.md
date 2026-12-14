---
schema_version: "2.0.0"
id: "tech:cachecontrol"
record_revision: 2
kind: "library"
name: "CacheControl"
aliases: []
summary: CacheControl is a port of the caching algorithms in httplib2 for use with requests, written because httplib2 caching support is mitigated by its lack of thread safety.
primary_category: "data-systems"
subcategory: "caching-kv"
tags: ["open-source"]
external_ids: {pypi_package: "cachecontrol", github_repo: "psf/cachecontrol"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/psf/cachecontrol"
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
  note: "Listed on the PyPI registry at version 0.15.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.15.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-06-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: httplib2 caching for requests."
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
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cachecontrol version 0.15.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cachecontrol/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.15.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 111,680,736 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/cachecontrol", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cachecontrol module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cachecontrol/json","source_tier":"tier2_registry_advisory","version_scope":"0.15.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cachecontrol: maintainer.name, maintainer.type (source: https://pypi.org/pypi/cachecontrol/json).'
    source_url: https://pypi.org/pypi/cachecontrol/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:cachecontrol: PyPI requires_dist of cachecontrol@0.15.0: requests>=2.16.0 (source: https://pypi.org/pypi/cachecontrol/json).'
    source_url: https://pypi.org/pypi/cachecontrol/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:cachecontrol: PyPI requires_dist of cachecontrol@0.15.0: msgpack<2.0.0,>=0.5.2 (source: https://pypi.org/pypi/cachecontrol/json).'
    source_url: https://pypi.org/pypi/cachecontrol/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:cachecontrol: PyPI requires_dist of cachecontrol@0.15.0: filelock>=3.8.0; extra == "filecache" (source: https://pypi.org/pypi/cachecontrol/json).'
    source_url: https://pypi.org/pypi/cachecontrol/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/psf/cachecontrol). README.rst: ''CacheControl is a port of the caching algorithms in httplib2 for use with requests session object.'' and ''It was written because httplib2''…'
    source_url: https://github.com/psf/cachecontrol
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cachecontrol"
  install_command: "pip install cachecontrol"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Eric Larson, Frost Ming, William Woodruff
  type: unknown
---

# CacheControl

## Overview
httplib2 caching for requests.

## When to use
- You are working on a pypi project and need: httplib2 caching for requests.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cachecontrol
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
- Latest stable recorded at creation: 0.15.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cachecontrol version 0.15.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/cachecontrol/json | 2026-12-12 |
| `ev-002` | Demand evidence: 111,680,736 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cachecontrol | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
