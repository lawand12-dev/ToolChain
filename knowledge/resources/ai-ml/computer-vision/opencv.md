---
schema_version: "2.0.0"
id: "tech:opencv"
record_revision: 1
kind: "library"
name: "OpenCV"
aliases: ["OpenCV Python", "cv2"]
summary: "Apache-2.0 cross-platform computer-vision library (C++ core with Python bindings) for image/video processing, features, and classic CV algorithms."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "cross-platform"]
maintainer:
  name: "OpenCV.org"
  type: "foundation"
  url: "https://opencv.org"
external_ids:
  github_repo: "opencv/opencv"
  pypi_package: "opencv-python"
  purl: "pkg:pypi/opencv-python"
  context7_id: "/opencv/opencv"
links:
  official_site: "https://opencv.org"
  documentation: "https://docs.opencv.org/4.x/"
  repository: "https://github.com/opencv/opencv"
  changelog: "https://github.com/opencv/opencv/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library; compute and downstream model licences are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["C++", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "The default classical-CV and media-I/O layer (capture, resize, colour, features) under most vision pipelines."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.1.0.95"
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2026-07-02"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need image/video IO, resizing, colour conversion, filtering, or feature detection in production code.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are preprocessing frames for a model, building tracking/geometry pipelines, or shipping mobile CV.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a trained detection/segmentation model out of the box; use Ultralytics or Segment Anything instead.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your pipeline is pure tensor ML with no media handling; OpenCV adds an unnecessary native dependency.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Mature optimised C++ kernels and ubiquitous bindings trade against a large native surface and version-sensitive quirks.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:mediapipe", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "General-purpose CV library alternative to MediaPipe's on-device ML solution graph.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ultralytics", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Ultralytics pipelines commonly use OpenCV for image IO and preprocessing.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "OpenCV-preprocessed frames feed PyTorch vision models in training and inference pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "camera_access"]
  trust_notes: "Install official opencv-python wheels and pin them; treat image/video files as untrusted parser input and bound decode sizes."
evidence:
  - {"id": "ev-001", "claim": "The opencv/opencv repository is Apache-2.0 licensed and describes OpenCV as a real-time computer vision library.", "source_url": "https://github.com/opencv/opencv", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "OpenCV documentation covers imgproc, video IO, features2d, calib3d, and DNN module APIs.", "source_url": "https://docs.opencv.org/4.x/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms opencv-python latest stable version 5.1.0.95 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/opencv-python/json","source_tier":"tier2_registry_advisory","version_scope":"5.1.0.95","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/opencv-python/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (5) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/opencv-python/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:opencv: PyPI requires_dist of opencv-python@5.1.0.95: numpy<2.0; python_version < "3.9" (source: https://pypi.org/pypi/opencv-python/json).'
    source_url: https://pypi.org/pypi/opencv-python/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Contrib modules (opencv-contrib-python) and headless wheels differ from the main wheel; pin the exact wheel variant."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "opencv-python"
  install_command: "pip install opencv-python"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with NumPy; headless servers need opencv-python-headless instead"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# OpenCV

## Overview
OpenCV is the ubiquitous open-source computer-vision library: a C++ core (with Python, Java, and mobile bindings) for image/video IO, colour and geometric transforms, filtering, feature detection/matching, calibration, and a DNN inference module. Most production vision pipelines use it for media handling and classical CV around a learned model.

## When to use
- You need image/video IO, resizing, colour conversion, filtering, or feature detection in production code.
- You are preprocessing frames for a model, building tracking/geometry pipelines, or shipping mobile CV.

## When to avoid
- You need a trained detection/segmentation model out of the box; use Ultralytics or Segment Anything instead.
- Your pipeline is pure tensor ML with no media handling; OpenCV adds an unnecessary native dependency.

## Installation and setup
Install the headless wheel on servers or the standard wheel on desktops:
```bash
pip install opencv-python
```

## Configuration and usage
Load, convert, and resize a frame for downstream modelling:
```python
import cv2

img = cv2.imread("frame.jpg")
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
small = cv2.resize(gray, (640, 480), interpolation=cv2.INTER_AREA)
print(small.shape, small.dtype)
```

## Limitations and trade-offs
- Classic algorithms only in core OpenCV; pretrained detectors/segmenters come from other projects.
- Native wheel variants (contrib, headless, CUDA builds) are easy to mix up in lockfiles.

## Security and trust
- Decode untrusted media with size/dimension caps; pin wheels from PyPI and record the exact variant.
- Camera/microphone access needs explicit OS permission handling on desktop/mobile.

## Version notes
- Releases are versioned on GitHub/PyPI (4.x line); pin the opencv-python variant matched to your deployment target.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The opencv/opencv repository is Apache-2.0 licensed and | https://github.com/opencv/opencv | 2026-12-11 |
| `ev-002` | OpenCV documentation | https://docs.opencv.org/4.x/ | 2026-12-11 |

**Unknowns:** Contrib modules (opencv-contrib-python) and headless wheels differ from the main wheel; pin the exact wheel variant. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
