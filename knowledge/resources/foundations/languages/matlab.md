---
schema_version: "2.0.0"
id: "tech:matlab"
record_revision: 2
kind: "language"
name: "MATLAB"
aliases: []
summary: "Proprietary technical computing language and environment for numerical modelling, simulation, and visualization used in engineering and scientific research."
primary_category: "foundations"
subcategory: "languages"
tags: ["runtime", "cross-platform"]
maintainer: {name: "MathWorks", type: "company", url: "https://www.mathworks.com/"}
links:
  official_site: "https://www.mathworks.com/products/matlab.html"
  documentation: "https://www.mathworks.com/help/matlab/"
  repository: null
  changelog: null
  pricing: "https://www.mathworks.com/pricing-licensing.html"
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "paid", summary: "Proprietary MathWorks licence; seat and term pricing varies by use and was not recorded beyond the official pricing page.", status: "unknown", evidence_ids: ["ev-001"], "tiers": [{name: "Standard", price_usd_month: null, summary: "For use at a commercial, government, or other organization; annual or perpetual license options."}, {name: "Startups", price_usd_month: null, summary: "For use at approved early-stage companies; includes MATLAB, Simulink, and 90+ add-on products. Annual license option."}, {name: "Academic", price_usd_month: null, summary: "For teaching and academic research at a degree-granting institute; annual license option."}, {name: "Student", price_usd_month: null, summary: "For use in conjunction with courses at a degree-granting institution; annual license option."}, {name: "Home", price_usd_month: null, summary: "For personal use only; annual or perpetual license options."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["MATLAB"]
software_status:
  state: "active"
  replaced_by: null
  note: "MATLAB combines an array-based language with toolboxes, Simulink modelling, and vendor support under commercial licences."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You do engineering numerical modelling, signal/image processing, or Simulink system simulation where MathWorks toolboxes are the standard."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need an open-source, freely redistributable runtime, or MATLAB toolboxes you depend on are unavailable; Octave or Python fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep toolbox/Simulink ecosystem and vendor support versus proprietary per-seat licensing and runtime lock-in."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:julia", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Julia is an open alternative for numerical computing when MATLAB toolbox lock-in is acceptable to leave.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python with NumPy/SciPy is the common open-ecosystem alternative for numerical work.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:octave", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GNU Octave is a free, mostly MATLAB-compatible alternative for numerical computing without MathWorks toolbox licensing.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "MATLAB executes local code and MEX binaries with user privileges; obtain licences and add-ons only from MathWorks or approved resellers."}
evidence:
  - {id: "ev-001", claim: "MathWorks pricing and licensing pages describe MATLAB under commercial licence options (for example 12-month term licences) rather than an SPDX licence.", source_url: "https://www.mathworks.com/pricing-licensing.html", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "MathWorks documentation describes MATLAB as a technical computing language for numerical modelling, simulation, and visualization.", source_url: "https://www.mathworks.com/help/matlab/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: MATLAB is not free; personal, commercial and academic licences are sold via MathWorks pricing/quote process, per official MATLAB FAQ. (accessed 2026-12-12).", "source_url": "https://www.mathworks.com/products/matlab.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "The official MathWorks pricing and licensing page describes commercial MATLAB licence options rather than an open-source licence."
    source_url: "https://www.mathworks.com/pricing-licensing.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: MATLAB is proprietary MathWorks software, and exact licence terms/prices by seat type were not recorded."
  - "The exact latest MATLAB release (R20xx) and toolbox set you need were not recorded; check MathWorks before pinning."
spec:
  paradigms: ["imperative", "array-oriented"]
  typing_discipline: "dynamic"
  memory_model: "Matrix/array values with copy-on-write value semantics"
  execution_modes: ["interpreted", "compiled"]
  standard_body: null
  package_ecosystems: ["MathWorks add-ons and toolboxes"]
  interop_targets: ["C/C++ MEX files", "Python via MATLAB Engine API"]
  edition_or_spec: null
---

# MATLAB

## Overview
Proprietary technical computing language and environment for numerical modelling, simulation, and visualization used in engineering and scientific research. MATLAB combines an array-based language with toolboxes, Simulink modelling, and vendor support under commercial licences.

## When to use
- You do engineering numerical modelling, signal/image processing, or Simulink system simulation where MathWorks toolboxes are the standard.

## When to avoid
- You need an open-source, freely redistributable runtime, or MATLAB toolboxes you depend on are unavailable; Octave or Python fit better there.

## Installation and setup
Install MATLAB from your MathWorks account installer (licence required), then verify in a terminal:
```bash
matlab -batch "disp(version)"
```

## Configuration and usage
Solve a small linear system and summarise a vector:
```matlab
A = [2 1; 1 3];
b = [5; 10];
x = A \ b
fprintf('mean=%f\n', mean([1 2 3 4]));
```

## Limitations and trade-offs
- Licence and toolbox costs gate reproducibility: collaborator access and CI runners need seats.
- M-files and Simulink models do not run unmodified in Octave when proprietary toolboxes/classes are used.
- Deep toolbox/Simulink ecosystem and vendor support versus proprietary per-seat licensing and runtime lock-in.

## Security and trust
- MATLAB executes local code and MEX binaries with user privileges; obtain licences and add-ons only from MathWorks or approved resellers.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- MATLAB ships twice-yearly R20xx releases; pin release plus toolboxes, since function behaviour changes between releases.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MathWorks pricing and licensing pages describe MATLAB under commercial licence options (for example 12-month term licences) rather than an SPDX licence. | www.mathworks.com/pricing-licensing.html | 2026-12-11 |
| `ev-002` | MathWorks documentation describes MATLAB as a technical computing language for numerical modelling, simulation, and visualization. | www.mathworks.com/help/matlab | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: MATLAB is proprietary MathWorks software, and exact licence terms/prices by seat type were not recorded. The exact latest MATLAB release (R20xx) and toolbox set you need were not recorded; check MathWorks before pinning.
