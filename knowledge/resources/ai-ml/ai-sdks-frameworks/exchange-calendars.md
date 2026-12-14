---
schema_version: "2.0.0"
id: "tech:exchange-calendars"
record_revision: 2
kind: "library"
name: "exchange_calendars"
aliases: []
summary: exchange_calendars is a Python library for defining and querying calendars for security exchanges, with calendars for more than 50 exchanges available out of the box.
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "exchange_calendars", github_repo: "gerrymanoim/exchange_calendars"}
links:
  official_site: null
  documentation: https://github.com/gerrymanoim/exchange_calendars/tree/master/docs
  repository: "https://github.com/gerrymanoim/exchange_calendars"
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
  note: "Listed on the PyPI registry at version 4.13.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.13.4", lts: null, tracked_majors: [{major: "3", status: "unknown", released_at: "2021-02-02"}, {major: "4", status: "current", released_at: "2022-06-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Calendars for securities exchanges."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:toolz
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists exchange_calendars version 4.13.4 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/exchange_calendars/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.13.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 7,099,521 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/exchange-calendars", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms exchange_calendars module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/exchange_calendars/json","source_tier":"tier2_registry_advisory","version_scope":"4.13.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:exchange-calendars: links.documentation, maintainer.name, maintainer.type (source: https://pypi.org/pypi/exchange_calendars/json).'
    source_url: https://pypi.org/pypi/exchange_calendars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:exchange-calendars: PyPI requires_dist of exchange_calendars@4.13.4: numpy>=1.26.4 (source: https://pypi.org/pypi/exchange_calendars/json).'
    source_url: https://pypi.org/pypi/exchange_calendars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:exchange-calendars: PyPI requires_dist of exchange_calendars@4.13.4: pandas>=1.5.0 (source: https://pypi.org/pypi/exchange_calendars/json).'
    source_url: https://pypi.org/pypi/exchange_calendars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:exchange-calendars: PyPI requires_dist of exchange_calendars@4.13.4: python-dateutil>=2.9.0 (source: https://pypi.org/pypi/exchange_calendars/json).'
    source_url: https://pypi.org/pypi/exchange_calendars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:toolz for tech:exchange-calendars: PyPI requires_dist of exchange_calendars@4.13.4: toolz>=1.0.0 (source: https://pypi.org/pypi/exchange_calendars/json).'
    source_url: https://pypi.org/pypi/exchange_calendars/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/gerrymanoim/exchange_calendars). README: ''A Python library for defining and querying calendars for security exchanges.'' and ''Calendars for more than 50 exchanges availab…'
    source_url: https://github.com/gerrymanoim/exchange_calendars
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "exchange_calendars"
  install_command: "pip install exchange_calendars"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Gerry Manoim
  type: unknown
---

# exchange_calendars

## Overview
Calendars for securities exchanges.

## When to use
- You are working on a pypi project and need: Calendars for securities exchanges.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install exchange_calendars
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
- Latest stable recorded at creation: 4.13.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists exchange_calendars version 4.13.4 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/exchange_calendars/json | 2026-12-12 |
| `ev-002` | Demand evidence: 7,099,521 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/exchange-calendars | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
