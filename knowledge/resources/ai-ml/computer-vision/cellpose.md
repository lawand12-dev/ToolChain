---
schema_version: "2.0.0"
id: "tech:cellpose"
record_revision: 2
kind: "library"
name: "cellpose"
aliases: []
summary: Cellpose provides cell and nucleus segmentation with superhuman generalization via Cellpose-SAM, and can be optimized for your own data and applied in 3D.
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source"]
external_ids: {pypi_package: "cellpose", github_repo: "MouseLand/cellpose"}
links:
  official_site: null
  documentation: https://huggingface.co/spaces/mouseland/cellpose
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
versions: {"scheme":"semver","latest_stable":"4.2.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-01-29"},{"major":"1","status":"eol","released_at":"2022-01-25","snapshot_path":"knowledge/versions/tech-cellpose/1.md","migration_url":"https://pypi.org/pypi/cellpose/json"},{"major":"2","status":"unknown","released_at":"2022-04-03"},{"major":"3","status":"unknown","released_at":"2024-02-14"},{"major":"4","status":"current","released_at":"2025-05-03"}]}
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
relationships:
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:zarr
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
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
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cellpose: links.documentation (source: https://github.com/MouseLand/cellpose).'
    source_url: https://github.com/MouseLand/cellpose
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: numpy>=1.20.0 (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: scipy (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: tqdm (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: torch>=1.6 (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: sphinx>=3.0; extra == "docs" (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: dask; extra == "distributed" (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: pyyaml; extra == "distributed" (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:zarr for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: zarr; extra == "distributed" (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:cellpose: PyPI requires_dist of cellpose@4.2.1.1: pyarrow; extra == "distributed" (source: https://pypi.org/pypi/cellpose/json).'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/cellpose/json). pypi releases: major 0 last published 2022-01-19; major 3 first published 2024-02-14; zero publishes since || pypi releases: major 1 l…'
    source_url: https://pypi.org/pypi/cellpose/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-016
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/MouseLand/cellpose). README: ''Cellpose-SAM: cell and nucleus segmentation with superhuman generalization. It can be optimized for your own data, applied in 3D,'''
    source_url: https://github.com/MouseLand/cellpose
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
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
