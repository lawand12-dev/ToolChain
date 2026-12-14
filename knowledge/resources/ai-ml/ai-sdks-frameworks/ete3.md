---
schema_version: "2.0.0"
id: "tech:ete3"
record_revision: 2
kind: "library"
name: "ete3"
aliases: []
summary: "A Python Environment for (phylogenetic) Tree Exploration."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "ete3", github_repo: "etetoolkit/ete"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/etetoolkit/ete"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GNU General Public License (GPL)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GNU General Public License (GPL) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.3", lts: null, tracked_majors: [{major: "3", status: "current", released_at: "2017-11-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python Environment for (phylogenetic) Tree Exploration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept GNU General Public License (GPL) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: requires
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists ete3 version 3.1.3 under license GNU General Public License (GPL) (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/ete3/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 192,895 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org.", "source_url": "https://pypistats.org/packages/ete3", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms ete3 module formats sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ete3/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ete3: maintainer.name, maintainer.type (source: https://pypi.org/pypi/ete3/json).'
    source_url: https://pypi.org/pypi/ete3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:python for tech:ete3: Search-driven official ETE Toolkit 3.0 docs: ''ETE is a Python programming toolkit that assists in the automated manipulation, analysis and visualization of phylogenetic trees.'' Page is…'
    source_url: https://etetoolkit.org/docs/latest/index.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ete3"
  install_command: "pip install ete3"
  module_formats: ["sdist"]
maintainer:
  name: Jaime Huerta-Cepas
  type: unknown
---

# ete3

## Overview
A Python Environment for (phylogenetic) Tree Exploration.

## When to use
- You are working on a pypi project and need: A Python Environment for (phylogenetic) Tree Exploration.

## When to avoid
- Your license policy cannot accept GNU General Public License (GPL) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ete3
```

## Configuration and usage
See the upstream documentation at http://etetoolkit.org/docs/latest/tutorial/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ete3 version 3.1.3 under license GNU General Public License (GPL) (accessed 2026-12-12). | pypi.org/pypi/ete3/json | 2026-12-12 |
| `ev-002` | Demand evidence: 192,895 PyPI downloads last month (pypistats.org); no dedicated bioinformatics page returned by combined Context search; demand via pypistats.org. | pypistats.org/packages/ete3 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
