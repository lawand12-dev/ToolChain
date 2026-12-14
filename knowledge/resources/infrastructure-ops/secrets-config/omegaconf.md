---
schema_version: "2.0.0"
id: "tech:omegaconf"
record_revision: 2
kind: "library"
name: "omegaconf"
aliases: []
summary: OmegaConf is a hierarchical configuration system supporting merging configurations from multiple sources providing a consistent API.
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["open-source"]
external_ids: {pypi_package: "omegaconf", github_repo: "hydra-ecosystem/omegaconf"}
links:
  official_site: null
  documentation: https://omegaconf.cli.dev/
  repository: "https://github.com/hydra-ecosystem/omegaconf"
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
  note: "Listed on the PyPI registry at version 2.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.4.0", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2018-09-03"}, {major: "2", status: "current", released_at: "2020-05-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A flexible configuration library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:build
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists omegaconf version 2.4.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/omegaconf/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 44,209,950 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/omegaconf", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms omegaconf module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/omegaconf/json","source_tier":"tier2_registry_advisory","version_scope":"2.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:omegaconf: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:omegaconf: links.documentation (source: https://github.com/hydra-ecosystem/omegaconf).'
    source_url: https://github.com/hydra-ecosystem/omegaconf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:omegaconf: PyPI requires_dist of omegaconf@2.4.0: PyYAML>=5.1.0 (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:omegaconf: PyPI requires_dist of omegaconf@2.4.0: sphinx; extra == "dev" (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:omegaconf: PyPI requires_dist of omegaconf@2.4.0: attrs; extra == "dev" (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:build for tech:omegaconf: PyPI requires_dist of omegaconf@2.4.0: build; extra == "dev" (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:omegaconf: PyPI requires_dist of omegaconf@2.4.0: pytest; extra == "dev" (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:omegaconf: PyPI requires_dist of omegaconf@2.4.0: pytest-mock; extra == "dev" (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:omegaconf: PyPI requires_dist of omegaconf@2.4.0: ruff==0.15.22; extra == "dev" (source: https://pypi.org/pypi/omegaconf/json).'
    source_url: https://pypi.org/pypi/omegaconf/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/hydra-ecosystem/omegaconf). README: ''OmegaConf is a hierarchical configuration system, with support for merging configurations from multiple sources (YAML config files,…'
    source_url: https://github.com/hydra-ecosystem/omegaconf
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "omegaconf"
  install_command: "pip install omegaconf"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Omry Yadan
  type: unknown
---

# omegaconf

## Overview
A flexible configuration library.

## When to use
- You are working on a pypi project and need: A flexible configuration library.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install omegaconf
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
- Latest stable recorded at creation: 2.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists omegaconf version 2.4.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/omegaconf/json | 2026-12-12 |
| `ev-002` | Demand evidence: 44,209,950 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/omegaconf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
