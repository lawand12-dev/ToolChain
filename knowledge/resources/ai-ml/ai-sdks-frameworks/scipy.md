---
schema_version: "2.0.0"
id: "tech:scipy"
record_revision: 1
kind: "library"
name: "SciPy"
aliases: ["scipy"]
summary: "BSD-3-Clause Python scientific-computing library adding optimisation, statistics, signal/image processing, and sparse linear algebra on NumPy."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source", "python", "cross-platform"]
maintainer:
  name: "SciPy Developers"
  type: "community"
  url: "https://scipy.org"
external_ids:
  context7_id: "/scipy/scipy"
  github_repo: "scipy/scipy"
  pypi_package: "scipy"
  purl: "pkg:pypi/scipy"
links:
  official_site: "https://scipy.org"
  documentation: "https://docs.scipy.org/doc/scipy/"
  repository: "https://github.com/scipy/scipy"
  changelog: "https://github.com/scipy/scipy/releases"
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
languages: ["Python", "C", "Fortran"]
software_status:
  state: "active"
  replaced_by: null
  note: "The scientific-functions layer above NumPy for statistics, optimisation, and signal processing in Python services."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.18.1"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2017-10-25"}]
  lts: null
fit:
  use_when:
    - {"statement": "You need scipy.stats, optimisation, interpolation, sparse solvers, or signal processing on NumPy arrays.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You are implementing classical-ML baselines, simulations, or numeric services in Python.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need tabular wrangling (pandas) or estimator pipelines (scikit-learn) rather than numeric routines.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need GPU autograd or deep-learning training; use PyTorch or JAX.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Battle-tested numeric routines trade against CPU-bound execution and API breadth that rewards pinning submodules carefully.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:numpy", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SciPy builds directly on NumPy arrays and the linear-algebra ecosystem.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:scikit-learn", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "scikit-learn depends on SciPy sparse structures and optimisation utilities.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Pandas pipelines hand arrays to SciPy statistics and optimisation routines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest-timeout
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:threadpoolctl
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:hypothesis
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:cython
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:linkify-it-py
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pycodestyle
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read"]
  trust_notes: "Pin SciPy with NumPy wheels from PyPI; validate numeric inputs (shapes, dtypes, NaNs) before solver calls."
evidence:
  - {"id": "ev-001", "claim": "The scipy/scipy repository is BSD-3-Clause licensed and describes SciPy as fundamental algorithms for scientific computing in Python.", "source_url": "https://github.com/scipy/scipy", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "SciPy documentation covers stats, optimize, signal, sparse, interpolate, and integrate submodules.", "source_url": "https://docs.scipy.org/doc/scipy/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms scipy latest stable version 1.18.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/scipy/json","source_tier":"tier2_registry_advisory","version_scope":"1.18.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/scipy/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/scipy/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:scipy: PyPI requires_dist of scipy@1.18.1: numpy<2.8,>=2.0.0 (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:scipy: PyPI requires_dist of scipy@1.18.1: pytest>=8.0.0; extra == "test" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:scipy: PyPI requires_dist of scipy@1.18.1: pytest-cov; extra == "test" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest-timeout for tech:scipy: PyPI requires_dist of scipy@1.18.1: pytest-timeout; extra == "test" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:scipy: PyPI requires_dist of scipy@1.18.1: pytest-xdist; extra == "test" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:threadpoolctl for tech:scipy: PyPI requires_dist of scipy@1.18.1: threadpoolctl; extra == "test" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:hypothesis for tech:scipy: PyPI requires_dist of scipy@1.18.1: hypothesis>=6.30; extra == "test" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:cython for tech:scipy: PyPI requires_dist of scipy@1.18.1: Cython; extra == "test" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:scipy: PyPI requires_dist of scipy@1.18.1: sphinx<8.2.0,>=5.0.0; extra == "doc" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:scipy: PyPI requires_dist of scipy@1.18.1: matplotlib>=3.5; extra == "doc" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:linkify-it-py for tech:scipy: PyPI requires_dist of scipy@1.18.1: linkify-it-py; extra == "doc" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:scipy: PyPI requires_dist of scipy@1.18.1: tabulate; extra == "doc" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:click for tech:scipy: PyPI requires_dist of scipy@1.18.1: click<8.3.0; extra == "dev" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:mypy for tech:scipy: PyPI requires_dist of scipy@1.18.1: mypy==1.19.1; extra == "dev" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pycodestyle for tech:scipy: PyPI requires_dist of scipy@1.18.1: pycodestyle; extra == "dev" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:scipy: PyPI requires_dist of scipy@1.18.1: ruff>=0.12.0; extra == "dev" (source: https://pypi.org/pypi/scipy/json).'
    source_url: https://pypi.org/pypi/scipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Submodule APIs and solver defaults shift between majors; pin SciPy with NumPy and your Python version."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "scipy"
  install_command: "pip install scipy"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with NumPy; pin scipy+NumPy wheels for your platform"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# SciPy

## Overview
SciPy is the scientific-computing complement to NumPy: vetted implementations of optimisation, statistics distributions and tests, signal and image processing, sparse linear algebra, interpolation, and ODE integration. Python ML and simulation stacks rely on it under scikit-learn and for ad-hoc numeric services.

## When to use
- You need scipy.stats, optimisation, interpolation, sparse solvers, or signal processing on NumPy arrays.
- You are implementing classical-ML baselines, simulations, or numeric services in Python.

## When to avoid
- You need tabular wrangling (pandas) or estimator pipelines (scikit-learn) rather than numeric routines.
- You need GPU autograd or deep-learning training; use PyTorch or JAX.

## Installation and setup
Install SciPy with a compatible NumPy wheel:
```bash
pip install scipy
```

## Configuration and usage
Statistics and optimisation over NumPy arrays:
```python
import numpy as np
from scipy import stats
from scipy.optimize import minimize

x = np.asarray([2.1, 2.4, 1.9, 2.2, 2.0])
t, p = stats.ttest_1samp(x, popmean=2.0)
result = minimize(lambda v: float(np.sum((v - x) ** 2)), x0=np.array([2.0]))
print(f"t={t:.3f} p={p:.4f} optimum={result.x[0]:.3f}")
```

## Limitations and trade-offs
- CPU/Fortran kernels only; large GPU workloads belong in tensor frameworks.
- Submodule breadth (stats, signal, sparse) means version pinning per feature matters.

## Security and trust
- Install wheels only from PyPI in lockfiles; SciPy ships native compiled extensions.
- Guard solver inputs against degenerate shapes and overflow in untrusted data paths.

## Version notes
- Releases are versioned on GitHub/PyPI; pin SciPy jointly with NumPy for your Python version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The scipy/scipy repository is BSD-3-Clause licensed and | https://github.com/scipy/scipy | 2026-12-11 |
| `ev-002` | SciPy documentation | https://docs.scipy.org/doc/scipy/ | 2026-12-11 |

**Unknowns:** Submodule APIs and solver defaults shift between majors; pin SciPy with NumPy and your Python version. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
