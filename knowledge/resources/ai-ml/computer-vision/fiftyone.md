---
schema_version: "2.0.0"
id: "tech:fiftyone"
record_revision: 1
kind: "developer_tool"
name: "FiftyOne"
aliases: ["fiftyone", "FiftyOne Desktop"]
summary: "Apache-2.0 dataset curation and model-evaluation toolkit (Python plus desktop app) for visualising, filtering, and debugging image/video datasets."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "evaluation"]
maintainer:
  name: "Voxel51"
  type: "company"
  url: "https://voxel51.com"
external_ids:
  github_repo: "voxel51/fiftyone"
  pypi_package: "fiftyone"
  purl: "pkg:pypi/fiftyone"
links:
  official_site: "https://voxel51.com"
  documentation: "https://docs.voxel51.com/"
  repository: "https://github.com/voxel51/fiftyone"
  changelog: "https://github.com/voxel51/fiftyone/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source toolkit (commercial teams/enterprise offerings separate); compute and storage are yours."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Python SDK plus a local desktop app for dataset exploration, labelling triage, and model-error analysis."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.22.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-12-21"
    - major: '1'
      status: current
      released_at: "2024-10-01"
fit:
  use_when:
    - {"statement": "You need to visually curate image/video datasets, slice errors, and evaluate models interactively.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your CV team is hunting data/label problems that metrics alone do not surface.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need inference serving; FiftyOne is a curation/evaluation tool, not a runtime.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your data cannot leave its tenancy and the local app/database footprint does not fit.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Rich interactive dataset tooling trades against operating a local Mongo-backed app and dataset-ingestion discipline.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "FiftyOne integrates with PyTorch/TensorFlow model evaluation and prediction imports.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ultralytics", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "YOLO-format predictions and datasets import into FiftyOne for visual evaluation.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "FiftyOne datasets commonly wrap OpenCV-decoded frames and image directories.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:deprecated
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:aiofiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:argcomplete
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:cachetools
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:dacite
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:dill
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:hypercorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:jsonpatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:motor
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:plotly
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:pytz
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:sse-starlette
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:strawberry-graphql
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:graphql-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_socket"]
  trust_notes: "Bind the FiftyOne app to localhost for sensitive datasets, keep the backing database private, and pin dataset versions alongside code."
evidence:
  - {"id": "ev-001", "claim": "The voxel51/fiftyone repository is Apache-2.0 licensed and describes FiftyOne for dataset curation and model evaluation.", "source_url": "https://github.com/voxel51/fiftyone", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "FiftyOne documentation covers dataset construction, evaluation views, and launching the desktop app.", "source_url": "https://docs.voxel51.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms fiftyone latest stable version 1.22.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fiftyone/json","source_tier":"tier2_registry_advisory","version_scope":"1.22.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fiftyone: versions.tracked_majors (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:deprecated for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: Deprecated (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: packaging (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: setuptools (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:aiofiles for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: aiofiles<26,>=20 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:argcomplete for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: argcomplete<4,>=2 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: beautifulsoup4<5,>=2 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: boto3<2,>=1 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:cachetools for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: cachetools<8,>=5 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:dacite for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: dacite<2,>=1.6.0 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:dill for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: dill<0.5,>=0.1 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:hypercorn for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: hypercorn<0.19,>=0.13.2 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: Jinja2<4,>=3 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:jsonpatch for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: jsonpatch<2,>=1 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:motor for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: motor~=3.6.0 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: Pillow>=12.2 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:plotly for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: plotly<7,>=6.1.1 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: psutil<8,>=5 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pymongo for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: pymongo~=4.9.2 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:pytz for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: pytz (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: PyYAML<7,>=4 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:regex for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: regex (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:sse-starlette for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: sse-starlette<4,>=0.10.3 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:strawberry-graphql for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: strawberry-graphql<0.317.0,>=0.315.7 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:graphql-core for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: graphql-core<3.3,>=3.2 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:fiftyone: PyPI requires_dist of fiftyone@1.22.1: tabulate<0.11,>=0.7 (source: https://pypi.org/pypi/fiftyone/json).'
    source_url: https://pypi.org/pypi/fiftyone/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Dataset formats, zoo/model integrations, and app APIs evolve across releases; pin fiftyone with its database version."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "gui"
  install_methods: ["pip install fiftyone"]
  primary_workflows: ["dataset visualisation and curation", "model evaluation and error slicing", "labelling triage"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# FiftyOne

## Overview
FiftyOne is Voxel51's open-source toolkit for working with image and video datasets: a Python SDK for loading, filtering, and evaluating data, plus a desktop app for visual inspection, error slicing, and labelling workflows. It sits between training (PyTorch/Ultralytics) and production, where most CV value is lost to bad data.

## When to use
- You need to visually curate image/video datasets, slice errors, and evaluate models interactively.
- Your CV team is hunting data/label problems that metrics alone do not surface.

## When to avoid
- You only need inference serving; FiftyOne is a curation/evaluation tool, not a runtime.
- Your data cannot leave its tenancy and the local app/database footprint does not fit.

## Installation and setup
Install the Python package, build a dataset, and launch the app locally:
```bash
pip install fiftyone
```

## Configuration and usage
Create a dataset from an image directory and open it in the app:
```python
import fiftyone as fo

dataset = fo.Dataset.from_dir(
    "/path/to/images", fo.types.ImageDirectory, name="curate-v1"
)
session = fo.launch_app(dataset)
print(session.url)  # open the local FiftyOne app
```

## Limitations and trade-offs
- A full local app plus database is heavier than a notebook for quick one-off checks.
- Dataset schemas must be maintained deliberately or views/labels fragment across projects.

## Security and trust
- Keep the app and its MongoDB on localhost/private networks when datasets are sensitive.
- Treat imported annotations/predictions as untrusted data; version datasets with code changes.

## Version notes
- Releases are versioned on GitHub/PyPI; pin fiftyone with its MongoDB/server components from the same release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The voxel51/fiftyone repository is Apache-2.0 licensed and | https://github.com/voxel51/fiftyone | 2026-12-11 |
| `ev-002` | FiftyOne documentation | https://docs.voxel51.com/ | 2026-12-11 |

**Unknowns:** Dataset formats, zoo/model integrations, and app APIs evolve across releases; pin fiftyone with its database version. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
