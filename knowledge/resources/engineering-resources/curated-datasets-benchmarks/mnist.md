---
schema_version: "2.0.0"
id: "resource:mnist"
record_revision: 1
kind: "engineering_resource"
name: "MNIST"
aliases: ["MNIST handwritten digits"]
summary: "Handwritten-digit classification dataset of 60,000 training and 10,000 test 28x28 grayscale images across 10 digit classes."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer:
  name: "Yann LeCun"
  type: "individual"
  url: "https://yann.lecun.com/exdb/mnist/"
external_ids: {}
links:
  official_site: "https://yann.lecun.com/exdb/mnist/"
  documentation: null
  repository: null
  changelog: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Publicly downloadable dataset files from the official page; a single SPDX licence expression covering the images and labels was not verified."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Classic 1998 handwritten-digit benchmark; saturated as a capability signal but still used as a smoke-test and teaching dataset."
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
    - {statement: "You need a tiny, fixed handwritten-digit classification task to smoke-test a training pipeline end to end.", evidence_ids: ["ev-001"]}
    - {statement: "You teach or prototype basic image classification with a 60,000/10,000 train/test split and 10 classes.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need evidence about modern vision capability; MNIST is saturated and far easier than natural-image tasks.", evidence_ids: ["ev-001"]}
    - {statement: "You need colour, object, or scene imagery; MNIST contains only centred grayscale handwritten digits.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Zero-friction starter benchmark with fixed splits, traded against saturation and no resemblance to production imagery.", evidence_ids: ["ev-001"]}
relationships:
  - {target_id: "tech:pytorch", relation: "works_with", conditions: "torchvision.datasets.MNIST downloads and parses the same official IDX files used by the reference page.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:tensorflow", relation: "works_with", conditions: "Keras tf.keras.datasets.mnist loads the same 60,000/10,000 split from the standard hosted copy of the files.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download only the IDX/gzip files from the official page; treat any third-party loader scripts as untrusted code and review them before running."
evidence:
  - {id: "ev-001", claim: "The official MNIST page by Yann LeCun presents the handwritten-digit dataset with 60,000 training and 10,000 test examples of 28x28 grayscale images.", source_url: "https://yann.lecun.com/exdb/mnist/", source_tier: "tier1_official_primary", version_scope: "current dataset page", observed_at: "2026-12-11"}
  - {"id": "ev-002", "claim": "Official pricing page states: Authorized CVDF mirror page states Prof. Yann LeCun allowed CVDF to host a copy of MNIST (60k train/10k test) and links the original yann.lecun.com site, per mirror repo page. (accessed 2026-12-12).", "source_url": "https://github.com/cvdfoundation/mnist", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to resource:mnist: license.spdx (source: https://huggingface.co/api/datasets/ylecun/mnist).'
    source_url: https://huggingface.co/api/datasets/ylecun/mnist
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "A single licence expression covering the images, labels, and page files was not verified for this record on 2026-12-11; confirm terms on the official page before redistributing a derived copy."
  - "Variants such as EMNIST, Fashion-MNIST, and KMNIST are different datasets; cite MNIST specifically and do not mix its splits with variant splits."
spec:
  resource_subtype: "benchmark"
  format: "handwritten digit images (IDX/gzip files, 28x28 grayscale, 10 classes)"
  intended_audience: "ML beginners, researchers sanity-checking classifiers, pipeline smoke tests"
  standard_body: "Yann LeCun (LeCun et al.)"
  spec_version: null
  last_major_update: null
---

# MNIST
## Overview
MNIST is a handwritten-digit classification dataset built from normalised images of handwritten digits, each 28x28 grayscale pixels centred in the frame. The official release provides 60,000 training examples and 10,000 test examples across the 10 digit classes 0-9. It is the classic first dataset for image-classification pipelines, and modern errors on it are routinely below 1% for simple models.

## When to use
- You need a tiny, fixed handwritten-digit classification task to smoke-test a training pipeline end to end.
- You teach or prototype basic image classification with a 60,000/10,000 train/test split and 10 classes.

## When to avoid
- You need evidence about modern vision capability; MNIST is saturated and far easier than natural-image tasks.
- You need colour, object, or scene imagery; MNIST contains only centred grayscale handwritten digits.

## Installation and setup
Download the four IDX/gzip files from the official page; there is no package service to install:

```bash
mkdir -p data/mnist && cd data/mnist
base=https://yann.lecun.com/exdb/mnist
for f in train-images-idx3-ubyte.gz train-labels-idx1-ubyte.gz \
         t10k-images-idx3-ubyte.gz t10k-labels-idx1-ubyte.gz; do
  curl -O "$base/$f"
done
```

Alternatively, `torchvision.datasets.MNIST(root=..., download=True)` fetches the same files automatically when network access is available.

## Configuration and usage
```python
from torchvision import datasets

train = datasets.MNIST("data/", train=True, download=False)
test = datasets.MNIST("data/", train=False, download=False)
print(len(train), len(test))  # 60000 training, 10000 test
```

Report the split (train/test) and preprocessing with any accuracy figure; do not compare against EMNIST or Fashion-MNIST numbers.

## Limitations and trade-offs
- Zero-friction starter benchmark with fixed splits, traded against saturation and no resemblance to production imagery.
- Digits are size-normalised and centred, so MNIST does not test translation, clutter, or background robustness.
- Writer overlap and near-duplicates between splits are documented quirks of the original collection.

## Security and trust
- Download only the IDX/gzip files from the official page; treat any third-party loader scripts as untrusted code and review them before running.
- Keep downloads in a data directory separate from code, and verify file sizes after transfer.

## Version notes
- No numbered latest_stable release is recorded (null per policy); the four IDX files on the official page are the reference artefact.
- Licence expression was not pinned in this record; verify terms on the official page before redistributing a derived copy.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official page: 60,000 train / 10,000 test, 28x28 grayscale digits | yann.lecun.com | 2026-12-11 |

**Unknowns:** A single licence expression covering the images, labels, and page files was not verified for this record on 2026-12-11; confirm terms on the official page before redistributing a derived copy. Variants such as EMNIST, Fashion-MNIST, and KMNIST are different datasets; cite MNIST specifically and do not mix its splits with variant splits.
