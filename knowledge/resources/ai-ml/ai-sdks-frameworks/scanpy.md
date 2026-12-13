---
schema_version: "2.0.0"
id: "tech:scanpy"
record_revision: 2
kind: "library"
name: "scanpy"
aliases: []
summary: "Single-Cell Analysis in Python."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "scanpy", github_repo: "scverse/scanpy"}
links:
  official_site: "https://scanpy.scverse.org/"
  documentation: null
  repository: "https://github.com/scverse/scanpy"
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
  note: "Listed on the PyPI registry at version 1.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.13.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2017-07-24"}, {major: "1", status: "current", released_at: "2018-03-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Single-Cell Analysis in Python."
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
  - {"id": "ev-001", "claim": "PyPI registry lists scanpy version 1.13.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/scanpy/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.13.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,289,813 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org.", "source_url": "https://pypistats.org/packages/scanpy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms scanpy module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/scanpy/json","source_tier":"tier2_registry_advisory","version_scope":"1.13.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:scanpy: versions.tracked_majors (source: https://pypi.org/pypi/scanpy/json).'
    source_url: https://pypi.org/pypi/scanpy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:scanpy: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/scverse/scanpy).'
    source_url: https://github.com/scverse/scanpy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "scanpy"
  install_command: "pip install scanpy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: scverse
  type: company
  url: https://github.com/scverse
---

# scanpy

## Overview
Single-Cell Analysis in Python.

## When to use
- You are working on a pypi project and need: Single-Cell Analysis in Python.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install scanpy
```

## Configuration and usage
See the upstream documentation at https://scanpy.scverse.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists scanpy version 1.13.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/scanpy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,289,813 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/scanpy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
