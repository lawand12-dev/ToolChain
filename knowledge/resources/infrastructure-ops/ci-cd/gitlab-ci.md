---
schema_version: "2.0.0"
id: "tech:gitlab-ci"
record_revision: 3
kind: "cloud_service"
name: "GitLab CI/CD"
aliases: []
summary: "GitLab's integrated CI/CD system running .gitlab-ci.yml pipelines on GitLab-hosted or self-managed runners with environments, registries, and release automation."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["managed-saas", "self-hosted", "ci-cd", "containers", "git"]
maintainer:
  name: "GitLab"
  type: "company"
  url: "https://gitlab.com"
links:
  official_site: "https://gitlab.com"
  documentation: "https://docs.gitlab.com/ee/ci/"
  repository: "https://gitlab.com/gitlab-org/gitlab"
  changelog: null
  pricing: "https://about.gitlab.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium DevSecOps SaaS; Free/Premium/Ultimate per-user prices verified on the official GitLab pricing page (CI/CD minutes included by plan)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 per user per month; 400 compute minutes per top-level group per month on GitLab.com."
    - name: "Premium"
      price_usd_month: 29
      summary: "$29 per user per month billed annually."
    - name: "Ultimate"
      price_usd_month: null
      summary: "Custom pricing; contact sales."
platforms: ["linux", "cloud"]
languages: ["YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "The hosted service is proprietary/commercially tiered; runner binaries and some components are open source, but this entry records the service license as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Your code lives in GitLab (SaaS or self-managed) and you want pipelines, registries, environments, and merge-request gates in one platform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your repositories live elsewhere without a GitLab mirror, or you need the pipeline engine to run fully offline without any GitLab control plane."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deeply integrated Git+CI+registry workflow, traded against GitLab-specific YAML, cadence of tier features, and runner operations if self-hosted."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitLab runners commonly execute jobs in Docker containers and publish OCI images to the GitLab registry."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run YAML-defined CI pipelines; GitLab CI is integrated with GitLab while GitHub Actions is integrated with GitHub."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitLab CI pipelines deploy applications to Kubernetes clusters."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["runner_registration_token", "git_repository_access", "outbound_network"]
  trust_notes: "Runner tokens and CI variables can deploy to production: protect variables, scope runners per project/environment, and review .gitlab-ci.yml changes in merge requests."
evidence:
  - id: "ev-001"
    claim: "Official GitLab site describes GitLab's DevSecOps platform including CI/CD; specific current tier pricing is not pinned in this entry."
    source_url: "https://gitlab.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official GitLab CI/CD documentation covers .gitlab-ci.yml pipelines, runners, variables, rules, and environments."
    source_url: "https://docs.gitlab.com/ee/ci/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official GitLab pricing page lists Free, Premium and Ultimate plans priced per user per month, with CI/CD compute minutes by plan (accessed 2026-12-12)."
    source_url: "https://about.gitlab.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official GitLab repository LICENSE file sets out licensing terms for GitLab code and documentation."
    source_url: "https://gitlab.com/gitlab-org/gitlab/-/raw/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current SaaS minute allowances and tier prices change over time; check official GitLab pricing docs before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["YAML pipelines (.gitlab-ci.yml)", "REST", "GraphQL"]
  auth_methods: ["oauth2", "access_token", "runner_token", "sso"]
  regions_summary: "GitLab SaaS regions or your self-managed GitLab instance"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Jobs logic in shell/scripts is portable; .gitlab-ci.yml keywords, variables, and registry wiring need migration"
---

# GitLab CI/CD

## Overview
GitLab CI/CD is the pipeline engine built into GitLab: jobs declared in `.gitlab-ci.yml` run on GitLab SaaS shared runners or self-managed runners, producing artefacts, container images, environments, and merge-request status checks. It is recorded here as a `cloud_service` (SaaS or self-managed instances) with `self_hostable` true, and its service license is not pinned to a single SPDX identifier.

## When to use
- Your code lives in GitLab (SaaS or self-managed) and you want pipelines, registries, environments, and merge-request gates in one platform.

## When to avoid
- Your repositories live elsewhere without a GitLab mirror, or you need the pipeline engine to run fully offline without any GitLab control plane.

## Installation and setup
Register a self-managed runner with its registration token (`gitlab-runner register`) or use GitLab SaaS shared runners; protect production variables in Settings → CI/CD variables.

```yaml
# .gitlab-ci.yml — register a runner first (gitlab-runner register), then commit this pipeline
stages: [test]

test-job:
  stage: test
  image: node:22
  script:
    - npm ci
    - npm test
```

## Configuration and usage
Gate production jobs with `rules`, attach `environment:`, and keep real logic in scripts so pipelines stay reviewable:

```yaml
stages: [build, test, deploy]

deploy-prod:
  stage: deploy
  rules:
    - if: $CI_COMMIT_BRANCH == "main"
  environment: production
  script:
    - ./deploy.sh
```

## Limitations and trade-offs
- GitLab-specific YAML keywords and variable semantics create migration friction versus portable shell pipelines.
- Self-managed runners are powerful production machines and must be patched and isolated like any build fleet.

## Security and trust
- Mark production variables protected/masked, scope runner tags narrowly, and never echo CI secrets into job logs.
- Review `.gitlab-ci.yml` in merge requests; pipeline definitions are privileged deploy code.

## Version notes
- GitLab ships monthly releases and the hosted service rolls continuously (`unversioned` here); check official docs for current runner behaviour.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official GitLab site describes GitLab's DevSecOps platform including CI/CD; specific current tier pricing is not pinned in this entry. | gitlab.com | 2026-12-11 |
| `ev-002` | Official GitLab CI/CD documentation covers .gitlab-ci.yml pipelines, runners, variables, rules, and environments. | docs.gitlab.com | 2026-12-11 |

**Unknowns:** Exact current SaaS minute allowances and tier prices change over time; check official GitLab pricing docs before budgeting.
