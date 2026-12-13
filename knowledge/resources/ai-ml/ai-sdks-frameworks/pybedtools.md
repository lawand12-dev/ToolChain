---
schema_version: "2.0.0"
id: "tech:pybedtools"
record_revision: 2
kind: "library"
name: "pybedtools"
aliases: []
summary: "Wrapper around BEDTools for bioinformatics work."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pybedtools", github_repo: "daler/pybedtools"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/daler/pybedtools"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.12.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.12.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2011-09-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Wrapper around BEDTools for bioinformatics work."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pysam
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pybedtools version 0.12.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pybedtools/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.12.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 170,308 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org.", "source_url": "https://pypistats.org/packages/pybedtools", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pybedtools module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pybedtools/json","source_tier":"tier2_registry_advisory","version_scope":"0.12.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pybedtools: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/pybedtools/json).'
    source_url: https://pypi.org/pypi/pybedtools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:pybedtools: PyPI requires_dist of pybedtools@0.12.1: numpy (source: https://pypi.org/pypi/pybedtools/json).'
    source_url: https://pypi.org/pypi/pybedtools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pysam for tech:pybedtools: PyPI requires_dist of pybedtools@0.12.1: pysam (source: https://pypi.org/pypi/pybedtools/json).'
    source_url: https://pypi.org/pypi/pybedtools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:pybedtools: PyPI requires_dist of pybedtools@0.12.1: pandas (source: https://pypi.org/pypi/pybedtools/json).'
    source_url: https://pypi.org/pypi/pybedtools/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pybedtools"
  install_command: "pip install pybedtools"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ryan Dale
  type: unknown
---

# pybedtools

## Overview
Wrapper around BEDTools for bioinformatics work.

## When to use
- You are working on a pypi project and need: Wrapper around BEDTools for bioinformatics work.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pybedtools
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.12.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pybedtools version 0.12.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pybedtools/json | 2026-12-12 |
| `ev-002` | Demand evidence: 170,308 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/pybedtools | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
