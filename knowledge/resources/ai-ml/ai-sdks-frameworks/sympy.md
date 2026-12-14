---
schema_version: "2.0.0"
id: "tech:sympy"
record_revision: 2
kind: "library"
name: "sympy"
aliases: []
summary: "Computer algebra system (CAS) in Python."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "sympy", github_repo: "sympy/sympy"}
links:
  official_site: "https://sympy.org"
  documentation: null
  repository: "https://github.com/sympy/sympy"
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
  note: "Listed on the PyPI registry at version 1.14.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.14.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2008-04-26"}, {major: "1", status: "current", released_at: "2016-03-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Computer algebra system (CAS) in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists sympy version 1.14.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/sympy/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.14.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 184,788,595 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/sympy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms sympy module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/sympy/json","source_tier":"tier2_registry_advisory","version_scope":"1.14.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sympy: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/sympy/json).'
    source_url: https://pypi.org/pypi/sympy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:sympy: README citation abstract: ''SymPy is an open-source computer algebra system written in pure Python.'' (source: https://raw.githubusercontent.com/sympy/sympy/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/sympy/sympy/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sympy"
  install_command: "pip install sympy"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: SymPy development team
  type: unknown
---

# sympy

## Overview
Computer algebra system (CAS) in Python.

## When to use
- You are working on a pypi project and need: Computer algebra system (CAS) in Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sympy
```

## Configuration and usage
See the upstream documentation at https://sympy.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.14.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sympy version 1.14.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/sympy/json | 2026-12-12 |
| `ev-002` | Demand evidence: 184,788,595 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/sympy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
