---
schema_version: "2.0.0"
id: "tech:codefresh"
record_revision: 2
kind: "cloud_service"
name: "Codefresh"
aliases: []
summary: "Hosted CI/CD and GitOps platform for building, testing, and promoting containerised applications with ephemeral build environments, Helm/Kubernetes deployments, and Argo-based GitOps."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["managed-saas", "ci-cd", "containers", "kubernetes", "api-first"]
maintainer:
  name: "Codefresh"
  type: "company"
  url: "https://codefresh.io"
links:
  official_site: "https://codefresh.io"
  documentation: "https://codefresh.io/docs/"
  repository: "https://github.com/codefresh-io/cli"
  changelog: null
  pricing: "https://codefresh.io/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS billed by build minutes/plan/seats; current prices belong on official Codefresh pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; includes 10 projects, 10 machines, and 5 concurrent tasks.
    - name: Platform
      price_usd_month: null
      summary: $4,000 for the first year, billed as a flat annual price, with unlimited projects and machines. From year 2, annual renewal is based on adoption, at $150 per project or machine before volume discounts.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform rolls continuously; Codefresh engines/agents release independently and are not pinned here."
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
    - statement: "You ship containerised/Kubernetes apps and want one SaaS pipeline platform combining CI builds with Helm promotion and Argo CD GitOps delivery."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You must keep builds entirely self-hosted/air-gapped, only need simple GitHub Actions workflows, or cannot send source/secrets to a hosted CI/CD."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated build-to-GitOps delivery for Kubernetes apps, traded against SaaS minutes/pricing and hosted handling of source, registry, and cluster credentials."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted CI/CD alternative to GitHub Actions for container/Kubernetes delivery teams wanting native Helm/GitOps promotion."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:argo-cd"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Codefresh GitOps builds on Argo CD concepts/reconciliation to promote Helm releases into clusters from Git."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Codefresh pipelines build, test, and promote container workloads to Kubernetes clusters using Helm charts."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["codefresh_token", "registry_credentials", "cluster_credentials", "outbound_network"]
  trust_notes: "Codefresh tokens plus registry/cluster credentials can ship production workloads: scope tokens per project, prefer short-lived/OIDC credentials, and audit pipeline changes like production code."
evidence:
  - id: "ev-001"
    claim: "Official Codefresh site describes a CI/CD platform for containers and Kubernetes with GitOps delivery; specific current pricing/plan limits are not pinned here."
    source_url: "https://codefresh.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Codefresh documentation covers pipelines, ephemeral build environments, Helm chart promotion, integrations, and GitOps/Argo workflows."
    source_url: "https://codefresh.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Codefresh CLI repository presents the Codefresh CLI for interacting with Codefresh from the command line."
    source_url: "https://github.com/codefresh-io/cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:codefresh: pricing.tiers (source: https://octopus.com/pricing/overview).'
    source_url: https://octopus.com/pricing/overview
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing/build-minute allowances, GitOps engine details, and hybrid runner options are not pinned here; check official Codefresh pricing/docs before moving production delivery."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "CLI", "web console"]
  auth_methods: ["oauth2", "api_token", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Pipelines/Git state are exportable, but workspace credentials, promotions, and GitOps wiring need re-creation in another CI/CD/GitOps stack"
---

# Codefresh

## Overview
Codefresh is a proprietary hosted CI/CD platform focused on containers and Kubernetes: ephemeral Docker-in-Docker-style build environments run pipelines defined in YAML, images are promoted through Helm charts, and delivery reconciles via Argo-based GitOps. It aims to be the single build-to-cluster pipeline for teams whose deployment target is Kubernetes rather than generic VMs.

## When to use
- You ship containerised/Kubernetes apps and want one SaaS pipeline platform combining CI builds with Helm promotion and Argo CD GitOps delivery.

## When to avoid
- You must keep builds entirely self-hosted/air-gapped, only need simple GitHub Actions workflows, or cannot send source/secrets to a hosted CI/CD.

## Installation and setup
Create a Codefresh workspace, connect your Git repo and registries with scoped credentials (store tokens only in Codefresh/secret storage), then define a pipeline:

```bash
# codefresh CLI / pipeline YAML per official docs; verify current CLI/token names there
export CODEFRESH_TOKEN="…" # from secret storage, never committed
```

## Configuration and usage
Model build -> push -> Helm promote as pipeline steps so promotion is reviewable and auditable:

```
# Example pipeline shape only; verify step syntax in official Codefresh docs
steps:
  build:
    type: build
    image_name: app
    dockerfile: Dockerfile
```

## Limitations and trade-offs
- Source, build secrets, and registry/cluster credentials transit a hosted platform; hybrid/self-hosted execution needs explicit data-flow review.
- Opinionated container/Kubernetes model fits containerised apps best; non-container or heavily customised legacy builds may fight the platform.

## Security and trust
- One scoped token per project/environment, short-lived registry/cluster credentials, and PR review of pipeline YAML — a pipeline edit is production code execution.
- Audit who can promote to production-namespaced GitOps apps; build tokens are supply-chain credentials.

## Version notes
- The hosted platform is `unversioned` here and rolls continuously; agents/CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Codefresh site describes a CI/CD platform for containers and Kubernetes with GitOps delivery; specific current pricing/plan limits are not pinned here. | codefresh.io | 2026-12-11 |
| `ev-002` | Official Codefresh documentation covers pipelines, ephemeral build environments, Helm chart promotion, integrations, and GitOps/Argo workflows. | codefresh.io | 2026-12-11 |

**Unknowns:** Exact current pricing/build-minute allowances, GitOps engine details, and hybrid runner options are not pinned here; check official Codefresh pricing/docs before moving production delivery.
