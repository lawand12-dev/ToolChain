---
schema_version: "2.0.0"
id: "tech:insightface"
record_revision: 2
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
  last_verified_at: '2026-12-15'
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
  - {id: "ev-003", claim: "Official deepinsight/insightface README presents InsightFace as a 2D and 3D face analysis project.", source_url: "https://github.com/deepinsight/insightface/blob/master/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official deepinsight/insightface python-package/setup.py declares the insightface Python library package with python_requires >=3.10."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official deepinsight/insightface python-package/setup.py lists numpy in install_requires."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official deepinsight/insightface python-package/setup.py lists onnx>=1.13 in install_requires."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official deepinsight/insightface python-package/setup.py lists onnxruntime in install_requires."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official deepinsight/insightface python-package/setup.py lists opencv-python in install_requires."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official deepinsight/insightface python-package/setup.py lists tqdm in install_requires."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official deepinsight/insightface python-package/setup.py lists requests in install_requires."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official deepinsight/insightface python-package/setup.py lists scipy in install_requires."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official deepinsight/insightface python-package/setup.py lists Pillow>=9.1 in the gui extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official deepinsight/insightface python-package/setup.py lists reportlab in the gui extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official deepinsight/insightface python-package/setup.py lists scikit-learn in the gui extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official deepinsight/insightface python-package/setup.py lists cryptography>=42.0.0 in the gui extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official deepinsight/insightface python-package/setup.py lists av>=12 in the gui extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official deepinsight/insightface python-package/setup.py lists PyYAML>=6.0 in the gui extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official deepinsight/insightface python-package/setup.py lists cython in the face3d extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official deepinsight/insightface python-package/setup.py lists albumentations in the face3d extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official deepinsight/insightface python-package/setup.py lists matplotlib in the face3d extra requirements."
    source_url: "https://github.com/deepinsight/insightface/blob/master/python-package/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official deepinsight/insightface README describes the InsightFace 2.0 update adding PrivateFrame for local video face blur and mosaic."
    source_url: "https://github.com/deepinsight/insightface/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
