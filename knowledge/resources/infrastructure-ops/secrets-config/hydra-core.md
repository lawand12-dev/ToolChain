---
schema_version: "2.0.0"
id: "tech:hydra-core"
record_revision: 2
kind: "framework"
name: "hydra-core"
aliases: []
summary: "A framework for elegantly configuring complex applications."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["open-source"]
external_ids: {pypi_package: "hydra-core", github_repo: "hydra-ecosystem/hydra"}
links:
  official_site: null
  documentation: "https://hydra.cc/docs/intro/"
  repository: "https://github.com/hydra-ecosystem/hydra"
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
  note: "Listed on the PyPI registry at version 1.3.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.3.8", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2019-09-19"}, {major: "1", status: "current", released_at: "2020-09-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A framework for elegantly configuring complex applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:antlr4-python3-runtime
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:importlib-resources
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Hydra LICENSE file states MIT terms.", source_url: "https://raw.githubusercontent.com/hydra-ecosystem/hydra/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official hydra-ecosystem/hydra repository presents Hydra as a framework for elegantly configuring complex applications.", source_url: "https://github.com/hydra-ecosystem/hydra", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official hydra-ecosystem/hydra releases page publishes the Hydra release history used for tracked majors."
    source_url: "https://github.com/hydra-ecosystem/hydra/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Hydra requirements/requirements.txt at v1.3.8 lists omegaconf>=2.2,<2.4."
    source_url: "https://raw.githubusercontent.com/hydra-ecosystem/hydra/v1.3.8/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.8"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Hydra requirements/requirements.txt at v1.3.8 lists antlr4-python3-runtime==4.9.*."
    source_url: "https://raw.githubusercontent.com/hydra-ecosystem/hydra/v1.3.8/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.8"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Hydra requirements/requirements.txt at v1.3.8 lists importlib-resources for python_version < 3.9."
    source_url: "https://raw.githubusercontent.com/hydra-ecosystem/hydra/v1.3.8/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.8"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Hydra requirements/requirements.txt at v1.3.8 lists packaging."
    source_url: "https://raw.githubusercontent.com/hydra-ecosystem/hydra/v1.3.8/requirements/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.8"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/hydra-ecosystem/hydra). README for hydra-ecosystem/hydra describes “A framework for elegantly configuring complex applications.”; model/capabilities taken from REA…'
    source_url: https://github.com/hydra-ecosystem/hydra
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Omry Yadan
  type: unknown
spec:
  domain: application_configuration_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Framework for elegantly configuring complex applications via hierarchical config composition and CLI overrides
  install_command: pip install hydra-core
  routing_model: null
  deployment_targets: []
  built_in_capabilities:
    - hierarchical_config
    - cli_overrides
    - multirun
  starter_cli: null
---

# hydra-core

## Overview
A framework for elegantly configuring complex applications.

## When to use
- You are working on a pypi project and need: A framework for elegantly configuring complex applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install hydra-core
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
- Latest stable recorded at creation: 1.3.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Hydra LICENSE file states MIT terms. | https://raw.githubusercontent.com/hydra-ecosystem/hydra/HEAD/LICENSE | 2026-12-15 |
| `ev-002` | Official hydra-ecosystem/hydra repository presents Hydra as a framework for elegantly configuring complex applications. | https://github.com/hydra-ecosystem/hydra | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
