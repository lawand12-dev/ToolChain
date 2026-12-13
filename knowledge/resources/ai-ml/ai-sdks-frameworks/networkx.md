---
schema_version: "2.0.0"
id: "tech:networkx"
record_revision: 2
kind: "library"
name: "networkx"
aliases: []
summary: "Python package for creating and manipulating graphs and networks."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "networkx", github_repo: "networkx/networkx"}
links:
  official_site: "https://networkx.org/documentation/stable/"
  documentation: null
  repository: "https://github.com/networkx/networkx"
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
  note: "Listed on the PyPI registry at version 3.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.7", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2007-04-13"}, {major: "1", status: "unknown", released_at: "2010-01-11"}, {major: "2", status: "unknown", released_at: "2017-09-20"}, {major: "3", status: "current", released_at: "2023-01-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python package for creating and manipulating graphs and networks."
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
  - {"id": "ev-001", "claim": "PyPI registry lists networkx version 3.7 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/networkx/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.7", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 309,907,225 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/networkx", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms networkx module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/networkx/json","source_tier":"tier2_registry_advisory","version_scope":"3.7","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:networkx: versions.tracked_majors (source: https://pypi.org/pypi/networkx/json).'
    source_url: https://pypi.org/pypi/networkx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:networkx: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/networkx/networkx).'
    source_url: https://github.com/networkx/networkx
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "networkx"
  install_command: "pip install networkx"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: networkx
  type: company
  url: https://github.com/networkx
---

# networkx

## Overview
Python package for creating and manipulating graphs and networks.

## When to use
- You are working on a pypi project and need: Python package for creating and manipulating graphs and networks.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install networkx
```

## Configuration and usage
See the upstream documentation at https://networkx.org/documentation/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists networkx version 3.7 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/networkx/json | 2026-12-12 |
| `ev-002` | Demand evidence: 309,907,225 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/networkx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
