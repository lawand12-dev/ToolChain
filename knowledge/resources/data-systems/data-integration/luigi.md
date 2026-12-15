---
schema_version: "2.0.0"
id: "tech:luigi"
record_revision: 2
kind: "framework"
name: "luigi"
aliases: []
summary: "Workflow mgmgt + task scheduling + dependency resolution."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "luigi", github_repo: "spotify/luigi"}
links:
  official_site: null
  documentation: "https://github.com/spotify/luigi/blob/HEAD/README.rst"
  repository: "https://github.com/spotify/luigi"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.8.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.8.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2012-10-21"},{"major":"2","status":"unknown","released_at":"2015-10-23"},{"major":"3","status":"current","released_at":"2020-06-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Workflow mgmgt + task scheduling + dependency resolution."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:tornado
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official spotify/luigi LICENSE file states Apache-2.0 license terms for luigi.", source_url: "https://github.com/spotify/luigi/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official spotify/luigi README presents luigi: Workflow mgmgt + task scheduling + dependency resolution.", source_url: "https://github.com/spotify/luigi/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official spotify/luigi releases page publishes the release history used for tracked majors of luigi."
    source_url: "https://github.com/spotify/luigi/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official spotify/luigi pyproject.toml lists python-dateutil among the dependencies of luigi."
    source_url: "https://github.com/spotify/luigi/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official spotify/luigi pyproject.toml lists tenacity among the dependencies of luigi."
    source_url: "https://github.com/spotify/luigi/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official spotify/luigi pyproject.toml lists tornado among the dependencies of luigi."
    source_url: "https://github.com/spotify/luigi/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official spotify/luigi pyproject.toml lists jsonschema among the dependencies of luigi."
    source_url: "https://github.com/spotify/luigi/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official spotify/luigi pyproject.toml lists prometheus-client among the dependencies of luigi."
    source_url: "https://github.com/spotify/luigi/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official spotify/luigi pyproject.toml lists toml among the dependencies of luigi."
    source_url: "https://github.com/spotify/luigi/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/spotify/luigi). README for spotify/luigi describes “Workflow mgmgt + task scheduling + dependency resolution.”; model/capabilities taken from README feature descri…'
    source_url: https://github.com/spotify/luigi
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-011"
    claim: "Official spotify/luigi releases page lists published releases and their dates for luigi."
    source_url: "https://github.com/spotify/luigi/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: The Luigi Authors
  type: unknown
spec:
  domain: workflow_scheduling_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Python workflow management with task scheduling, dependency resolution and visualization for batch pipelines
  install_command: pip install luigi
  routing_model: task_dependency_dag
  deployment_targets: []
  built_in_capabilities:
    - task_scheduling
    - dependency_resolution
    - pipeline_visualization
  starter_cli: null
---

# luigi

## Overview
Workflow mgmgt + task scheduling + dependency resolution.

## When to use
- You are working on a pypi project and need: Workflow mgmgt + task scheduling + dependency resolution.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install luigi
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
- Latest stable recorded at creation: 3.8.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists luigi version 3.8.1 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/luigi/json | 2026-12-12 |
| `ev-002` | Demand evidence: 742,180 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/luigi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
