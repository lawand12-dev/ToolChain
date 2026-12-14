---
schema_version: "2.0.0"
id: "tech:pydeseq2"
record_revision: 2
kind: "library"
name: "pydeseq2"
aliases: []
summary: PyDESeq2 is a Python implementation of the DESeq2 method for differential expression analysis with bulk RNA-seq data, originally written in R, working on AnnData objects.
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "pydeseq2", github_repo: "scverse/PyDESeq2"}
links:
  official_site: "https://pydeseq2.readthedocs.io/"
  documentation: https://pydeseq2.readthedocs.io/en/stable/
  repository: "https://github.com/scverse/PyDESeq2"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.7.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-12-21"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A python implementation of DESeq2."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anndata
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pydeseq2 version 0.7.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/pydeseq2/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 761,439 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org.", "source_url": "https://pypistats.org/packages/pydeseq2", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/scverse/PyDESeq2/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/scverse/PyDESeq2", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms pydeseq2 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pydeseq2/json","source_tier":"tier2_registry_advisory","version_scope":"0.7.0","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pydeseq2: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pydeseq2/json).'
    source_url: https://pypi.org/pypi/pydeseq2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:pydeseq2: links.documentation (source: https://github.com/scverse/PyDESeq2).'
    source_url: https://github.com/scverse/PyDESeq2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:anndata for tech:pydeseq2: PyPI requires_dist of pydeseq2@0.7.0: anndata>=0.11 (source: https://pypi.org/pypi/pydeseq2/json).'
    source_url: https://pypi.org/pypi/pydeseq2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:matplotlib for tech:pydeseq2: PyPI requires_dist of pydeseq2@0.7.0: matplotlib>=3.10 (source: https://pypi.org/pypi/pydeseq2/json).'
    source_url: https://pypi.org/pypi/pydeseq2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:pydeseq2: PyPI requires_dist of pydeseq2@0.7.0: numpy>=2.2 (source: https://pypi.org/pypi/pydeseq2/json).'
    source_url: https://pypi.org/pypi/pydeseq2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:pydeseq2: PyPI requires_dist of pydeseq2@0.7.0: pandas>=2.3 (source: https://pypi.org/pypi/pydeseq2/json).'
    source_url: https://pypi.org/pypi/pydeseq2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:pydeseq2: PyPI requires_dist of pydeseq2@0.7.0: scikit-learn>=1.6 (source: https://pypi.org/pypi/pydeseq2/json).'
    source_url: https://pypi.org/pypi/pydeseq2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:pydeseq2: PyPI requires_dist of pydeseq2@0.7.0: scipy>=1.15 (source: https://pypi.org/pypi/pydeseq2/json).'
    source_url: https://pypi.org/pypi/pydeseq2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pydeseq2.readthedocs.io/). Official docs: ''PyDESeq2 is a Python implementation of the DESeq2 method for differential expression analysis with bulk RNA-seq data, originally written…'
    source_url: https://pydeseq2.readthedocs.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "pydeseq2"
  install_command: "pip install pydeseq2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Boris Muzellec, Maria Telenczuk, Vincent Cabelli, Mathieu Andreux, Lukas Heumos
  type: unknown
---

# pydeseq2

## Overview
A python implementation of DESeq2.

## When to use
- You are working on a pypi project and need: A python implementation of DESeq2.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install pydeseq2
```

## Configuration and usage
See the upstream documentation at https://pydeseq2.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pydeseq2 version 0.7.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/pydeseq2/json | 2026-12-12 |
| `ev-002` | Demand evidence: 761,439 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/pydeseq2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
