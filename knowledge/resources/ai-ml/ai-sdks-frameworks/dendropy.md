---
schema_version: "2.0.0"
id: "tech:dendropy"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists DendroPy version 5.1.3 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/DendroPy/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.1.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 155,446 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org.", "source_url": "https://pypistats.org/packages/dendropy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms DendroPy module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/DendroPy/json","source_tier":"tier2_registry_advisory","version_scope":"5.1.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:dendropy: maintainer.name, maintainer.type (source: https://pypi.org/pypi/DendroPy/json).'
    source_url: https://pypi.org/pypi/DendroPy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:dendropy: links.documentation (source: https://github.com/jeetsukumaran/DendroPy).'
    source_url: https://github.com/jeetsukumaran/DendroPy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:setuptools for tech:dendropy: PyPI requires_dist of DendroPy@5.1.3: setuptools (source: https://pypi.org/pypi/DendroPy/json).'
    source_url: https://pypi.org/pypi/DendroPy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/DendroPy/json). pypi releases: major 3 last published 2015-06-04; major 5 first published 2024-05-22; zero publishes since'
    source_url: https://pypi.org/pypi/DendroPy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
