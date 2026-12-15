---
schema_version: "2.0.0"
id: "tech:ruamel-yaml"
record_revision: 3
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
  documentation: "https://yaml.dev/doc/ruamel.yaml/overview/"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:yaml"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ruamel.yaml loads and dumps YAML 1.2 data for Python while the JavaScript yaml parser stringifies YAML in JavaScript; both process YAML documents in their runtimes."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pyyaml"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ruamel.yaml preserves comments, key order and flow style when loading and dumping YAML in Python while PyYAML is a standard YAML parser and emitter for Python."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ruamel.yaml documentation home page links the MIT license (opensource.org/licenses/MIT) for ruamel.yaml.", source_url: "https://yaml.dev/doc/ruamel.yaml/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ruamel.yaml documentation home describes ruamel.yaml as a YAML 1.2 loader/dumper package for Python.", source_url: "https://yaml.dev/doc/ruamel.yaml/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official ruamel.yaml installation documentation describes installing the ruamel.yaml package for Python.", source_url: "https://yaml.dev/doc/ruamel.yaml/install/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ruamel.yaml overview documentation describes the ruamel.yaml round-trip YAML package for Python."
    source_url: "https://yaml.dev/doc/ruamel.yaml/overview/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ruamel.yaml documentation home states ruamel.yaml is a YAML 1.2 loader/dumper package for Python."
    source_url: "https://yaml.dev/doc/ruamel.yaml/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official PyYAML GitHub repository describes PyYAML as a YAML parser and emitter for Python."
    source_url: "https://github.com/yaml/pyyaml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
