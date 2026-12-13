---
schema_version: "2.0.0"
id: "tech:ipython"
record_revision: 1
kind: "developer_tool"
name: "ipython"
aliases: []
summary: "IPython: Productive Interactive Computing."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source"]
external_ids: {pypi_package: "ipython", github_repo: "ipython/ipython"}
links:
  official_site: "https://ipython.readthedocs.io/"
  documentation: null
  repository: "https://github.com/ipython/ipython"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 9.19.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "9.19.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2007-01-05"}, {major: "1", status: "unknown", released_at: "2013-08-09"}, {major: "2", status: "unknown", released_at: "2014-04-02"}, {major: "3", status: "unknown", released_at: "2015-02-27"}, {major: "4", status: "unknown", released_at: "2015-08-12"}, {major: "5", status: "unknown", released_at: "2016-07-08"}, {major: "6", status: "unknown", released_at: "2017-04-19"}, {major: "7", status: "unknown", released_at: "2018-09-27"}, {major: "8", status: "unknown", released_at: "2022-01-12"}, {major: "9", status: "current", released_at: "2025-02-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: IPython: Productive Interactive Computing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists ipython version 9.19.1 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/ipython/json", "source_tier": "tier2_registry_advisory", "version_scope": "9.19.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 121,579,704 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/ipython", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:ipython: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/ipython/json).'
    source_url: https://pypi.org/pypi/ipython/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: The IPython Development Team
  type: unknown
---

# ipython

## Overview
IPython: Productive Interactive Computing.

## When to use
- You are working on a pypi project and need: IPython: Productive Interactive Computing.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ipython
```

## Configuration and usage
See the upstream documentation at https://ipython.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 9.19.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ipython version 9.19.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/ipython/json | 2026-12-12 |
| `ev-002` | Demand evidence: 121,579,704 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/ipython | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
