---
schema_version: "2.0.0"
id: "resource:open-images"
record_revision: 2
kind: "engineering_resource"
name: "Open Images"
aliases: ["Open Images Dataset", "Open Images V7"]
summary: "Large-scale computer-vision dataset of about nine million Flickr images with image-level labels, bounding boxes, segmentation masks and visual relationships for benchmarks."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer: {name: "Open Images project (Google)", type: "company", url: "https://storage.googleapis.com/openimages/web/index.html"}
external_ids: {}
links: {official_site: "https://storage.googleapis.com/openimages/web/index.html", documentation: "https://storage.googleapis.com/openimages/web/download_v7.html", repository: "https://github.com/quiltdata/open-images", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Apache-2.0
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "V7 is the current published edition on the official site; cite the edition and annotation subset with any score."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You benchmark object detection, instance segmentation or visual relationship prediction at large scale on the fixed official splits.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You pre-train or validate a vision model and need box, mask or relationship annotations beyond image-level labels.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need captioning, keypoints or panoptic annotations, which are not the Open Images annotation types.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot verify the licence terms for the image and annotation parts separately before redistribution or commercial use.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Very large annotation breadth traded against a multi-gigabyte download, Flickr imagery skew and split terms to verify separately.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:imagenet", relation: "alternative_to", status: "conditional", conditions: "Use Open Images when detection or segmentation annotations matter; ImageNet remains the classification-only yardstick.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:pytorch", relation: "works_with", status: "conditional", conditions: "PyTorch loaders can consume the downloaded image tree together with the official CSV annotation files you convert locally.", evidence_ids: ["ev-002"]}
  - {target_id: "resource:coco", relation: "alternative_to", status: "conditional", conditions: "Open Images provides large-scale detection annotations while COCO provides detection, segmentation, and captioning annotations.", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download only from the official storage site; treat images and any helper scripts as untrusted data and scan before execution."
evidence:
  - {id: "ev-001", claim: "Official Open Images V7 page lists 15,851,536 boxes on 600 classes, 2,785,498 segmentations on 350 classes and 3,284,280 relationships.", source_url: "https://storage.googleapis.com/openimages/web/index.html", source_tier: "tier1_official_primary", version_scope: "V7", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official V7 download page provides annotation files covering bounding boxes, segmentations, visual relationships, image labels and point labels.", source_url: "https://storage.googleapis.com/openimages/web/download_v7.html", source_tier: "tier1_official_primary", version_scope: "V7", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Open Images V7 download page provides annotation files for bounding boxes, segmentations, visual relationships, and image labels."
    source_url: "https://storage.googleapis.com/openimages/web/download_v7.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official openimages/dataset LICENSE file states the Apache License 2.0 terms for the dataset repository."
    source_url: "https://raw.githubusercontent.com/openimages/dataset/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://storage.googleapis.com/openimages/web/download_v7.html). Open Images V7 download page invites downloading training/test/validation images packaged in c…'
    source_url: https://storage.googleapis.com/openimages/web/download_v7.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Licence terms for images versus annotations were not pinned to a single SPDX expression in this record; verify the current official terms before reuse."
  - "Exact latest stable edition beyond V7 was not pinned; cite the edition, split and annotation subset used with any score."
spec:
  resource_subtype: "benchmark"
  format: "image dataset with CSV annotation files (image labels, bounding boxes, segmentation masks, relationships, point labels)"
  intended_audience: "Computer-vision researchers and ML engineers benchmarking detection and segmentation models"
  standard_body: "Open Images project"
  spec_version: "V7"
  last_major_update: null
pricing:
  model: open_source_free
  summary: Open Images V7 images and annotations are downloadable free from the official Google-hosted download page; image reuse follows source-image terms.
  status: verified
  evidence_ids:
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Packaged image/annotation downloads offered from the official Open Images V7 page.
---

# Open Images

## Overview
Open Images is a large-scale computer-vision dataset built from Flickr images with several annotation types: image-level labels, object bounding boxes on 600 classes, instance segmentation masks, visual relationships and point labels. The official V7 page reports 15,851,536 boxes, 2,785,498 segmentations and 3,284,280 relationship annotations. It serves as a benchmark for detection, segmentation and relationship prediction rather than plain classification.

## When to use
- You benchmark object detection, instance segmentation or visual relationship prediction at large scale on the fixed official splits.
- You pre-train or validate a vision model and need box, mask or relationship annotations beyond image-level labels.

## When to avoid
- You need captioning, keypoints or panoptic annotations, which are not the Open Images annotation types.
- You cannot verify the licence terms for the image and annotation parts separately before redistribution or commercial use.

## Installation and setup
There is no package to install. Download the image IDs or archives and the annotation CSV files for the edition you cite from the official download page:

```bash
# 1. From https://storage.googleapis.com/openimages/web/download_v7.html
#    download the V7 annotation CSVs (boxes, masks, relationships, labels)
# 2. Download the referenced images into a local tree, e.g. data/open-images/
ls data/open-images/ | head
```

Only download from the official storage site and verify checksums where provided.

## Configuration and usage
Load a bounding-box annotation file and join it to the local image tree:

```python
import csv
from pathlib import Path

rows = list(csv.DictReader(open("data/annotations/oidv7-val-annotations-bboxes.csv")))
print(len(rows), rows[0]["LabelName"], rows[0]["XMin"], rows[0]["XMax"])  # normalised box coords
image_path = Path("data/open-images") / (rows[0]["ImageID"] + ".jpg")
print(image_path.exists())
```

Report the edition (V7), split and annotation subset alongside every metric.

## Limitations and trade-offs
- Very large annotation breadth traded against a multi-gigabyte download, Flickr imagery skew and split terms to verify separately.
- Web-sourced imagery inherits geographic, demographic and label-quality skew from its sources.
- Annotation subsets differ in class counts (for example 600 box classes versus 350 segmentation classes).

## Security and trust
- Download only from the official site; treat images and any accompanying scripts as untrusted data and scan them before running code.
- Keep download credentials and tokens out of training scripts and logs.
- Review third-party mirrors before use; the official download path is the terms-compliant source.

## Version notes
- No numbered latest_stable release is recorded (null per policy); cite the edition (V7), split and annotation files you used.
- Licence expression was not pinned in this record; the official terms for images and annotations govern permitted use.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | V7 counts: boxes, segmentations, relationships | storage.googleapis.com/openimages | 2026-12-11 |
| `ev-002` | V7 annotation files and download contents | storage.googleapis.com/openimages | 2026-12-11 |

**Unknowns:** Licence terms for images versus annotations were not pinned to a single SPDX expression in this record; verify the current official terms before reuse. Exact latest stable edition beyond V7 was not pinned; cite the edition, split and annotation subset used with any score.
