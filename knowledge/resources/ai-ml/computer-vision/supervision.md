---
schema_version: "2.0.0"
id: "tech:supervision"
record_revision: 1
kind: "library"
name: "Supervision"
aliases: ["supervision (Roboflow)"]
summary: "MIT Python computer-vision utilities from Roboflow for detection/tracking workflows, annotation, and dataset handling."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "self-hosted", "local-inference"]
maintainer:
  name: "Roboflow"
  type: "company"
  url: "https://roboflow.com"
external_ids:
  github_repo: "roboflow/supervision"
  pypi_package: "supervision"
  purl: "pkg:pypi/supervision"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/roboflow/supervision"
  changelog: "https://github.com/roboflow/supervision/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source utilities free to self-host; Roboflow hosted platform and models are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reusable CV plumbing (Detections, trackers, annotators, metrics, dataset conversion) around detector outputs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.33.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-01-19"
fit:
  use_when:
    - {"statement": "You build detection/tracking pipelines and want shared primitives for boxes, annotators, trackers, and metrics.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need to convert between detection formats or manage datasets in Python CV code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need the detector model itself; Supervision wraps outputs from frameworks like Ultralytics.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only draw boxes once in a notebook; plain OpenCV calls are simpler than a dependency.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Reusable CV workflow primitives trade against another dependency and API churn across releases.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:ultralytics", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Supervision commonly consumes Ultralytics YOLO detection outputs in tracking pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Supervision annotators/dataset utilities operate on OpenCV-style frames and images.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:av
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:defusedxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:rasterio
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "gpu_compute"]
  trust_notes: "Pin supervision with your detector stack; treat input videos/images and label files as untrusted parser input."
evidence:
  - {"id": "ev-001", "claim": "The roboflow/supervision repository is MIT licensed and presents Supervision computer-vision utilities.", "source_url": "https://github.com/roboflow/supervision", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Supervision README documents Detections, trackers, annotators, and dataset workflows.", "source_url": "https://github.com/roboflow/supervision#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms supervision latest stable version 0.33.2 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/supervision/json","source_tier":"tier2_registry_advisory","version_scope":"0.33.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:supervision: versions.tracked_majors (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:av for tech:supervision: PyPI requires_dist of supervision@0.33.3: av>=15.1 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:defusedxml for tech:supervision: PyPI requires_dist of supervision@0.33.3: defusedxml>=0.7.1 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:supervision: PyPI requires_dist of supervision@0.33.3: matplotlib>=3.6 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:supervision: PyPI requires_dist of supervision@0.33.3: numpy>=1.21.2 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:supervision: PyPI requires_dist of supervision@0.33.3: pillow>=10.4 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:supervision: PyPI requires_dist of supervision@0.33.3: pyyaml>=5.3 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:supervision: PyPI requires_dist of supervision@0.33.3: requests>=2.26 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:supervision: PyPI requires_dist of supervision@0.33.3: scipy>=1.10 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:supervision: PyPI requires_dist of supervision@0.33.3: tqdm>=4.62.3 (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:rasterio for tech:supervision: PyPI requires_dist of supervision@0.33.3: rasterio>=1.3; extra == "geotiff" (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:supervision: PyPI requires_dist of supervision@0.33.3: pandas>=2; extra == "metrics" (source: https://pypi.org/pypi/supervision/json).'
    source_url: https://pypi.org/pypi/supervision/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "API surface (Detections/trackers/annotators) evolves across releases; pin supervision with detector framework versions."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "supervision"
  install_command: "pip install supervision"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with numpy/opencv-class image dependencies from the wheel; detector framework separate"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Supervision

## Overview
Supervision is Roboflow's MIT Python utility library for computer-vision workflows: a common `Detections` type, multi-object trackers, annotators for boxes/masks/labels, dataset conversion between formats, and evaluation metrics. It wraps outputs from detector frameworks (notably Ultralytics YOLO) so teams stop re-writing tracking and visualization plumbing per project.

## When to use
- You build detection/tracking pipelines and want shared primitives for boxes, annotators, trackers, and metrics.
- You need to convert between detection formats or manage datasets in Python CV code.

## When to avoid
- You need the detector model itself; Supervision wraps outputs from frameworks like Ultralytics.
- You only draw boxes once in a notebook; plain OpenCV calls are simpler than a dependency.

## Installation and setup
Install the PyPI wheel alongside your detector framework:
```bash
pip install supervision
```

## Configuration and usage
Track and annotate detections from a detector result:
```python
import supervision as sv

tracker = ByteTrack()
detections = tracker.update_with_detections(detections)  # pin your detector output type
print(len(detections))
```

## Limitations and trade-offs
- It is plumbing, not models: detector quality and serving remain your chosen framework's job.
- APIs move between releases; tracker/annotator changes require visual regression checks.

## Security and trust
- Treat videos, images, and label files as untrusted input; bound resolution/memory in pipelines.
- Pin supervision with OpenCV/detector versions and load only trusted model weights.

## Version notes
- Releases are versioned on GitHub/PyPI; pin supervision with your detector stack and re-run visual checks on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Supervision repository | https://github.com/roboflow/supervision | 2026-12-11 |
| `ev-002` | Supervision README | https://github.com/roboflow/supervision#readme | 2026-12-11 |

**Unknowns:** API surface (Detections/trackers/annotators) evolves across releases; pin supervision with detector framework versions. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
