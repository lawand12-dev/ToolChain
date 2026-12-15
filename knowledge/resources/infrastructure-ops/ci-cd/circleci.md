---
schema_version: "2.0.0"
id: "tech:circleci"
record_revision: 2
kind: "cloud_service"
name: "CircleCI"
aliases: []
summary: "Proprietary hosted CI/CD platform running .circleci/config.yml pipelines on cloud or self-hosted runners with parallelism, caching, and orbs."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["managed-saas", "ci-cd", "containers"]
maintainer:
  name: "CircleCI"
  type: "company"
  url: "https://circleci.com"
links:
  official_site: "https://circleci.com"
  documentation: "https://circleci.com/docs/"
  repository: null
  changelog: null
  pricing: "https://circleci.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary hosted CI billed by credits/minutes and runner class; current prices belong on official CircleCI pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0/month, no credit card: up to 6,000 build minutes (small Docker), up to 5 active users/month, 30x concurrency; 30,000 free credits/month in plan comparison'
    - name: Performance
      price_usd_month: 15
      summary: 'Starting at $15/month, pay only for what you use (credits): 30,000 credits included free, 5 active users, add users $15/mo, 80x concurrency; larger resources'
    - name: Scale
      price_usd_month: null
      summary: 'Custom/billed annually, book a demo: customizable plans, enterprise controls, largest resource classes incl. GPU, optional 24/7 support; no monthly figure extracted'
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service continuously updated; no self-hosted CircleCI server product is recorded here."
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
    - statement: "You want hosted Linux/macOS/Windows (and ARM/GPU-class) CI runners with test splitting, caching, and scheduled pipelines without operating runners."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require fully self-hosted/air-gapped CI infrastructure or your repositories cannot connect to CircleCI's hosted control plane."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, scalable hosted runners and mature caching/parallelism, traded against credit-based pricing and CircleCI-specific config/orbs."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CircleCI jobs run in Docker containers/executors and build and publish OCI images."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run CI pipelines from YAML config; CircleCI is a standalone hosted CI service while GitHub Actions is integrated with GitHub."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:jenkins"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CircleCI runs hosted config.yml pipelines, while Jenkins is a self-hosted automation server you operate yourself."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "git_repository_access", "outbound_network"]
  trust_notes: "CircleCI tokens deploy with repository rights: store them only in CI contexts/secrets, scope contexts per environment, and review config.yml/orb usage in pull requests."
evidence:
  - id: "ev-001"
    claim: "Official CircleCI site describes its continuous integration platform; specific current credit pricing is not pinned in this entry."
    source_url: "https://circleci.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CircleCI documentation covers config.yml pipelines, executors, caching, orbs, and self-hosted runners."
    source_url: "https://circleci.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official CircleCI pricing page lists plan tiers and credit-based pricing for CI/CD pipelines."
    source_url: "https://circleci.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current credit rates, included allowances, and runner-class prices change over time; check official CircleCI pricing before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["YAML pipelines (.circleci/config.yml)", "REST", "CLI (circleci)"]
  auth_methods: ["oauth2", "api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Build/test scripts are portable; config.yml workflows, orbs, contexts, and caching keys need migration"
---

# CircleCI

## Overview
CircleCI is a proprietary hosted CI/CD platform where `.circleci/config.yml` defines workflows of jobs executed on CircleCI cloud runners (Linux, macOS, Windows, ARM) or optional self-hosted runners. Executors (machine, Docker, macOS), dependency caching, test splitting, and reusable orbs cover most pipeline shapes. It is a managed service: runners and scheduling live on CircleCI infrastructure unless you attach your own.

## When to use
- You want hosted Linux/macOS/Windows (and ARM/GPU-class) CI runners with test splitting, caching, and scheduled pipelines without operating runners.

## When to avoid
- You require fully self-hosted/air-gapped CI infrastructure or your repositories cannot connect to CircleCI's hosted control plane.

## Installation and setup
CircleCI detects repositories via GitHub/Bitbucket/GitLab connections. Store deployment secrets in contexts/environment variables, never in config.yml.

```bash
# Connect the repository in CircleCI
mkdir -p .circleci
# Commit .circleci/config.yml and push to trigger the first build
```

## Configuration and usage
Jobs declare an executor image and steps; cache dependencies with restore/save_cache keys derived from lockfiles:

```yaml
version: 2.1
jobs:
  build:
    docker:
      - image: cimg/node:22.0
    steps:
      - checkout
      - run: npm ci && npm test
workflows:
  main:
    jobs:
      - build
```

## Limitations and trade-offs
- Credit-based pricing depends on runner class and parallelism; uncached or oversized jobs inflate spend quickly.
- Orbs and config syntax are CircleCI-specific, so pipelines do not port mechanically to other CI systems.

## Security and trust
- Use contexts to scope secrets per environment and rotate API tokens; never commit tokens to the repository.
- Review third-party orbs/jobs before trusting them in production workflows, and pin versions.

## Version notes
- Hosted service rolls continuously (`unversioned` here); check official CircleCI docs for current executor and runner behaviour.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official CircleCI site describes its continuous integration platform; specific current credit pricing is not pinned in this entry. | circleci.com | 2026-12-11 |
| `ev-002` | Official CircleCI documentation covers config.yml pipelines, executors, caching, orbs, and self-hosted runners. | circleci.com | 2026-12-11 |

**Unknowns:** Exact current credit rates, included allowances, and runner-class prices change over time; check official CircleCI pricing before budgeting.
