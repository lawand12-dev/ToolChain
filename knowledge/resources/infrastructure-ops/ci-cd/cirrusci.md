---
schema_version: "2.0.0"
id: "tech:cirrusci"
record_revision: 2
kind: "developer_tool"
name: "Cirrus CI"
aliases: []
summary: "Cloud continuous integration service running builds/tests in fast cloud VMs and containers configured by a `.cirrus.yml` file, with caching, matrix builds, and GitHub/GitLab integrations."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["managed-saas", "ci-cd", "containers", "cli-first", "yaml"]
maintainer:
  name: "Cirrus Labs"
  type: "company"
  url: "https://cirrus-ci.org"
links:
  official_site: "https://cirrus-ci.org"
  documentation: "https://cirrus-ci.org/guide/"
  repository: null
  changelog: null
  pricing: "https://cirrus-ci.org/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS billed by compute/plan (with free tiers for open source); current prices belong on official Cirrus CI pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free (Open Source)
      price_usd_month: 0
      summary: Free for Open Source projects, with some limitations.
    - name: Personal Private
      price_usd_month: 10
      summary: 0 a month plan for private personal repositories with access to Cirrus Cloud Clusters.
    - name: Own infrastructure (per seat)
      price_usd_month: 10
      summary: Pay 0/seat/month to configure access to your own infrastructure for private repositories.
platforms: ["linux", "macos", "windows", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted CI service rolls continuously; the `cirrus` CLI/helper releases independently and is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want fast, simple cloud CI defined by a single `.cirrus.yml` with VM/container execution, dependency caching, and matrix/parallel tasks without running runners."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You must run everything on self-hosted/air-gapped runners under your networking/compliance control, or are standardised on GitHub Actions marketplace actions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Low-configuration, fast-booting cloud builds, traded against SaaS compute pricing and sending source/build secrets to a hosted CI."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted CI alternative to GitHub Actions for teams preferring Cirrus `.cirrus.yml` tasks, caching, and VM/container executors."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cirrus tasks commonly build/test inside Docker containers or cloud VMs with cached layers/images per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:circleci"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Cirrus CI and CircleCI both provide hosted continuous integration pipelines from repository configuration."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cirrus_token", "encrypted_variables", "outbound_network"]
  trust_notes: "Cirrus encrypted variables and repo tokens can push/release as your CI identity: scope tokens per repo, inject secrets only via Cirrus encrypted env vars, and audit webhook/task permissions."
evidence:
  - id: "ev-001"
    claim: "Official Cirrus CI site describes cloud CI with fast VMs/containers and `.cirrus.yml` configuration; specific current pricing/plan limits are not pinned here."
    source_url: "https://cirrus-ci.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Cirrus CI guide covers tasks, containers/VMs, caching, matrix builds, encrypted variables, and GitHub/GitLab integrations."
    source_url: "https://cirrus-ci.org/guide/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Cirrus CI pricing documentation describes free public-repository access and paid private repository plans."
    source_url: "https://raw.githubusercontent.com/cirruslabs/cirrus-ci-docs/master/docs/pricing.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:cirrusci: pricing.tiers (source: https://raw.githubusercontent.com/cirruslabs/cirrus-ci-docs/master/docs/pricing.md).'
    source_url: https://raw.githubusercontent.com/cirruslabs/cirrus-ci-docs/master/docs/pricing.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing/build-minute allowances, executor sizes, and free-tier limits are not pinned here; check official Cirrus CI pricing/guide before moving production pipelines."
spec:
  interface: "cli"
  install_methods: ["cloud service (GitHub/GitLab app)", "local `cirrus` CLI helper"]
  primary_workflows: ["define tasks in .cirrus.yml", "run builds in containers or cloud VMs", "cache dependencies between builds", "run matrix/parallel tasks with encrypted variables"]
  config_files: [".cirrus.yml", ".cirrus.star (Starlark helpers, optional)"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Cirrus CI

## Overview
Cirrus CI is a proprietary hosted continuous-integration service: pipelines are declared in a `.cirrus.yml` file (tasks, scripts, caching, matrix builds) and executed on fast cloud VMs or containers, integrated with GitHub/GitLab. It competes on simplicity and boot speed — a single config file and managed executors instead of self-hosted runners or sprawling workflow YAML.

## When to use
- You want fast, simple cloud CI defined by a single `.cirrus.yml` with VM/container execution, dependency caching, and matrix/parallel tasks without running runners.

## When to avoid
- You must run everything on self-hosted/air-gapped runners under your networking/compliance control, or are standardised on GitHub Actions marketplace actions.

## Installation and setup
Connect your GitHub/GitLab repository to Cirrus CI, add a `.cirrus.yml`, and push a first build; store secrets only as Cirrus encrypted variables:

```bash
# .cirrus.yml is committed; secrets are set as encrypted variables in real storage, never in the file
# cirrus run (local helper, optional) — verify current CLI surface in official Cirrus guide
```

## Configuration and usage
Declare tasks declaratively so builds are reproducible and cache-aware:

```
task:
  name: test
  container:
    image: golang:latest # example shape; verify executor fields in official Cirrus guide
  test_script:
    - go test ./...
```

## Limitations and trade-offs
- Hosted execution sends source and build secrets to Cirrus infrastructure; regulated/air-gapped builds need self-hosted runners elsewhere.
- Usage-based compute pricing and cache behaviour decide the win; very large or secret-heavy builds need a data-flow/cost review.

## Security and trust
- Scope repo tokens and encrypted variables per repository/environment; rotate them and audit who can modify `.cirrus.yml`.
- A modified pipeline file is remote code execution with your secrets: review `.cirrus.yml`/Starlark changes in PRs like production code.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; local helper releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Cirrus CI site describes cloud CI with fast VMs/containers and `.cirrus.yml` configuration; specific current pricing/plan limits are not pinned here. | cirrus-ci.org | 2026-12-11 |
| `ev-002` | Official Cirrus CI guide covers tasks, containers/VMs, caching, matrix builds, encrypted variables, and GitHub/GitLab integrations. | cirrus-ci.org | 2026-12-11 |

**Unknowns:** Exact current pricing/build-minute allowances, executor sizes, and free-tier limits are not pinned here; check official Cirrus CI pricing/guide before moving production pipelines.
