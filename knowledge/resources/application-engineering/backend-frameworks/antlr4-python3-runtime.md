---
schema_version: "2.0.0"
id: "tech:antlr4-python3-runtime"
record_revision: 2
kind: "library"
name: "antlr4-python3-runtime"
aliases: []
summary: antlr4-python3-runtime is the ANTLR 4.13.2 runtime for Python 3, published on PyPI under the BSD license with antlr.org as its homepage.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "antlr4-python3-runtime"}
links:
  official_site: null
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: BSD
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-licensed ANTLR 4 runtime; the Python3 runtime ships under the same BSD terms as the antlr/antlr4 project."
  status: unknown
  evidence_ids: ["ev-006"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: BSD license terms in antlr/antlr4 LICENSE.txt cover redistribution and use free of charge.
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.13.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.13.2", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2014-06-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: ANTLR 4.13.2 runtime for Python 3."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists antlr4-python3-runtime version 4.13.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/antlr4-python3-runtime/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.13.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 71,019,119 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/antlr4-python3-runtime", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/antlr4-python3-runtime/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms antlr4-python3-runtime module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/antlr4-python3-runtime/json","source_tier":"tier2_registry_advisory","version_scope":"4.13.2","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:antlr4-python3-runtime: maintainer.name, maintainer.type (source: https://pypi.org/pypi/antlr4-python3-runtime/json).'
    source_url: https://pypi.org/pypi/antlr4-python3-runtime/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/antlr/antlr4). The antlr/antlr4 README carries a BSD license badge linking LICENSE.txt, whose text permits redistribution and use in source…'
    source_url: https://github.com/antlr/antlr4
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:antlr4-python3-runtime: PyPI heading ''[antlr4-python3-runtime 4.13.2]'' + ''ANTLR 4.13.2 runtime for Python 3'' (source: https://pypi.org/project/antlr4-python3-runtime/).'
    source_url: https://pypi.org/project/antlr4-python3-runtime/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pypi.org/project/antlr4-python3-runtime/). Registry channel=registry (PyPI package page for antlr4-python3-runtime; spec.package_name matches): ''ANTLR 4.13.2 runtime for Python 3'';…'
    source_url: https://pypi.org/project/antlr4-python3-runtime/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "antlr4-python3-runtime"
  install_command: "pip install antlr4-python3-runtime"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Terence Parr, Sam Harwell
  type: unknown
---

# antlr4-python3-runtime

## Overview
ANTLR 4.13.2 runtime for Python 3.

## When to use
- You are working on a pypi project and need: ANTLR 4.13.2 runtime for Python 3.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install antlr4-python3-runtime
```

## Configuration and usage
See the upstream documentation at http://www.antlr.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.13.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists antlr4-python3-runtime version 4.13.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/antlr4-python3-runtime/json | 2026-12-12 |
| `ev-002` | Demand evidence: 71,019,119 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/antlr4-python3-runtime | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
