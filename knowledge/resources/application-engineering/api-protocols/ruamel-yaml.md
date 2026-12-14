---
schema_version: "2.0.0"
id: "tech:ruamel-yaml"
record_revision: 2
kind: "library"
name: "ruamel.yaml"
aliases: []
summary: "ruamel.yaml is a YAML parser/emitter that supports roundtrip preservation of comments, seq/map flow style, and map key order."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "ruamel-yaml"}
links:
  official_site: "https://yaml.dev/doc/ruamel.yaml"
  documentation: null
  repository: https://sourceforge.net/p/ruamel-yaml/code/ci/default/tree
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
  note: "Listed on the PyPI registry at version 0.19.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.19.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-11-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: ruamel.yaml is a YAML parser/emitter that supports roundtrip preservation of comments, seq/map flow style, and map key order."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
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
  - {"id": "ev-001", "claim": "PyPI registry lists ruamel-yaml version 0.19.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/ruamel-yaml/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.19.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 192,654,712 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/ruamel-yaml", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms ruamel-yaml module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/ruamel-yaml/json","source_tier":"tier2_registry_advisory","version_scope":"0.19.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ruamel-yaml: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/ruamel-yaml/json).'
    source_url: https://pypi.org/pypi/ruamel-yaml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:ruamel-yaml: Official docs home: ''`ruamel.yaml` is a YAML 1.2 loader/dumper package for Python.'' [fetched via Context web-search highlights] (source: https://yaml.dev/doc/ruamel.yaml/).'
    source_url: https://yaml.dev/doc/ruamel.yaml/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "ruamel-yaml"
  install_command: "pip install ruamel-yaml"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Anthon van der Neut
  type: unknown
---

# ruamel.yaml

## Overview
ruamel.yaml is a YAML parser/emitter that supports roundtrip preservation of comments, seq/map flow style, and map key order.

## When to use
- You are working on a pypi project and need: ruamel.yaml is a YAML parser/emitter that supports roundtrip preservation of comments, seq/map flow style, and map key order.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install ruamel-yaml
```

## Configuration and usage
See the upstream documentation at https://yaml.dev/doc/ruamel.yaml; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.19.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists ruamel-yaml version 0.19.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/ruamel-yaml/json | 2026-12-12 |
| `ev-002` | Demand evidence: 192,654,712 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/ruamel-yaml | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
