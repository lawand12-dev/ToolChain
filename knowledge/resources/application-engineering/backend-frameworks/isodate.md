---
schema_version: "2.0.0"
id: "tech:isodate"
record_revision: 2
kind: "library"
name: "isodate"
aliases: []
summary: "An ISO 8601 date/time/duration parser and formatter."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "isodate", github_repo: "gweis/isodate"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/gweis/isodate"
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
  note: "Listed on the PyPI registry at version 0.7.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2009-01-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An ISO 8601 date/time/duration parser and formatter."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists isodate version 0.7.2 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/isodate/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.7.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 206,450,311 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/isodate", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms isodate module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/isodate/json","source_tier":"tier2_registry_advisory","version_scope":"0.7.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:isodate: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/isodate/json).'
    source_url: https://pypi.org/pypi/isodate/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:isodate: README: ''As this module maps ISO 8601 dates/times to standard Python data types'' + Installation: ''Use *pip install isodate*.'' (this module = isodate) (source:…'
    source_url: https://raw.githubusercontent.com/gweis/isodate/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "isodate"
  install_command: "pip install isodate"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Gerhard Weis
  type: unknown
---

# isodate

## Overview
An ISO 8601 date/time/duration parser and formatter.

## When to use
- You are working on a pypi project and need: An ISO 8601 date/time/duration parser and formatter.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install isodate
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
- Latest stable recorded at creation: 0.7.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists isodate version 0.7.2 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/isodate/json | 2026-12-12 |
| `ev-002` | Demand evidence: 206,450,311 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/isodate | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
