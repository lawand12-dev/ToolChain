---
schema_version: "2.0.0"
id: "tech:deepface"
record_revision: 1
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
  last_verified_at: '2026-12-12'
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
  - {"id":"ev-003","claim":"PyPI registry confirms deepface latest stable version 0.0.106 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/deepface/json","source_tier":"tier2_registry_advisory","version_scope":"0.0.106","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:deepface: versions.tracked_majors (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:deepface: PyPI requires_dist of deepface@0.0.106: requests>=2.27.1 (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:deepface: PyPI requires_dist of deepface@0.0.106: numpy>=1.14.0 (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:deepface: PyPI requires_dist of deepface@0.0.106: tqdm>=4.30.0 (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:onnx-runtime for tech:deepface: PyPI requires_dist of deepface@0.0.106: onnxruntime>=1.13.0 (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:deepface: PyPI requires_dist of deepface@0.0.106: pandas>=0.23.4 (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:deepface: PyPI requires_dist of deepface@0.0.106: Flask>=1.1.2; extra == "api" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:gunicorn for tech:deepface: PyPI requires_dist of deepface@0.0.106: gunicorn>=20.1.0; extra == "api" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:deepface: PyPI requires_dist of deepface@0.0.106: python-dotenv>=1.0.1; extra == "api" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:fire for tech:deepface: PyPI requires_dist of deepface@0.0.106: fire>=0.4.0; extra == "cli" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:deepface: PyPI requires_dist of deepface@0.0.106: grpcio>=1.48.0; extra == "grpc" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:deepface: PyPI requires_dist of deepface@0.0.106: mcp>=2.0.0; extra == "mcp" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:deepface: PyPI requires_dist of deepface@0.0.106: torch>=2.1.2; extra == "pytorch" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:tensorflow for tech:deepface: PyPI requires_dist of deepface@0.0.106: tensorflow>=1.9.0; extra == "tensorflow" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:keras for tech:deepface: PyPI requires_dist of deepface@0.0.106: keras>=2.2.0; extra == "tensorflow" (source: https://pypi.org/pypi/deepface/json).'
    source_url: https://pypi.org/pypi/deepface/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
