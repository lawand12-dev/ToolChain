---
schema_version: "2.0.0"
id: "tech:cellpose"
record_revision: 2
kind: "library"
name: "cellpose"
aliases: []
summary: "Anatomical segmentation algorithm."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source"]
external_ids: {pypi_package: "cellpose", github_repo: "MouseLand/cellpose"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/MouseLand/cellpose"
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
  note: "Listed on the PyPI registry at version 4.2.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.2.1.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-01-29"}, {major: "1", status: "unknown", released_at: "2022-01-25"}, {major: "2", status: "unknown", released_at: "2022-04-03"}, {major: "3", status: "unknown", released_at: "2024-02-14"}, {major: "4", status: "current", released_at: "2025-05-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Anatomical segmentation algorithm."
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
  - {"id": "ev-001", "claim": "PyPI registry lists cellpose version 4.2.1.1 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cellpose/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.2.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 247,650 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org.", "source_url": "https://pypistats.org/packages/cellpose", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cellpose module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cellpose/json","source_tier":"tier2_registry_advisory","version_scope":"4.2.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cellpose: maintainer.name, maintainer.type (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cellpose"
  install_command: "pip install cellpose"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Marius Pachitariu and Carsen Stringer
  type: unknown
---

# cellpose

## Overview
Anatomical segmentation algorithm.

## When to use
- You are working on a pypi project and need: Anatomical segmentation algorithm.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cellpose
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
- Latest stable recorded at creation: 4.2.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cellpose version 4.2.1.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/cellpose/json | 2026-12-12 |
| `ev-002` | Demand evidence: 247,650 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/cellpose | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
