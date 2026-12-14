---
schema_version: "2.0.0"
id: "tech:insightface"
record_revision: 1
kind: "library"
name: "InsightFace"
aliases: ["insightface"]
summary: "Python face-analysis library for detection, alignment, and recognition embeddings; code is MIT-licensed, pretrained models are research-only."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "embeddings", "cross-platform"]
maintainer:
  name: "InsightFace Team"
  type: "community"
  url: "https://www.insightface.ai"
external_ids:
  github_repo: "deepinsight/insightface"
  pypi_package: "insightface"
  purl: "pkg:pypi/insightface"
links:
  official_site: "https://www.insightface.ai"
  documentation: "https://github.com/deepinsight/insightface/blob/master/README.md"
  repository: "https://github.com/deepinsight/insightface"
  changelog: "https://github.com/deepinsight/insightface/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Code is MIT-licensed free software; pretrained model packages (buffalo/antelope) are non-commercial research-only and commercial weights are licensed separately."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "Face recognition/analysis stack (SCRFD detection, ArcFace embeddings, attribute models) with ONNX Runtime model packs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-08-29'
    - major: '1'
      status: unknown
      released_at: '2026-05-23'
    - major: '2'
      status: current
      released_at: '2026-09-08'
fit:
  use_when:
    - {"statement": "You need face detection, alignment, and recognition embeddings in Python for research or prototyping.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a maintained ONNX-based face-analysis app (FaceAnalysis) with packaged recognition models.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need commercial rights to the pretrained buffalo/antelope weights; those models are research-only without a separate licence.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You process biometric data without consent/legal basis; face recognition needs explicit privacy compliance controls.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Strong open face-analysis code trades against restrictive pretrained-model terms that block commercial deployment as-is.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:face-recognition", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Higher-accuracy modern face-recognition alternative to the dlib-based face_recognition library.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenCV-loaded BGR frames are the usual image input to InsightFace analysis.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:onnx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:opencv
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:reportlab
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:av
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:albumentations
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "camera_access"]
  trust_notes: "Face embeddings are biometric identifiers: store them encrypted, minimise retention, and never ship research-only model packs in commercial products."
evidence:
  - {"id": "ev-001", "claim": "InsightFace official licensing states its inference code/Python SDK are MIT licensed while open-source model packages are for non-commercial academic research only.", "source_url": "https://github.com/deepinsight/insightface/blob/master/server/LICENSING.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The deepinsight/insightface repository is MIT licensed for code and presents InsightFace for face recognition and analysis with downloadable model packs.", "source_url": "https://github.com/deepinsight/insightface", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms insightface latest stable version 2.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/insightface/json","source_tier":"tier2_registry_advisory","version_scope":"2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:insightface: versions.tracked_majors (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:insightface: PyPI requires_dist of insightface@2.1: numpy (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:onnx for tech:insightface: PyPI requires_dist of insightface@2.1: onnx>=1.13 (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:onnx-runtime for tech:insightface: PyPI requires_dist of insightface@2.1: onnxruntime (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:opencv for tech:insightface: PyPI requires_dist of insightface@2.1: opencv-python (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:insightface: PyPI requires_dist of insightface@2.1: tqdm (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:insightface: PyPI requires_dist of insightface@2.1: requests (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:insightface: PyPI requires_dist of insightface@2.1: scipy (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:insightface: PyPI requires_dist of insightface@2.1: Pillow>=9.1; extra == "gui" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:reportlab for tech:insightface: PyPI requires_dist of insightface@2.1: reportlab; extra == "gui" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:insightface: PyPI requires_dist of insightface@2.1: scikit-learn; extra == "gui" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:insightface: PyPI requires_dist of insightface@2.1: cryptography>=42.0.0; extra == "gui" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:av for tech:insightface: PyPI requires_dist of insightface@2.1: av>=12; extra == "gui" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:insightface: PyPI requires_dist of insightface@2.1: PyYAML>=6.0; extra == "gui" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:insightface: PyPI requires_dist of insightface@2.1: cython; extra == "face3d" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:albumentations for tech:insightface: PyPI requires_dist of insightface@2.1: albumentations; extra == "face3d" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:insightface: PyPI requires_dist of insightface@2.1: matplotlib; extra == "face3d" (source: https://pypi.org/pypi/insightface/json).'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/insightface/json). pypi releases: major 0 last published 2023-04-02; major 1 first published 2026-05-23; zero publishes since'
    source_url: https://pypi.org/pypi/insightface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Per-model-pack terms (buffalo_l, antelope_v2) differ and change; read each MODEL.LICENSE/checkpoint card before any commercial deployment."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "insightface"
  install_command: "pip install insightface"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with onnxruntime for model packs; model packs download separately and carry research-only terms"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# InsightFace

## Overview
InsightFace is a widely used open-source face-analysis library: SCRFD face detection, alignment, ArcFace recognition embeddings, and attribute models (age/gender), packaged as the `FaceAnalysis` Python app on ONNX Runtime. The code and Python SDK are MIT-licensed, but the popular pretrained model packages are licensed for non-commercial academic research only — commercial deployment needs separate model licensing.

## When to use
- You need face detection, alignment, and recognition embeddings in Python for research or prototyping.
- You want a maintained ONNX-based face-analysis app (FaceAnalysis) with packaged recognition models.

## When to avoid
- You need commercial rights to the pretrained buffalo/antelope weights; those models are research-only without a separate licence.
- You process biometric data without consent/legal basis; face recognition needs explicit privacy compliance controls.

## Installation and setup
Install the package, then download a pinned model pack at first use:
```bash
pip install insightface
```

## Configuration and usage
Detect faces and extract embeddings from an OpenCV-loaded frame:
```python
import cv2
from insightface.app import FaceAnalysis

app = FaceAnalysis(name="buffalo_l", providers=["CPUExecutionProvider"])
app.prepare(ctx_id=0, det_size=(640, 640))
img = cv2.imread("photo.jpg")  # BGR ndarray
faces = app.get(img)
print(len(faces), faces[0].embedding.shape if faces else None)
```

## Limitations and trade-offs
- Licensing is the hard constraint: MIT code does not extend to the pretrained weights, which are research-only.
- Accuracy/licence-permitted models trail the vendor's commercial high-accuracy packs — budget licensing if you ship commercially.

## Security and trust
- Embeddings and face images are biometric data: encrypt at rest, restrict access, minimise retention, and document a lawful basis.
- Pin the insightface package and exact model-pack revision; verify downloads before loading ONNX graphs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin insightface, onnxruntime, and the model pack as one tested set.
- Model packs are versioned separately from code — record the pack name/revision in your model inventory.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Code MIT; model packages non-commercial research only | https://github.com/deepinsight/insightface/blob/master/server/LICENSING.md | 2026-12-11 |
| `ev-002` | The deepinsight/insightface repository is MIT licensed for code and | https://github.com/deepinsight/insightface | 2026-12-11 |

**Unknowns:** Per-model-pack terms (buffalo_l, antelope_v2) differ and change; read each MODEL.LICENSE/checkpoint card before any commercial deployment. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
