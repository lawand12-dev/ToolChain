---
schema_version: "2.0.0"
id: "tech:octave"
record_revision: 2
kind: "language"
name: "Octave"
aliases: []
summary: "High-level numerical computing language compatible with many MATLAB scripts, providing matrices, plotting, and GNU/Linux-to-Windows scientific computation."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "gpl", "cross-platform", "runtime"]
maintainer: {name: "GNU Octave project", type: "community", url: "https://octave.org/"}
links:
  official_site: "https://octave.org/"
  documentation: "https://docs.octave.org/"
  repository: "https://github.com/gnu-octave/octave"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GPL-3.0-or-later", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GNU Octave is free software under GPL-3.0-or-later.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Octave"]
software_status:
  state: "active"
  replaced_by: null
  note: "Octave is largely compatible with MATLAB syntax for numerical scripts, matrices, and plotting, and runs a GUI or console interpreter."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You need MATLAB-style numerical computing, matrix algebra, and plots without a commercial licence, or to run existing .m scripts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You depend on MATLAB-specific toolboxes, Simulink, or vendor support; MATLAB itself fits better for those workflows."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Free MATLAB-compatible numerics versus incomplete toolbox/Simulink parity and slower performance on some large workloads."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:julia", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Julia is a modern high-performance alternative for numerical computing where MATLAB compatibility is not required.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python with NumPy/SciPy is a common alternative when you also need general-purpose application code.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:matlab"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Octave implements MATLAB-compatible syntax for numerical scripts without a commercial licence, trading off toolbox and Simulink parity."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Octave scripts execute local code with your privileges, including system() calls; only run .m files from trusted sources."}
evidence:
  - {id: "ev-001", claim: "The GNU Octave copyright page states Octave is free software under the GNU General Public License version 3 or later.", source_url: "https://octave.org/copyright/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The GNU Octave site describes a mathematics-oriented syntax with built-in 2D/3D plotting, largely compatible with many MATLAB scripts.", source_url: "https://octave.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Octave download page offers GNU Octave releases and packaged versions for GNU/Linux and other platforms.", source_url: "https://octave.org/download", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "The exact latest stable Octave minor was not recorded; check octave.org before pinning a release."
spec:
  paradigms: ["imperative", "array-oriented", "procedural"]
  typing_discipline: "dynamic"
  memory_model: "Matrix/array values with copy-on-write semantics"
  execution_modes: ["interpreted"]
  standard_body: null
  package_ecosystems: ["Octave Forge"]
  interop_targets: ["MEX-compatible C/C++ extensions", "gnuplot plotting backend"]
  edition_or_spec: null
---

# Octave

## Overview
High-level numerical computing language compatible with many MATLAB scripts, providing matrices, plotting, and GNU/Linux-to-Windows scientific computation. Octave is largely compatible with MATLAB syntax for numerical scripts, matrices, and plotting, and runs a GUI or console interpreter.

## When to use
- You need MATLAB-style numerical computing, matrix algebra, and plots without a commercial licence, or to run existing .m scripts.

## When to avoid
- You depend on MATLAB-specific toolboxes, Simulink, or vendor support; MATLAB itself fits better for those workflows.

## Installation and setup
Install GNU Octave and verify the interpreter:
```bash
sudo apt install -y octave
octave --version
```

## Configuration and usage
Compute eigenvalues and plot a sine wave:
```octave
A = [2 1; 1 2];
eig(A)
x = linspace(0, 2*pi, 100);
plot(x, sin(x)); xlabel('x'); ylabel('sin(x)');
```

## Limitations and trade-offs
- Not every MATLAB toolbox function or classdef feature is implemented; check Octave Forge coverage for your functions.
- Performance can lag MATLAB/Julia on large dense linear algebra and JIT-heavy loops; benchmark your workload.
- Free MATLAB-compatible numerics versus incomplete toolbox/Simulink parity and slower performance on some large workloads.

## Security and trust
- Octave scripts execute local code with your privileges, including system() calls; only run .m files from trusted sources.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Octave releases track 9.x/10.x-style minor lines; syntax follows MATLAB conventions, so check version-specific function changes.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GNU Octave copyright page states Octave is free software under the GNU General Public License version 3 or later. | octave.org/copyright | 2026-12-11 |
| `ev-002` | The GNU Octave site describes a mathematics-oriented syntax with built-in 2D/3D plotting, largely compatible with many MATLAB scripts. | octave.org | 2026-12-11 |

**Unknowns:** The exact latest stable Octave minor was not recorded; check octave.org before pinning a release.
