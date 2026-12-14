---
schema_version: "2.0.0"
id: "tech:httplib2"
record_revision: 2
kind: "library"
name: "httplib2"
aliases: []
summary: httplib2 is a comprehensive HTTP client library whose Python module supports many features left out of other HTTP libraries.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "httplib2", github_repo: "httplib2/httplib2"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/httplib2/httplib2"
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
  note: "Listed on the PyPI registry at version 0.32.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.32.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-03-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A comprehensive HTTP client library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists httplib2 version 0.32.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/httplib2/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.32.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 126,117,067 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/httplib2", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms httplib2 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/httplib2/json","source_tier":"tier2_registry_advisory","version_scope":"0.32.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:httplib2: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/httplib2/json).'
    source_url: https://pypi.org/pypi/httplib2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pyparsing for tech:httplib2: PyPI requires_dist of httplib2@0.32.1: pyparsing<4,>=3.1 (source: https://pypi.org/pypi/httplib2/json).'
    source_url: https://pypi.org/pypi/httplib2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/httplib2/httplib2). README: ''httplib2 is a comprehensive HTTP client library, httplib2.py supports many features left out of other HTTP libraries.'''
    source_url: https://github.com/httplib2/httplib2
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "httplib2"
  install_command: "pip install httplib2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Joe Gregorio
  type: unknown
---

# httplib2

## Overview
A comprehensive HTTP client library.

## When to use
- You are working on a pypi project and need: A comprehensive HTTP client library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install httplib2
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
- Latest stable recorded at creation: 0.32.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists httplib2 version 0.32.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/httplib2/json | 2026-12-12 |
| `ev-002` | Demand evidence: 126,117,067 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/httplib2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
