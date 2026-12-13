---
schema_version: "2.0.0"
id: "tech:mediapipe"
record_revision: 1
kind: "library"
name: "MediaPipe"
aliases: ["media-pipe"]
summary: "Apache-2.0 Google framework for building on-device computer-vision and media pipelines (pose, hands, face, segmentation) across mobile and edge."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "python", "cross-platform", "mobile", "local-inference"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://developers.google.com/mediapipe"
external_ids:
  context7_id: "/google-ai-edge/mediapipe"
  github_repo: "google-ai-edge/mediapipe"
  pypi_package: "mediapipe"
  purl: "pkg:pypi/mediapipe"
links:
  official_site: "https://developers.google.com/mediapipe"
  documentation: "https://developers.google.com/mediapipe/solutions/vision"
  repository: "https://github.com/google-ai-edge/mediapipe"
  changelog: "https://github.com/google-ai-edge/mediapipe/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; model bundles (.task files) carry their own terms."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android", "browser"]
languages: ["Python", "C++", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Graph-based on-device inference (Tasks API and legacy solutions) optimised for mobile/edge latency."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.4.0"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2026-07-27"}]
fit:
  use_when:
    - {"statement": "You need on-device pose/hands/face/gesture or segmentation pipelines on mobile, web, or edge hardware.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want Google's maintained Tasks vision APIs and model bundles instead of hand-rolling CV graphs.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need server GPU-scale detection training; Ultralytics/PyTorch fits better.", "evidence_ids": ["ev-001"]}
    - {"statement": "Your pipeline is plain image transforms with no ML model; OpenCV alone is simpler.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Cross-platform on-device optimisation trades against Google's graph/task abstraction and model-bundle management.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:opencv", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "On-device ML-solution framework alternative to the general OpenCV CV library.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:tensorflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MediaPipe historically builds on TensorFlow/TFLite ecosystem model formats.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:ultralytics", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "On-device landmark/gesture solutions instead of YOLO detection models.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:flatbuffers
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "camera_access", "microphone_access"]
  trust_notes: "Pin mediapipe wheels and .task model bundles by hash; request camera/mic permissions explicitly on mobile/web targets."
evidence:
  - {"id": "ev-001", "claim": "The google-ai-edge/mediapipe repository is Apache-2.0 licensed and describes MediaPipe as a framework for on-device ML pipelines.", "source_url": "https://github.com/google-ai-edge/mediapipe", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "MediaPipe vision documentation covers Tasks APIs for image and video understanding solutions.", "source_url": "https://developers.google.com/mediapipe/solutions/vision", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms mediapipe latest stable version 1.4.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mediapipe/json","source_tier":"tier2_registry_advisory","version_scope":"1.4.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/mediapipe/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:mediapipe: PyPI requires_dist of mediapipe@1.4.0: numpy (source: https://pypi.org/pypi/mediapipe/json).'
    source_url: https://pypi.org/pypi/mediapipe/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:flatbuffers for tech:mediapipe: PyPI requires_dist of mediapipe@1.4.0: flatbuffers~=25.9 (source: https://pypi.org/pypi/mediapipe/json).'
    source_url: https://pypi.org/pypi/mediapipe/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:mediapipe: PyPI requires_dist of mediapipe@1.4.0: matplotlib (source: https://pypi.org/pypi/mediapipe/json).'
    source_url: https://pypi.org/pypi/mediapipe/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Legacy solutions API vs Tasks API availability varies by platform and mediapipe release; pin the wheel per target platform."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "mediapipe"
  install_command: "pip install mediapipe"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with NumPy/OpenCV per platform; mobile/web targets use platform SDKs and .task bundles"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# MediaPipe

## Overview
MediaPipe is Google's framework for on-device perception: modular graphs and Tasks APIs that run pose, hand/face landmarks, gesture, segmentation, and image classification efficiently on phones, browsers, and edge devices. It trades server-GPU generality for low-latency, cross-platform mobile pipelines.

## When to use
- You need on-device pose/hands/face/gesture or segmentation pipelines on mobile, web, or edge hardware.
- You want Google's maintained Tasks vision APIs and model bundles instead of hand-rolling CV graphs.

## When to avoid
- You need server GPU-scale detection training; Ultralytics/PyTorch fits better.
- Your pipeline is plain image transforms with no ML model; OpenCV alone is simpler.

## Installation and setup
Install the Python wheel (mobile/web use the platform SDKs):
```bash
pip install mediapipe
```

## Configuration and usage
Run a legacy holistic-landmark solution over a frame (check solutions availability in your pinned wheel):
```python
import cv2
import mediapipe as mp

image = cv2.imread("frame.jpg")
rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
with mp.solutions.holistic.Holistic(static_image_mode=True) as holistic:
    results = holistic.process(rgb)
print("pose:", bool(results.pose_landmarks))
```

## Limitations and trade-offs
- Python solutions coverage lags the C++/mobile Tasks APIs; feature availability is platform-specific.
- Prebuilt .task bundles constrain model choice unless you convert and bundle your own.

## Security and trust
- Pin wheel and bundle hashes; treat camera frames as sensitive biometric-adjacent data.
- Gate camera/microphone access behind explicit user consent on client platforms.

## Version notes
- Releases are versioned on GitHub/PyPI; pin mediapipe per target platform (desktop wheel vs mobile SDK) together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The google-ai-edge/mediapipe repository is Apache-2.0 licensed and | https://github.com/google-ai-edge/mediapipe | 2026-12-11 |
| `ev-002` | MediaPipe vision documentation | https://developers.google.com/mediapipe/solutions/vision | 2026-12-11 |

**Unknowns:** Legacy solutions API vs Tasks API availability varies by platform and mediapipe release; pin the wheel per target platform. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
