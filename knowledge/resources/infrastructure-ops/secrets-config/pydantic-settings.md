---
schema_version: "2.0.0"
id: "tech:pydantic-settings"
record_revision: 2
kind: "library"
name: "Pydantic Settings"
aliases: []
summary: "Settings management using Pydantic, loading configuration from environment, dotenv and secrets sources."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: [open-source]
external_ids: {pypi_package: "pydantic-settings", github_repo: "pydantic/pydantic-settings"}
links:
  official_site: "https://docs.pydantic.dev/dev-v2/concepts/pydantic_settings/"
  documentation: https://pydantic.dev/docs/validation/latest/concepts/pydantic_settings/
  repository: "https://github.com/pydantic/pydantic-settings"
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
  note: "Listed on the PyPI registry at version 2.16.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.16.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-06-03"},{"major":"1","status":"unknown","released_at":"2023-04-24"},{"major":"2","status":"current","released_at":"2023-06-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Settings management using Pydantic, loading configuration from environment, dotenv and secrets sources."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pydantic-settings version 2.16.4 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pydantic-settings/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.16.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 563,533,736 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/pydantic-settings", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pydantic-settings module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pydantic-settings/json","source_tier":"tier2_registry_advisory","version_scope":"2.16.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pydantic-settings: versions.tracked_majors (source: https://pypi.org/pypi/pydantic-settings/json).'
    source_url: https://pypi.org/pypi/pydantic-settings/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pydantic-settings: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pydantic/pydantic-settings).'
    source_url: https://github.com/pydantic/pydantic-settings
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:pydantic-settings: PyPI requires_dist of pydantic-settings@2.16.4: pydantic>=2.7.0 (source: https://pypi.org/pypi/pydantic-settings/json).'
    source_url: https://pypi.org/pypi/pydantic-settings/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:pydantic-settings: PyPI requires_dist of pydantic-settings@2.16.4: python-dotenv>=1.2.2 (source: https://pypi.org/pypi/pydantic-settings/json).'
    source_url: https://pypi.org/pypi/pydantic-settings/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:pydantic-settings: PyPI requires_dist of pydantic-settings@2.16.4: boto3>=1.35.0; extra == "aws-secrets-manager" (source: https://pypi.org/pypi/pydantic-settings/json).'
    source_url: https://pypi.org/pypi/pydantic-settings/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:pydantic-settings: PyPI requires_dist of pydantic-settings@2.16.4: pyyaml>=6.0.1; extra == "yaml" (source: https://pypi.org/pypi/pydantic-settings/json).'
    source_url: https://pypi.org/pypi/pydantic-settings/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/pydantic-settings/json). pypi releases: major 0 last published 2020-06-03; major 1 first published 2023-04-24; zero publishes since'
    source_url: https://pypi.org/pypi/pydantic-settings/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pydantic-settings"
  install_command: "pip install pydantic-settings"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pydantic
  type: company
  url: https://github.com/pydantic
---

# Pydantic Settings

## Overview
Settings management using Pydantic, loading configuration from environment, dotenv and secrets sources.

## When to use
- You are working on a pypi project and need: Settings management using Pydantic, loading configuration from environment, dotenv and secrets sources.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pydantic-settings
```

## Configuration and usage
See the upstream documentation at https://docs.pydantic.dev/dev-v2/concepts/pydantic_settings/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.16.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pydantic-settings version 2.16.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pydantic-settings/json | 2026-12-12 |
| `ev-002` | Demand evidence: 563,533,736 PyPI downloads last month (pypistats.org). | pypistats.org/packages/pydantic-settings | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
