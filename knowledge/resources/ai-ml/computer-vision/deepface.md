---
schema_version: "2.0.0"
id: "tech:deepface"
record_revision: 2
kind: "library"
name: "DeepFace"
aliases: ["deepface"]
summary: "MIT-licensed Python framework for face recognition, verification, and analysis (age, gender, emotion, race) over multiple pretrained backends."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "embeddings", "cross-platform"]
maintainer:
  name: "Sefik Ilkin Serengil"
  type: "individual"
  url: "https://github.com/serengil"
external_ids:
  github_repo: "serengil/deepface"
  pypi_package: "deepface"
  purl: "pkg:pypi/deepface"
links:
  official_site: null
  documentation: "https://serengil.github.io/deepface/"
  repository: "https://github.com/serengil/deepface"
  changelog: "https://github.com/serengil/deepface/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework free to self-host; pretrained backend weights download separately under their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "High-level face verification/representation/analysis API wrapping VGG-Face, Facenet, ArcFace and other backends with pluggable detectors."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.0.106"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-02-08"
fit:
  use_when:
    - {"statement": "You need one-call face verification, embedding representation, or demographic/emotion analysis in Python.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want to swap recognition backends (VGG-Face, Facenet, ArcFace) and detectors behind a uniform API.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need maximum recognition accuracy or commercial InsightFace-grade models; DeepFace backends are convenience-first.", "evidence_ids": ["ev-002"]}
    - {"statement": "You process biometrics without consent/legal basis; face analysis requires privacy and fairness controls.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "One-call convenience across backends trades against heavyweight optional backends (TensorFlow) and per-backend accuracy variance.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:face-recognition", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Broader multi-backend framework alternative to the dlib-based face_recognition library.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenCV is a supported detector backend and the usual image-loading path for DeepFace inputs.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:onnx-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:gunicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fire
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytorch
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:tensorflow
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:keras
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "camera_access"]
  trust_notes: "Embeddings are biometric identifiers: encrypt and minimise retention, pin deepface with backend frameworks (TensorFlow if used), and verify weight downloads."
evidence:
  - {"id": "ev-001", "claim": "The serengil/deepface repository is MIT licensed and presents DeepFace as a hybrid face recognition framework for verification and analysis.", "source_url": "https://github.com/serengil/deepface", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "DeepFace documentation covers verify, represent, analyze, find, and streaming APIs with configurable models and detectors.", "source_url": "https://serengil.github.io/deepface/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official serengil/deepface release v0.0.106 confirms latest stable version 0.0.106.", source_url: "https://github.com/serengil/deepface/releases/tag/v0.0.106", source_tier: "tier1_official_primary", version_scope: "0.0.106", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official serengil/deepface releases page publishes the DeepFace release history used for tracked majors, including the 0.x line."
    source_url: "https://github.com/serengil/deepface/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official serengil/deepface requirements_base.txt at tag v0.0.106 declares requests>=2.27.1 as a core dependency."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_base.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official serengil/deepface requirements_base.txt at tag v0.0.106 declares numpy>=1.14.0 as a core dependency."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_base.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official serengil/deepface requirements_base.txt at tag v0.0.106 declares tqdm>=4.30.0 as a core dependency."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_base.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official serengil/deepface requirements_base.txt at tag v0.0.106 declares onnxruntime>=1.13.0 as a core dependency."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_base.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official serengil/deepface requirements_base.txt at tag v0.0.106 declares pandas>=0.23.4 as a core dependency."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_base.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official serengil/deepface requirements_api.txt at tag v0.0.106 declares Flask>=1.1.2 under extra \"api\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_api.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official serengil/deepface requirements_api.txt at tag v0.0.106 declares gunicorn>=20.1.0 under extra \"api\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_api.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official serengil/deepface requirements_api.txt at tag v0.0.106 declares python-dotenv>=1.0.1 under extra \"api\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_api.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official serengil/deepface requirements_cli.txt at tag v0.0.106 declares fire>=0.4.0 under extra \"cli\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_cli.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official serengil/deepface requirements_grpc.txt at tag v0.0.106 declares grpcio>=1.48.0 under extra \"grpc\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_grpc.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official serengil/deepface requirements_mcp.txt at tag v0.0.106 declares mcp>=2.0.0 under extra \"mcp\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_mcp.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official serengil/deepface requirements_pytorch.txt at tag v0.0.106 declares torch>=2.1.2 under extra \"pytorch\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_pytorch.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official serengil/deepface requirements_tf.txt at tag v0.0.106 declares tensorflow>=1.9.0 under extra \"tensorflow\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_tf.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official serengil/deepface requirements_tf.txt at tag v0.0.106 declares keras>=2.2.0 under extra \"tensorflow\"."
    source_url: "https://github.com/serengil/deepface/blob/v0.0.106/requirements_tf.txt"
    source_tier: "tier1_official_primary"
    version_scope: "0.0.106"
    observed_at: "2026-12-15"
unknowns:
  - "Backend weights, detector options, and required frameworks (TensorFlow/Keras extras) vary by release; pin deepface with chosen backends and verify weight licences."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "deepface"
  install_command: "pip install deepface"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python; recognition backends may require TensorFlow/Keras extras and download pretrained weights on first use"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# DeepFace

## Overview
DeepFace is a MIT-licensed Python framework that wraps many pretrained face-recognition backends (VGG-Face, Facenet/FaceNet512, ArcFace, SFace, and others) and detectors (OpenCV, MTCNN, SSD, MediaPipe) behind one API: verify two faces, represent an embedding, analyse age/gender/emotion/race, or find matching faces. Weights for the chosen backend download on first use.

## When to use
- You need one-call face verification, embedding representation, or demographic/emotion analysis in Python.
- You want to swap recognition backends (VGG-Face, Facenet, ArcFace) and detectors behind a uniform API.

## When to avoid
- You need maximum recognition accuracy or commercial InsightFace-grade models; DeepFace backends are convenience-first.
- You process biometrics without consent/legal basis; face analysis requires privacy and fairness controls.

## Installation and setup
Install DeepFace (plus the TensorFlow backend extra if your chosen model needs it):
```bash
pip install deepface
```

## Configuration and usage
Verify whether two images show the same person with a pinned backend:
```python
from deepface import DeepFace

result = DeepFace.verify(
    img1_path="person_a.jpg",
    img2_path="person_b.jpg",
    model_name="VGG-Face",
    detector_backend="opencv",
)
print(result["verified"], result["distance"])
```

## Limitations and trade-offs
- Convenience backends are not the accuracy frontier; threshold/distance semantics differ per model, so calibrate per backend.
- Optional TensorFlow backends add heavy, version-sensitive installs — prefer lightweight backends where possible.

## Security and trust
- Treat embeddings and analysis outputs as biometric/personal data: encrypt storage, limit retention, and record consent basis.
- Pin deepface and backend weights; verify downloaded weight files before first inference.

## Version notes
- Releases are versioned on GitHub/PyPI; pin deepface with detector/recognition backend versions and thresholds.
- Backend defaults and metric names change across releases — snapshot verify() outputs for your test pairs on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The serengil/deepface repository is MIT licensed and | https://github.com/serengil/deepface | 2026-12-11 |
| `ev-002` | DeepFace documentation | https://serengil.github.io/deepface/ | 2026-12-11 |

**Unknowns:** Backend weights, detector options, and required frameworks (TensorFlow/Keras extras) vary by release; pin deepface with chosen backends and verify weight licences. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
