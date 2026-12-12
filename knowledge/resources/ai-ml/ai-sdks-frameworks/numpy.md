---
schema_version: "2.0.0"
id: "tech:numpy"
record_revision: 1
kind: "library"
name: "NumPy"
aliases: ["numpy"]
summary: "BSD-3-Clause foundational Python array library providing N-dimensional arrays and numeric routines underpinning the scientific ML stack."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "cross-platform"]
maintainer:
  name: "NumPy Developers"
  type: "community"
  url: "https://numpy.org"
external_ids:
  context7_id: "/numpy/numpy"
  github_repo: "numpy/numpy"
  pypi_package: "numpy"
  purl: "pkg:pypi/numpy"
links:
  official_site: "https://numpy.org"
  documentation: "https://numpy.org/doc/stable/"
  repository: "https://github.com/numpy/numpy"
  changelog: "https://github.com/numpy/numpy/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source library; compute is your own infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "The array substrate for pandas, SciPy, scikit-learn, and PyTorch interoperability in Python services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.5.5"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2024-06-16"}]
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2024-06-16"}]
fit:
  use_when:
    - {"statement": "You need fast N-dimensional arrays, broadcasting, linear algebra, and numeric kernels in Python.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are building data pipelines, ML features, or embeddings processing on the standard Python stack.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need labelled tabular data structures (use pandas) or high-level statistics/signal routines (use SciPy).", "evidence_ids": ["ev-001"]}
    - {"statement": "You need GPU tensor autograd training loops; use PyTorch or JAX.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Universal interoperability trades against imperative array programming and copy/broadcast footguns in large pipelines.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pandas DataFrames are built on NumPy arrays and interoperate directly with them.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scipy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SciPy scientific routines operate on NumPy arrays across the stack.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "scikit-learn estimators consume and produce NumPy arrays as their interchange format.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read"]
  trust_notes: "Pin NumPy with your Python and dependent wheels (pandas/SciPy/scikit-learn); validate untrusted array files (npy/npz) before loading."
evidence:
  - {"id": "ev-001", "claim": "The numpy/numpy repository is BSD-3-Clause licensed and presents NumPy as the fundamental array library for Python.", "source_url": "https://github.com/numpy/numpy", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "NumPy documentation covers ndarray operations, broadcasting, linear algebra, and random number generation.", "source_url": "https://numpy.org/doc/stable/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms numpy latest stable version 2.5.5 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/numpy/json","source_tier":"tier2_registry_advisory","version_scope":"2.5.5","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/numpy/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/numpy/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Numpy 2.x migration details (removed aliases, dtype behaviour) vary by dependent library; pin versions together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "numpy"
  install_command: "pip install numpy"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python >=3.10 for current releases; pin wheels matched to pandas/SciPy/scikit-learn"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# NumPy

## Overview
NumPy is the foundational array-computing library for Python: fast N-dimensional arrays (ndarray), broadcasting, linear algebra, Fourier transforms, and random sampling implemented in C/Fortran. Nearly every Python ML library (pandas, SciPy, scikit-learn, PyTorch tensor interchange) builds on its array model and dtype system.

## When to use
- You need fast N-dimensional arrays, broadcasting, linear algebra, and numeric kernels in Python.
- You are building data pipelines, ML features, or embeddings processing on the standard Python stack.

## When to avoid
- You need labelled tabular data structures (use pandas) or high-level statistics/signal routines (use SciPy).
- You need GPU tensor autograd training loops; use PyTorch or JAX.

## Installation and setup
Install the wheel for your platform and pin it with your data-stack companions:
```bash
pip install numpy
```

## Configuration and usage
Core array operations with explicit dtypes:
```python
import numpy as np

x = np.asarray([[1.0, 2.0], [3.0, 4.0]], dtype=np.float64)
print(x.shape, x.mean(axis=1))
print(np.linalg.solve(x, np.array([5.0, 11.0])))
```

## Limitations and trade-offs
- Large intermediates copy eagerly; watch memory when broadcasting big feature matrices.
- CPU-only: GPU tensors and autograd belong to PyTorch/JAX, not NumPy.

## Security and trust
- Pin wheels from PyPI with hashes in lockfiles; NumPy is native code loaded into your process.
- Load .npy/.npz only from trusted sources and pass allow_pickle explicitly for object arrays.

## Version notes
- Releases are versioned on GitHub/PyPI; pin NumPy jointly with pandas, SciPy, and scikit-learn wheels.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The numpy/numpy repository is BSD-3-Clause licensed and | https://github.com/numpy/numpy | 2026-12-11 |
| `ev-002` | NumPy documentation | https://numpy.org/doc/stable/ | 2026-12-11 |

**Unknowns:** Numpy 2.x migration details (removed aliases, dtype behaviour) vary by dependent library; pin versions together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
