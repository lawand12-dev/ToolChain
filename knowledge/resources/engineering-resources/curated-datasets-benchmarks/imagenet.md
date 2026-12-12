---
schema_version: "2.0.0"
id: "resource:imagenet"
record_revision: 1
kind: "engineering_resource"
name: "ImageNet"
aliases: ["ImageNet-1k", "ILSVRC", "ImageNet Large Scale Visual Recognition Challenge"]
summary: "Large-scale image classification dataset spanning 1000 object classes with 1,281,167 training, 50,000 validation, and 100,000 test images (ILSVRC subset)."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer:
  name: "ImageNet project"
  type: "foundation"
  url: "https://www.image-net.org/"
external_ids: {}
links:
  official_site: "https://www.image-net.org/"
  documentation: "https://www.image-net.org/download.php"
  repository: null
  changelog: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Download requires registering on image-net.org and agreeing to the dataset terms; no single SPDX licence expression was pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "ILSVRC 1000-class subset remains the standard large-scale image classification benchmark; access is gated by registration and terms agreement."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You measure large-scale image classification accuracy (top-1/top-5) on the standard fixed 1000-class validation set.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You pre-train or fine-tune a vision backbone and need a comparable public benchmark score.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You cannot register and accept the ImageNet terms, or you need data you may freely redistribute commercially.", evidence_ids: ["ev-001"]}
    - {statement: "Your task is small-image, detection, segmentation, or domain-specific imagery that the 1000-class subset does not represent.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Canonical large-scale classification benchmark, traded against gated access, large download size, and research-oriented terms.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:pytorch", relation: "works_with", conditions: "PyTorch torchvision ImageFolder-style loaders consume the downloaded JPEG trees and class-index mapping you prepare from the archive.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download only from the official site after verifying the archive; treat the image tree as untrusted data and scan any accompanying scripts before running them."
evidence:
  - {id: "ev-001", claim: "The official ImageNet download page states this dataset spans 1000 object classes and contains 1,281,167 training, 50,000 validation, and 100,000 test images.", source_url: "https://www.image-net.org/download.php", source_tier: "tier1_official_primary", version_scope: "ILSVRC subset", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Russakovsky et al. (arXiv:1409.0575) describe the ImageNet Large Scale Visual Recognition Challenge benchmark and its classification task.", source_url: "https://arxiv.org/abs/1409.0575", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official download page requires login/requesting access and agreeing to terms of access; official-domain description frames use as non-commercial research/education (no price stated). (accessed 2026-12-12).", "source_url": "https://www.image-net.org/download", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact licence and permitted uses are governed by the gated ImageNet terms; no SPDX expression was pinned for this record. Confirm terms before redistributing or commercial use."
  - "Which ImageNet subset/year and archive revision was used must be cited with any score; this record pins the ILSVRC 1000-class counts only."
spec:
  resource_subtype: "benchmark"
  format: "image classification dataset (JPEG/PNG, 1000 classes; ILSVRC2012 subset)"
  intended_audience: "Computer-vision researchers, ML engineers benchmarking classification models"
  standard_body: "ImageNet project"
  spec_version: "ILSVRC (ImageNet-1k)"
  last_major_update: null
---

# ImageNet
## Overview
ImageNet is a large-scale image classification dataset organised around the WordNet hierarchy. The widely used ILSVRC subset covers 1000 object classes with 1,281,167 training images, 50,000 validation images, and 100,000 test images. Models are scored by top-1 and top-5 accuracy on the fixed validation set, making ImageNet scores a common comparability yardstick for vision backbones.

## When to use
- You measure large-scale image classification accuracy (top-1/top-5) on the standard fixed 1000-class validation set.
- You pre-train or fine-tune a vision backbone and need a comparable public benchmark score.

## When to avoid
- You cannot register and accept the ImageNet terms, or you need data you may freely redistribute commercially.
- Your task is small-image, detection, segmentation, or domain-specific imagery that the 1000-class subset does not represent.

## Installation and setup
There is no package to install and no open direct download. Register on the official site, agree to the terms of use, then download the ILSVRC2012 training and validation archives from the download page (an official Kaggle competition copy is the documented alternative):

```bash
# 1. Register at https://www.image-net.org/ and accept the terms of use
# 2. Download the ILSVRC2012 train/val archives from https://www.image-net.org/download.php
# 3. Extract to a local tree, e.g. data/imagenet/train/<wnid>/*.JPEG and data/imagenet/val/<wnid>/*.JPEG
```

Test labels are not distributed for the full test set, so use the validation split for scoring.

## Configuration and usage
Load the extracted tree with a standard folder dataset and report the split and class count with every score:

```python
from torchvision import datasets, transforms

val = datasets.ImageFolder(
    "data/imagenet/val",
    transforms.Compose([transforms.Resize(256), transforms.CenterCrop(224),
                        transforms.ToTensor()]),
)
print(len(val), len(val.classes))  # expect 50,000 images, 1000 classes
```

## Limitations and trade-offs
- Canonical large-scale classification benchmark, traded against gated access, large download size, and research-oriented terms.
- The 1000-class subset is a fixed slice of the full ImageNet hierarchy; other subsets and years have different class sets.
- Web-scraped imagery carries label noise and demographic/geographic skew inherited from the source collection.

## Security and trust
- Download only from the official site after verifying the archive; treat the image tree as untrusted data and scan any accompanying scripts before running them.
- Keep registration credentials out of training scripts and logs.
- Review any third-party mirrors before use; the official gated download is the terms-compliant source.

## Version notes
- No numbered latest_stable release is recorded (null per policy); cite the subset (ILSVRC/ImageNet-1k) and archive revision you used.
- Licence expression was not pinned in this record; the gated site terms govern permitted use and redistribution.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official download page: 1000 classes, split counts | image-net.org | 2026-12-11 |
| `ev-002` | ILSVRC paper describing the benchmark (arXiv:1409.0575) | arxiv.org | 2026-12-11 |

**Unknowns:** Exact licence and permitted uses are governed by the gated ImageNet terms; no SPDX expression was pinned for this record. Confirm terms before redistributing or commercial use. Which ImageNet subset/year and archive revision was used must be cited with any score; this record pins the ILSVRC 1000-class counts only.
