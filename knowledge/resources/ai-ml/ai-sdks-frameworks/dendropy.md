---
schema_version: "2.0.0"
id: "tech:dendropy"
record_revision: 3
kind: "library"
name: "DendroPy"
aliases: []
summary: "A Python library for phylogenetics and phylogenetic computing: reading, writing, simulation, processing and manipulation of phylogenetic trees (phylogenies) and characters."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "DendroPy", github_repo: "jeetsukumaran/DendroPy"}
links:
  official_site: "https://jeetsukumaran.github.io/DendroPy/"
  documentation: https://pypi.org/project/DendroPy/.
  repository: "https://github.com/jeetsukumaran/DendroPy"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.1.3","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2010-10-02"},{"major":"4","status":"unknown","released_at":"2015-06-04"},{"major":"5","status":"current","released_at":"2024-05-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python library for phylogenetics and phylogenetic computing: reading, writing, simulation, processing and manipulation of phylogenetic trees (phylogenies) and characters."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:setuptools
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "DendroPy is a Python library for phylogenetic computing with tree manipulation."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:ete3"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "DendroPy and ETE3 are both Python libraries for working with phylogenetic trees, with DendroPy also covering simulation and manipulation of phylogenetic data."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jeetsukumaran/DendroPy LICENSE.rst file states the BSD 3-Clause license terms for DendroPy.", source_url: "https://raw.githubusercontent.com/jeetsukumaran/DendroPy/HEAD/LICENSE.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jeetsukumaran/DendroPy README presents the DendroPy project.", source_url: "https://raw.githubusercontent.com/jeetsukumaran/DendroPy/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jeetsukumaran/DendroPy release v5.1.3 confirms DendroPy version 5.1.3.", source_url: "https://github.com/jeetsukumaran/DendroPy/releases/tag/v5.1.3", source_tier: "tier1_official_primary", version_scope: "5.1.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jeetsukumaran/DendroPy repository contains the DendroPy source code and project files."
    source_url: "https://github.com/jeetsukumaran/DendroPy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jeetsukumaran/DendroPy repository presents the DendroPy project and its source code."
    source_url: "https://github.com/jeetsukumaran/DendroPy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jeetsukumaran/DendroPy setup.py imports setuptools to build the DendroPy package."
    source_url: "https://raw.githubusercontent.com/jeetsukumaran/DendroPy/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jeetsukumaran/DendroPy releases page lists versioned releases of DendroPy."
    source_url: "https://github.com/jeetsukumaran/DendroPy/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python/cpython repository presents Python."
    source_url: "https://github.com/python/cpython"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official etetoolkit/ete repository presents ete3."
    source_url: "https://github.com/etetoolkit/ete"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "DendroPy"
  install_command: "pip install DendroPy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jeet Sukumaran, Mark T. Holder, and Matthew Andres Moreno
  type: unknown
---

# DendroPy

## Overview
A Python library for phylogenetics and phylogenetic computing: reading, writing, simulation, processing and manipulation of phylogenetic trees (phylogenies) and characters.

## When to use
- You are working on a pypi project and need: A Python library for phylogenetics and phylogenetic computing: reading, writing, simulation, processing and manipulation of phylogenetic trees (phylogenies) and characters.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install DendroPy
```

## Configuration and usage
See the upstream documentation at https://jeetsukumaran.github.io/DendroPy/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists DendroPy version 5.1.3 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/DendroPy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 155,446 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/dendropy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
