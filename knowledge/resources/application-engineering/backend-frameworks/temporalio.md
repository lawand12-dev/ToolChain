---
schema_version: "2.0.0"
id: "tech:temporalio"
record_revision: 3
kind: "framework"
name: "temporalio"
aliases: []
summary: The Temporal Python SDK helps develop Temporal applications by building Workflows, Activities, and Workers, connecting to Temporal Services, and setting up a testing suite.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "temporalio", github_repo: "temporalio/sdk-python"}
links:
  official_site: "https://docs.temporal.io/docs/python"
  documentation: "https://github.com/temporalio/sdk-python/blob/HEAD/README.md"
  repository: "https://github.com/temporalio/sdk-python"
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
  note: "Listed on the PyPI registry at version 1.38.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.38.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2023-01-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Temporal.io Python SDK."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:protobuf
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:boto3
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:grpc
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:pydantic
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official temporalio/sdk-python LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/temporalio/sdk-python/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.38.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official temporalio/sdk-python repository contains the Temporal Python SDK source code.", source_url: "https://github.com/temporalio/sdk-python", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official temporalio/sdk-python releases page publishes the release history for tracked majors."
    source_url: "https://github.com/temporalio/sdk-python/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official temporalio/sdk-python repository is the source repository for the Temporal Python SDK."
    source_url: "https://github.com/temporalio/sdk-python"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official temporalio/sdk-python pyproject.toml at tag 1.38.0 lists protobuf>=4.21.12,<8.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/temporalio/sdk-python/1.38.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.38.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official temporalio/sdk-python pyproject.toml at tag 1.38.0 lists boto3>=1.26.0,<2 under the boto3 extra."
    source_url: "https://raw.githubusercontent.com/temporalio/sdk-python/1.38.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.38.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official temporalio/sdk-python pyproject.toml at tag 1.38.0 lists grpcio>=1.49.1,<2 under the grpc extra."
    source_url: "https://raw.githubusercontent.com/temporalio/sdk-python/1.38.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.38.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official temporalio/sdk-python pyproject.toml at tag 1.38.0 lists pydantic>=2.0.0,<3 under the pydantic extra."
    source_url: "https://raw.githubusercontent.com/temporalio/sdk-python/1.38.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.38.0"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/temporalio/sdk-python). README for temporalio/sdk-python describes “Temporal.io Python SDK.”; model/capabilities taken from README feature descriptions and install…'
    source_url: https://github.com/temporalio/sdk-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://docs.temporal.io/docs/python). Official Temporal Python docs metadata: ''Explore Temporal Python SDK feature guides to master developing Temporal Applications. Build Workflows, Acti…'
    source_url: https://docs.temporal.io/docs/python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: temporalio
  type: company
  url: https://github.com/temporalio
spec:
  domain: durable_workflow_sdk
  primary_languages:
    - Python
  rendering_or_execution_model: Temporal Python SDK for durable workflows executed deterministically through workers and task queues
  install_command: pip install temporalio
  routing_model: task_queue_dispatch
  deployment_targets: []
  built_in_capabilities:
    - durable_workflows
    - activities
    - retries
    - task_queues
  starter_cli: null
---

# temporalio

## Overview
Temporal.io Python SDK.

## When to use
- You are working on a pypi project and need: Temporal.io Python SDK.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install temporalio
```

## Configuration and usage
See the upstream documentation at https://docs.temporal.io/docs/python; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.38.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists temporalio version 1.38.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/temporalio/json | 2026-12-12 |
| `ev-002` | Demand evidence: 49,972,666 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/temporalio | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
