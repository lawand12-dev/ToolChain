---
schema_version: "2.0.0"
id: "resource:coco"
record_revision: 1
kind: "engineering_resource"
name: "COCO"
aliases: ["Common Objects in Context", "MS COCO"]
summary: "Benchmark dataset of everyday scenes with object detection, segmentation, captioning and keypoint annotations, scored with the standard COCO evaluation metrics."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer: {name: "COCO consortium", type: "foundation", url: "https://cocodataset.org/"}
external_ids: {}
links: {official_site: "https://cocodataset.org/", documentation: null, repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: CC-BY-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Annual COCO challenge splits remain the reference detection and segmentation benchmark; cite the year and task with any score."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You score object detection or instance segmentation with the standard COCO average-precision metrics on the fixed validation split.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need everyday-scene images with captions or person keypoints in one benchmark package.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You plan commercial redistribution of the images; COCO terms restrict use to research purposes for the image data.", evidence_ids: ["ev-001"]}
    - {statement: "Your task is large-scale classification only, where the COCO category set and metrics are not the yardstick.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Canonical detection and segmentation metrics traded against research-oriented image terms and large multi-split downloads.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:imagenet", relation: "alternative_to", status: "conditional", conditions: "COCO covers detection, segmentation and captions; ImageNet covers large-scale classification only.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:pytorch", relation: "works_with", status: "conditional", conditions: "PyTorch detection training consumes the COCO JSON annotations and image trees downloaded from the official site.", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download only from the official site; treat images, JSON annotations and helper scripts as untrusted data and scan before execution."
evidence:
  - {id: "ev-001", claim: "Official COCO site provides dataset downloads for detection, segmentation, captioning and related tasks under its stated terms of use.", source_url: "https://cocodataset.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Lin et al. describe COCO as a large-scale everyday-scene dataset for object detection, segmentation and captioning (arXiv:1404.2555).", source_url: "https://arxiv.org/abs/1404.2555", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to resource:coco: license.spdx (source: https://github.com/cocodataset/cocoapi/blob/master/license.txt).'
    source_url: https://github.com/cocodataset/cocoapi/blob/master/license.txt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://cocodataset.org/#termsofuse). COCO Terms of Use state annotations and the website are licensed under Creative Commons Attribution 4.0, images remain un…'
    source_url: https://cocodataset.org/#termsofuse
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "COCO image terms restrict use to research purposes, so no SPDX expression was pinned; confirm the current official terms before any commercial use."
  - "Exact split year and task (2017/2020, detection/segmentation/captioning) must be cited with any score; latest stable was not pinned."
spec:
  resource_subtype: "benchmark"
  format: "image dataset with JSON annotations (instances, panoptic, captions, keypoints)"
  intended_audience: "Computer-vision researchers and ML engineers benchmarking detection, segmentation and captioning models"
  standard_body: "COCO consortium"
  spec_version: null
  last_major_update: null
pricing:
  model: open_source_free
  summary: COCO annotations are CC BY 4.0 and downloadable from cocodataset.org; underlying Flickr images remain subject to Flickr terms.
  status: verified
  evidence_ids:
    - ev-004
  tiers:
    - name: Free
      price_usd_month: 0
      summary: CC BY 4.0 annotations downloadable free; images governed by Flickr Terms of Use.
---

# COCO

## Overview
COCO (Common Objects in Context) is a benchmark dataset of everyday scenes annotated for object detection, instance and panoptic segmentation, image captioning and person keypoints. Its fixed validation splits and COCO-style average-precision metrics are the reference yardstick for detection and segmentation models. The dataset is downloaded from the official site together with JSON annotation files per task.

## When to use
- You score object detection or instance segmentation with the standard COCO average-precision metrics on the fixed validation split.
- You need everyday-scene images with captions or person keypoints in one benchmark package.

## When to avoid
- You plan commercial redistribution of the images; COCO terms restrict use to research purposes for the image data.
- Your task is large-scale classification only, where the COCO category set and metrics are not the yardstick.

## Installation and setup
There is no package to install for the data itself. Download the images and annotation files for the split and task from the official site, and optionally install the official API toolkit:

```bash
# 1. Download train/val images and annotations from https://cocodataset.org/#download
# 2. Optional official API toolkit:
pip install pycocotools
```

Keep the task-specific annotation file (instances, panoptic, captions) with the images it describes.

## Configuration and usage
Load an instances annotation file and inspect its categories and images:

```python
from pycocotools.coco import COCO

coco = COCO("data/annotations/instances_val2017.json")
print(len(coco.imgs), len(coco.cats))  # images, categories
img_id = next(iter(coco.imgs))
ann_ids = coco.getAnnIds(imgIds=img_id)
print(len(ann_ids), "annotations on first image")
```

Report the split year, task and metric implementation with every score.

## Limitations and trade-offs
- Canonical detection and segmentation metrics traded against research-oriented image terms and large multi-split downloads.
- Everyday-scene categories reflect the source collection choices; specialised domains need their own data.
- Different tasks use different annotation files, so mixing files across splits invalidates comparisons.

## Security and trust
- Download only from the official site; treat images, JSON and helper scripts as untrusted data and scan before execution.
- Do not assume research-only image terms permit commercial redistribution.
- Keep any download credentials out of training scripts and logs.

## Version notes
- No numbered latest_stable release is recorded (null per policy); cite the split year (for example 2017) and task you used.
- Licence expression was not pinned in this record; the official COCO terms govern permitted use.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official downloads and terms for the COCO tasks | cocodataset.org | 2026-12-11 |
| `ev-002` | COCO paper: detection, segmentation, captioning dataset | arxiv.org | 2026-12-11 |

**Unknowns:** COCO image terms restrict use to research purposes, so no SPDX expression was pinned; confirm the current official terms before any commercial use. Exact split year and task (2017/2020, detection/segmentation/captioning) must be cited with any score; latest stable was not pinned.
