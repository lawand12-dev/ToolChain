---
schema_version: "2.0.0"
id: "tech:fortran"
record_revision: 1
kind: "language"
name: Fortran
aliases: []
summary: Standardised language for numerical and high-performance scientific computing, maintained through ISO standards and optimising compilers.
primary_category: "foundations"
subcategory: "languages"
tags: [systems-programming, performance, cross-platform]
maintainer: {name: Fortran Standards Community, type: unknown, url: 'https://fortran-lang.org'}
links:
  official_site: https://fortran-lang.org
  documentation: https://gcc.gnu.org/onlinedocs/gfortran/
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: null, status: unknown, evidence_ids: [ev-001]}
pricing: {"model":"open_source_free","summary":"Fortran via its open-source compiler/tooling ecosystem per fortran-lang.org; proprietary compilers and the ISO standard are separate.","status":"unknown","evidence_ids":["ev-001","ev-004"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Open-source compilers and projects (gfortran ecosystem, stdlib, fpm) described on the official language site."}]}
platforms: [linux, macos, windows, cross-platform]
languages: [Fortran]
software_status:
  state: "active"
  replaced_by: null
  note: ISO-standardised; modern Fortran (2003+) adds OOP, coarrays, and C interoperability.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: date_based, latest_stable: "2023", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: You run numerical kernels, weather/climate or engineering codes, and legacy HPC workloads needing fast loops.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You build general applications or web services; mainstream languages offer richer ecosystems there.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Proven numerical performance and huge legacy codebases versus verbosity and a shrinking specialist pool.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:c', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: 'C and Fortran both serve systems/HPC work; Fortran favours array numerics, C general systems code.', status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:cmake', relation: works_with, source_version_range: null, target_version_range: null, conditions: CMake projects commonly enable the Fortran language for mixed C/Fortran scientific codes., status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: Fortran binaries run natively; audit array bounds and legacy COMMON-block code for memory errors.}
evidence:
  - {id: ev-001, claim: 'The gfortran manual describes GNU Fortran as a compiler implementing standard Fortran, distributed under GCC licence terms including the runtime library exception.', source_url: 'https://gcc.gnu.org/onlinedocs/gfortran/', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Fortran-lang documentation describes Fortran as a compiled, array-oriented language standardised by ISO for scientific and numerical computing.', source_url: 'https://fortran-lang.org/documentation/', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id": "ev-003", "claim": "Latest stable version 2023 confirmed via Official fortran-lang.org homepage: 'The latest revision of the language is Fortran 2023' (confirmed via Context scrape highlights). (accessed 2026-12-12).", "source_url": "https://fortran-lang.org/", "source_tier": "tier1_official_primary", "version_scope": "2023", "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://fortran-lang.org). fortran-lang.org states there are over a dozen open source and proprietary Fortran compilers and links the Fortran 2023 Interpretati…","source_url":"https://fortran-lang.org","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - 'No single SPDX identifier was recorded: gfortran is GPLv3-or-later with the GCC Runtime Library Exception, while other Fortran compilers are commercial.'
  - Adoption of the newest Fortran standard revision across vendor compilers was not recorded.
spec:
  paradigms: [imperative, procedural, array-oriented]
  typing_discipline: static, strong
  memory_model: Stack/heap allocation with automatic arrays; no garbage collection
  execution_modes: [ahead_of_time_native]
  standard_body: ISO/IEC JTC1 SC22 WG5
  package_ecosystems: [fpm (Fortran Package Manager)]
  interop_targets: [C (ISO_C_BINDING), MPI libraries]
  edition_or_spec: Fortran 2018 (ISO/IEC 1539-1)
---

# Fortran

## Overview
Fortran is the standardised language of scientific computing: array operations, do-concurrent loops, and whole-array vectorisation make numerical kernels fast by construction. Modern standards (2003 onward) added object orientation, coarrays for parallelism, and C interoperability via ISO_C_BINDING. Vast weather, CFD, and engineering codes still run on it.

## When to use
- You run numerical kernels, weather/climate or engineering codes, and legacy HPC workloads needing fast loops.
- Numerical kernels, legacy HPC/climate/engineering codes, and libraries bound to C via ISO_C_BINDING.

## When to avoid
- You build general applications or web services; mainstream languages offer richer ecosystems there.
- New general-purpose, web, or UI applications where richer mainstream ecosystems win.

## Installation and setup
Install gfortran from your distribution:
```bash
sudo apt install -y gfortran
gfortran --version
```

## Configuration and usage
A free-form Fortran hello-world:
```fortran
program hello
  implicit none
  print *, "Hello from Fortran"
end program hello
```

## Limitations and trade-offs
- Fixed-form legacy code and vendor extensions complicate maintenance of old codebases.
- Smaller hiring pool and library ecosystem than C++/Python for new projects.
- Proven numerical performance and huge legacy codebases versus verbosity and a shrinking specialist pool.

## Security and trust
- FortranMath bounds checking is compiler-flag dependent; enable `-fcheck=all` in debug builds.
- Audit legacy unchecked array indexing when porting old codes.

## Version notes
- Standards land by year (2018 current widely-supported baseline); compiler adoption lags.
- Set `-std=legacy` vs `-std=f2018` deliberately per codebase.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The gfortran manual describes GNU Fortran as a compiler implementing standard Fortran, distributed under GCC licence terms including the runtime library exception. | gcc.gnu.org/onlinedocs/gfortran/ | 2026-12-11 |
| `ev-002` | Fortran-lang documentation describes Fortran as a compiled, array-oriented language standardised by ISO for scientific and numerical computing. | fortran-lang.org/documentation/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: gfortran is GPLv3-or-later with the GCC Runtime Library Exception, while other Fortran compilers are commercial. Adoption of the newest Fortran standard revision across vendor compilers was not recorded.
