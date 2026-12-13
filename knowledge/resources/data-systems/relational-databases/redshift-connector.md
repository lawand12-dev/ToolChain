---
schema_version: "2.0.0"
id: "tech:redshift-connector"
record_revision: 2
kind: "library"
name: "redshift-connector"
aliases: []
summary: "Redshift interface library."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "redshift-connector", github_repo: "aws/amazon-redshift-python-driver"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/aws/amazon-redshift-python-driver"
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
  note: "Listed on the PyPI registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2020-11-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Redshift interface library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists redshift-connector version 2.2.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/redshift-connector/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 60,449,284 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/redshift-connector", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms redshift-connector module formats wheel (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/redshift-connector/json","source_tier":"tier2_registry_advisory","version_scope":"2.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:redshift-connector: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/redshift-connector/json).'
    source_url: https://pypi.org/pypi/redshift-connector/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "redshift-connector"
  install_command: "pip install redshift-connector"
  module_formats: ["wheel"]
maintainer:
  name: Amazon Web Services
  type: unknown
---

# redshift-connector

## Overview
Redshift interface library.

## When to use
- You are working on a pypi project and need: Redshift interface library.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install redshift-connector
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists redshift-connector version 2.2.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/redshift-connector/json | 2026-12-12 |
| `ev-002` | Demand evidence: 60,449,284 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/redshift-connector | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
