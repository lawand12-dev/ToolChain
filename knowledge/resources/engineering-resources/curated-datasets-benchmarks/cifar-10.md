---
schema_version: "2.0.0"
id: "resource:cifar-10"
record_revision: 1
kind: "engineering_resource"
name: "CIFAR-10/100"
aliases: ["CIFAR-10", "CIFAR-100"]
summary: "Small-image classification datasets of 60,000 32x32 colour images each: CIFAR-10 with 10 classes and CIFAR-100 with 100 fine classes in 20 superclasses."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer:
  name: "Alex Krizhevsky"
  type: "individual"
  url: "https://www.cs.toronto.edu/~kriz/cifar.html"
external_ids: {}
links:
  official_site: "https://www.cs.toronto.edu/~kriz/cifar.html"
  documentation: null
  repository: null
  changelog: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Publicly downloadable archives from the University of Toronto page; a single SPDX licence expression covering images and labels was not verified."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Standard small-image classification benchmark pair (Krizhevsky 2009); CIFAR-10 for quick object classification, CIFAR-100 for finer-grained classes."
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
    - {statement: "You benchmark small-image classification or augmentation strategies on a fixed 50,000/10,000 train/test split.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need a harder variant than CIFAR-10; switch to CIFAR-100's 100 fine classes grouped into 20 superclasses.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need high-resolution or real-world scene imagery; every CIFAR image is a tiny 32x32 crop.", evidence_ids: ["ev-001"]}
    - {statement: "You cite a score without naming CIFAR-10 vs CIFAR-100; the two datasets differ in class count and difficulty.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Fast, fixed, widely replicated small-image benchmark, traded against tiny 32x32 inputs that do not represent deployment imagery.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:pytorch", relation: "works_with", conditions: "torchvision.datasets.CIFAR10/CIFAR100 download and parse the same official tar archives from the Toronto page.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download only the official tar archives from the Toronto page; treat loader scripts from third parties as untrusted code and review them before running."
evidence:
  - {id: "ev-001", claim: "The official Toronto page presents CIFAR-10 (50,000 train / 10,000 test, 10 classes) and CIFAR-100 (same split, 100 fine classes in 20 superclasses), all 32x32 colour images.", source_url: "https://www.cs.toronto.edu/~kriz/cifar.html", source_tier: "tier1_official_primary", version_scope: "current dataset page", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Krizhevsky and Hinton (2009) introduced the CIFAR datasets in Learning Multiple Layers of Features from Tiny Images.", source_url: "https://www.cs.toronto.edu/~kriz/learning-features-2009-TR.pdf", source_tier: "tier1_official_primary", version_scope: "2009 technical report", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official page lists CIFAR-10/CIFAR-100 downloads and asks users to cite the tech report; no price is stated, per official page. (accessed 2026-12-12).", "source_url": "https://www.cs.toronto.edu/~kriz/cifar.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "A single licence expression covering the images and labels was not verified for this record on 2026-12-11; confirm terms on the official page before redistributing a derived copy."
  - "Always cite whether CIFAR-10 or CIFAR-100 (and fine vs coarse labels for CIFAR-100) produced a score; the two are not interchangeable."
spec:
  resource_subtype: "benchmark"
  format: "small colour image classification dataset (Python/Matlab/binary batches, 32x32, 10 or 100 classes)"
  intended_audience: "Computer-vision researchers, ML engineers benchmarking small-image classifiers"
  standard_body: "Alex Krizhevsky (University of Toronto)"
  spec_version: "CIFAR-10 / CIFAR-100 (Krizhevsky 2009)"
  last_major_update: null
---

# CIFAR-10/100
## Overview
CIFAR-10 and CIFAR-100 are small-image classification datasets introduced by Alex Krizhevsky in 2009. Each contains 60,000 32x32 colour images split into 50,000 training and 10,000 test examples. CIFAR-10 has 10 classes (airplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck); CIFAR-100 replaces them with 100 fine classes grouped into 20 superclasses, with both fine and coarse labels provided per image.

## When to use
- You benchmark small-image classification or augmentation strategies on a fixed 50,000/10,000 train/test split.
- You need a harder variant than CIFAR-10; switch to CIFAR-100's 100 fine classes grouped into 20 superclasses.

## When to avoid
- You need high-resolution or real-world scene imagery; every CIFAR image is a tiny 32x32 crop.
- You cite a score without naming CIFAR-10 vs CIFAR-100; the two datasets differ in class count and difficulty.

## Installation and setup
Download the official tar archive for the variant you need from the Toronto page; there is no package service:

```bash
mkdir -p data/cifar && cd data/cifar
# CIFAR-10 (pick one archive):
curl -O https://www.cs.toronto.edu/~kriz/cifar-10-python.tar.gz
# CIFAR-100 instead:
# curl -O https://www.cs.toronto.edu/~kriz/cifar-100-python.tar.gz
tar -xzf cifar-10-python.tar.gz
```

Alternatively, `torchvision.datasets.CIFAR10(root=..., download=True)` (or `CIFAR100`) fetches the same archive automatically.

## Configuration and usage
```python
from torchvision import datasets

train = datasets.CIFAR10("data/", train=True, download=False)
test = datasets.CIFAR10("data/", train=False, download=False)
print(len(train), len(test))  # 50000 training, 10000 test
```

For CIFAR-100, state whether you scored against the 100 fine labels or the 20 coarse superclass labels.

## Limitations and trade-offs
- Fast, fixed, widely replicated small-image benchmark, traded against tiny 32x32 inputs that do not represent deployment imagery.
- Object classes are broad and single-label; CIFAR-100's fine/coarse duality makes scores easy to misreport.
- Tiny crops from web imagery carry label noise and no localisation, occlusion, or multi-object annotations.

## Security and trust
- Download only the official tar archives from the Toronto page; treat loader scripts from third parties as untrusted code and review them before running.
- Extract archives in a dedicated data directory and keep credentials out of training scripts and logs.

## Version notes
- No numbered latest_stable release is recorded (null per policy); cite CIFAR-10 vs CIFAR-100 and the archive you used.
- Licence expression was not pinned in this record; verify terms on the official page before redistributing a derived copy.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official page: 60,000 32x32 images, 10 classes / 100 fine in 20 superclasses | cs.toronto.edu | 2026-12-11 |
| `ev-002` | Krizhevsky & Hinton (2009) technical report introducing CIFAR | cs.toronto.edu | 2026-12-11 |

**Unknowns:** A single licence expression covering the images and labels was not verified for this record on 2026-12-11; confirm terms on the official page before redistributing a derived copy. Always cite whether CIFAR-10 or CIFAR-100 (and fine vs coarse labels for CIFAR-100) produced a score; the two are not interchangeable.
