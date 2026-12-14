---
schema_version: "2.0.0"
id: "tech:ta"
record_revision: 2
kind: "library"
name: "ta"
aliases: []
summary: ta is a Technical Analysis library in Python for feature engineering from financial time series datasets (Open, Close, High, Low, Volume), built on Pandas and NumPy.
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "ta", github_repo: "bukosabino/ta"}
links:
  official_site: null
  documentation: https://technical-analysis-library-in-python.readthedocs.io/en/latest/
  repository: "https://github.com/bukosabino/ta"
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
  note: "Listed on the PyPI registry at version 0.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.11.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-04-06"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Technical Analysis Library in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pandas
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists ta version 0.11.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/ta/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.11.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 915,161 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com).", "source_url": "https://pypistats.org/packages/ta", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms ta module formats sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ta/json","source_tier":"tier2_registry_advisory","version_scope":"0.11.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ta: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/ta/json).'
    source_url: https://pypi.org/pypi/ta/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ta: links.documentation (source: https://github.com/bukosabino/ta).'
    source_url: https://github.com/bukosabino/ta
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:pandas for tech:ta: README states the library "is built on Pandas and Numpy". (source: https://raw.githubusercontent.com/bukosabino/ta/master/README.md).'
    source_url: https://raw.githubusercontent.com/bukosabino/ta/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:numpy for tech:ta: README states the library "is built on Pandas and Numpy". (source: https://raw.githubusercontent.com/bukosabino/ta/master/README.md).'
    source_url: https://raw.githubusercontent.com/bukosabino/ta/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/bukosabino/ta). README: ''It is a Technical Analysis library useful to do feature engineering from financial time series datasets (Open, Close, High, Low, Volume). It is…'
    source_url: https://github.com/bukosabino/ta
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ta"
  install_command: "pip install ta"
  module_formats: ["sdist"]
maintainer:
  name: Dario Lopez Padial (Bukosabino)
  type: unknown
---

# ta

## Overview
Technical Analysis Library in Python.

## When to use
- You are working on a pypi project and need: Technical Analysis Library in Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ta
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
- Latest stable recorded at creation: 0.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ta version 0.11.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/ta/json | 2026-12-12 |
| `ev-002` | Demand evidence: 915,161 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/ta | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
