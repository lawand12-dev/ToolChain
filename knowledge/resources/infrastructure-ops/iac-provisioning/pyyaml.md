---
schema_version: "2.0.0"
id: "tech:pyyaml"
record_revision: 3
kind: "library"
name: "PyYAML"
aliases: []
summary: "YAML 1.1 parser and emitter for Python configuration and data files."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: [open-source]
external_ids: {pypi_package: "pyyaml", github_repo: "yaml/pyyaml"}
links:
  official_site: "https://pyyaml.org/wiki/PyYAMLDocumentation"
  documentation: "https://github.com/yaml/pyyaml/blob/HEAD/README.md"
  repository: "https://github.com/yaml/pyyaml"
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
  note: "Listed on the PyPI registry at version 6.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.4","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2011-07-01"},{"major":"5","status":"unknown","released_at":"2019-03-13"},{"major":"6","status":"current","released_at":"2021-10-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: YAML 1.1 parser and emitter for Python configuration and data files."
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
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:ruamel-yaml"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PyYAML is a YAML parser and emitter for Python, while ruamel.yaml preserves YAML round-trip formatting in Python."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:setuptools"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PyYAML's pyproject.toml build system requires setuptools to build the package."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official yaml/pyyaml LICENSE file is the license text for PyYAML (MIT).", source_url: "https://github.com/yaml/pyyaml/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official yaml/pyyaml release 6.0.4 confirms version 6.0.4 of PyYAML.", source_url: "https://github.com/yaml/pyyaml/releases/tag/6.0.4", source_tier: "tier1_official_primary", version_scope: "6.0.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD is the package manifest for PyYAML in the yaml/pyyaml repository.", source_url: "https://github.com/yaml/pyyaml/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official yaml/pyyaml release 6.0.4 is part of the published release history for PyYAML."
    source_url: "https://github.com/yaml/pyyaml/releases/tag/6.0.4"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.4"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README at HEAD presents PyYAML as a full-featured YAML processing framework for Python."
    source_url: "https://github.com/yaml/pyyaml/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD describes PyYAML as a full-featured YAML processing framework for Python."
    source_url: "https://github.com/yaml/pyyaml/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyyaml"
  install_command: "pip install pyyaml"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kirill Simonov
  type: unknown
---

# PyYAML

## Overview
YAML 1.1 parser and emitter for Python configuration and data files.

## When to use
- You are working on a pypi project and need: YAML 1.1 parser and emitter for Python configuration and data files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyyaml
```

## Configuration and usage
See the upstream documentation at https://pyyaml.org/wiki/PyYAMLDocumentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyyaml version 6.0.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pyyaml/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~1.30B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
