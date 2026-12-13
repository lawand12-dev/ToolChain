---
schema_version: "2.0.0"
id: "tech:fastjsonschema"
record_revision: 2
kind: "library"
name: "fastjsonschema"
aliases: []
summary: "Fastest Python implementation of JSON schema."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "fastjsonschema", github_repo: "horejsek/python-fastjsonschema"}
links:
  official_site: null
  documentation: https://horejsek.github.io/python-fastjsonschema/
  repository: "https://github.com/horejsek/python-fastjsonschema"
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
  note: "Listed on the PyPI registry at version 2.22.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.22.3", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2016-10-05"}, {major: "2", status: "current", released_at: "2018-09-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fastest Python implementation of JSON schema."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists fastjsonschema version 2.22.3 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/fastjsonschema/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.22.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 131,660,700 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/fastjsonschema", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms fastjsonschema module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fastjsonschema/json","source_tier":"tier2_registry_advisory","version_scope":"2.22.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fastjsonschema: maintainer.name, maintainer.type (source: https://pypi.org/pypi/fastjsonschema/json).'
    source_url: https://pypi.org/pypi/fastjsonschema/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:fastjsonschema: links.documentation (source: https://github.com/horejsek/python-fastjsonschema).'
    source_url: https://github.com/horejsek/python-fastjsonschema
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:fastjsonschema: PyPI requires_dist of fastjsonschema@2.22.3: colorama; extra == "devel" (source: https://pypi.org/pypi/fastjsonschema/json).'
    source_url: https://pypi.org/pypi/fastjsonschema/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:fastjsonschema: PyPI requires_dist of fastjsonschema@2.22.3: jsonschema; extra == "devel" (source: https://pypi.org/pypi/fastjsonschema/json).'
    source_url: https://pypi.org/pypi/fastjsonschema/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:fastjsonschema: PyPI requires_dist of fastjsonschema@2.22.3: pytest; extra == "devel" (source: https://pypi.org/pypi/fastjsonschema/json).'
    source_url: https://pypi.org/pypi/fastjsonschema/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "fastjsonschema"
  install_command: "pip install fastjsonschema"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Michal Horejsek
  type: unknown
---

# fastjsonschema

## Overview
Fastest Python implementation of JSON schema.

## When to use
- You are working on a pypi project and need: Fastest Python implementation of JSON schema.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install fastjsonschema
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
- Latest stable recorded at creation: 2.22.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fastjsonschema version 2.22.3 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/fastjsonschema/json | 2026-12-12 |
| `ev-002` | Demand evidence: 131,660,700 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/fastjsonschema | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
