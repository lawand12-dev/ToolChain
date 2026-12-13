---
schema_version: "2.0.0"
id: "tech:face-recognition"
record_revision: 1
kind: "library"
name: "face_recognition"
aliases: ["face_recognition (ageitgey)"]
summary: "MIT Python face-recognition library wrapping dlib models for detection, landmarking, encoding, and matching faces in images."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "local-inference", "self-hosted"]
maintainer:
  name: "Adam Geitgey"
  type: "individual"
  url: "https://github.com/ageitgey"
external_ids:
  context7_id: "/ageitgey/face_recognition"
  github_repo: "ageitgey/face_recognition"
  pypi_package: "face-recognition"
  purl: "pkg:pypi/face-recognition"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/ageitgey/face_recognition"
  changelog: "https://github.com/ageitgey/face_recognition/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT open-source library free to run locally; dlib build time and your compute are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "C++"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "High-level dlib face pipeline (HOG/CNN detection, 68-point landmarks, 128-d encodings); pin dlib build, upstream infrequent."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.0"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2017-08-29"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need simple local face detection/encodings/comparison in Python for images, not a training framework.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want a small high-level API over dlib landmarks and embeddings for prototyping.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need real-time video analytics, face tracking, or GPU-scale detection; production CV stacks fit better.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot build/pin the native dlib dependency on your platform and Python version.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Ergonomic dlib wrap trades against native-build friction, CPU limits, and infrequent upstream updates.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:opencv", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenCV handles image loading/preprocessing around face_recognition detection/encodings.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mediapipe", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Modern on-device face-detection/landmark alternative to the dlib-based pipeline.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "network_outbound"]
  trust_notes: "Pin face-recognition, dlib, and numpy together; process biometric images only with a lawful basis and local controls."
evidence:
  - {"id": "ev-001", "claim": "The ageitgey/face_recognition repository is MIT licensed and presents a Python face-recognition library.", "source_url": "https://github.com/ageitgey/face_recognition", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The repository README documents detection, landmarks, encodings, and face comparison APIs.", "source_url": "https://github.com/ageitgey/face_recognition#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms face-recognition latest stable version 1.3.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/face-recognition/json","source_tier":"tier2_registry_advisory","version_scope":"1.3.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/face-recognition/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/face-recognition/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:face-recognition: PyPI requires_dist of face-recognition@1.3.0: Click (>=6.0) (source: https://pypi.org/pypi/face-recognition/json).'
    source_url: https://pypi.org/pypi/face-recognition/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:face-recognition: PyPI requires_dist of face-recognition@1.3.0: numpy (source: https://pypi.org/pypi/face-recognition/json).'
    source_url: https://pypi.org/pypi/face-recognition/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:face-recognition: PyPI requires_dist of face-recognition@1.3.0: Pillow (source: https://pypi.org/pypi/face-recognition/json).'
    source_url: https://pypi.org/pypi/face-recognition/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "dlib wheel availability, CMake/compiler needs, and model files vary by platform/Python; verify install before committing."
  - "Latest stable version is not asserted here; pin the version from the official releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "face-recognition"
  install_command: "pip install face-recognition"
  module_formats: ["python", "wheel", "native"]
  runtime_requirements: "Python with a compiled dlib dependency (CMake/compiler may be required); pin dlib/numpy builds"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# face_recognition

## Overview
face_recognition is an MIT Python library that wraps dlib's face models behind a simple API for detecting faces, finding 68-point landmarks, computing 128-dimensional face encodings, and comparing faces in images. It targets approachable local face matching/prototyping rather than training models or real-time video analytics.

## When to use
- You need simple local face detection/encodings/comparison in Python for images, not a training framework.
- You want a small high-level API over dlib landmarks and embeddings for prototyping.

## When to avoid
- You need real-time video analytics, face tracking, or GPU-scale detection; production CV stacks fit better.
- You cannot build/pin the native dlib dependency on your platform and Python version.

## Installation and setup
Install from PyPI (native dlib build may be needed on your platform):
```bash
pip install face-recognition
```

## Configuration and usage
Detect faces and compute encodings for one image:
```python
import face_recognition

image = face_recognition.load_image_file("portrait.jpg")
encodings = face_recognition.face_encodings(image)
print(f"found {len(encodings)} face(s)")
if encodings:
    print(face_recognition.face_distance([encodings[0]], encodings[0]))
```

## Limitations and trade-offs
- HOG detection is CPU-bound and the CNN detector is heavier; neither is a video-tracking system.
- Encodings are sensitive biometrics; accuracy varies with pose/lighting and demographics, so validate thresholds locally.

## Security and trust
- Process face images locally, encrypt stored encodings, and only collect/compare them with a lawful basis and consent.
- Pin face-recognition/dlib/numpy; native builds from source should come only from the official repository.

## Version notes
- Releases are versioned on GitHub/PyPI; pin dlib and model files with face_recognition and re-validate match thresholds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | face_recognition repository | https://github.com/ageitgey/face_recognition | 2026-12-11 |
| `ev-002` | face_recognition README | https://github.com/ageitgey/face_recognition#readme | 2026-12-11 |

**Unknowns:** dlib wheel availability, CMake/compiler needs, and model files vary by platform/Python; verify install before committing. Latest stable version is not asserted here; pin the version from the official releases page at adoption time.
