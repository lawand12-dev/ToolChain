---
schema_version: "2.0.0"
id: "tech:bracex"
record_revision: 2
kind: "library"
name: "bracex"
aliases: []
summary: Bracex is a brace expanding library, a la Bash, for Python, used to generate arbitrary strings through brace expanding.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "bracex", github_repo: "facelessuser/bracex"}
links:
  official_site: null
  documentation: https://facelessuser.github.io/bracex/
  repository: "https://github.com/facelessuser/bracex"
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
  note: "Listed on the PyPI registry at version 3.2.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.2.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-05-17"},{"major":"2","status":"unknown","released_at":"2020-03-15"},{"major":"3","status":"current","released_at":"2026-06-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Bash style brace expander."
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
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists bracex version 3.2.4 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/bracex/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.2.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 65,985,230 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/bracex", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms bracex module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/bracex/json","source_tier":"tier2_registry_advisory","version_scope":"3.2.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:bracex: versions.tracked_majors (source: https://pypi.org/pypi/bracex/json).'
    source_url: https://pypi.org/pypi/bracex/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:bracex: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/facelessuser/bracex).'
    source_url: https://github.com/facelessuser/bracex
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/bracex/json). pypi releases: major 1 last published 2020-01-19; major 3 first published 2026-06-30; zero publishes since'
    source_url: https://pypi.org/pypi/bracex/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:bracex: README: ''Bracex is a brace expanding library (à la Bash) for Python.'' (source: https://raw.githubusercontent.com/facelessuser/bracex/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/facelessuser/bracex/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/facelessuser/bracex). README: ''Bracex is a brace expanding library (a la Bash) for Python. Brace expanding is used to generate arbitrary strings.'''
    source_url: https://github.com/facelessuser/bracex
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "bracex"
  install_command: "pip install bracex"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: facelessuser
  type: unknown
  url: https://github.com/facelessuser
---

# bracex

## Overview
Bash style brace expander.

## When to use
- You are working on a pypi project and need: Bash style brace expander.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install bracex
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
- Latest stable recorded at creation: 3.2.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists bracex version 3.2.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/bracex/json | 2026-12-12 |
| `ev-002` | Demand evidence: 65,985,230 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/bracex | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
