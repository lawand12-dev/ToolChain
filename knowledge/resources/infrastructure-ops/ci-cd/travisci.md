---
schema_version: "2.0.0"
id: "tech:travisci"
record_revision: 2
kind: "developer_tool"
name: "Travis CI"
aliases: []
summary: "Hosted continuous-integration service running `.travis.yml`-defined build, test, and deploy jobs for GitHub repositories, now in maintenance-paced operation after its earlier free-tier era."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["managed-saas", "ci-cd", "git", "cli-first"]
maintainer:
  name: "Travis CI"
  type: "company"
  url: "https://www.travis-ci.com"
links:
  official_site: "https://www.travis-ci.com"
  documentation: "https://docs.travis-ci.com/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary SaaS subscriptions by plan/build usage; current prices and any free allowances belong on official Travis CI plans docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: USAGE BASED
      price_usd_month: 15
      summary: $15 per month; 35,000 Linux build credits per month, 80 concurrent jobs, premium VMs available, and Linux customized images addon.
    - name: UNLIMITED PLAN
      price_usd_month: 78
      summary: $78+ per month; unlimited build credits, collaborators, and repositories; 1 to 300 concurrent jobs; premium VMs available.
    - name: SERVER
      price_usd_month: 34
      summary: $34 per month; on-premise or private cloud, Perforce and Subversion CI/CD, and premium support options.
platforms: ["linux", "macos", "cloud", "browser"]
languages: ["Ruby"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Still operating hosted CI, but pace has retrenched since its peak and many projects migrated elsewhere; evaluate new pipelines against actively developed alternatives."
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
    - statement: "You already run a repository on Travis CI with a working `.travis.yml` and need continuity for existing Linux/macOS jobs while planning any migration."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are starting new pipelines, need actively developed features/marketplace actions, broad free-tier builds, or a vendor investing heavily in CI innovation."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Zero-migration continuity for legacy `.travis.yml` pipelines, traded against a maintenance-paced platform and ecosystem gravity now centred on GitHub Actions/runners."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Travis jobs can use Docker service/build commands inside Linux builds and push images to registries with configured credentials."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Actively developed GitHub-native CI alternative for teams migrating `.travis.yml` pipelines to workflow YAML, actions, and hosted/self-hosted runners."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:jenkins"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Jenkins is a self-hosted CI server you operate yourself while Travis CI provides hosted CI pipelines."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["github_app_access", "ci_env_vars", "outbound_network"]
  trust_notes: "Travis env vars/deploy keys are production secrets: store them encrypted per repo, review `.travis.yml` changes like deployment code, and do not run untrusted fork builds with secret access."
evidence:
  - id: "ev-001"
    claim: "Official Travis CI site describes hosted CI for GitHub repositories; specific current plans/limits are not pinned in this entry."
    source_url: "https://www.travis-ci.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Travis CI documentation covers `.travis.yml` jobs (language/build/package/deploy stages), Docker in builds, environment variables, and notifications."
    source_url: "https://docs.travis-ci.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Travis CI site presents hosted continuous integration for GitHub repositories."
    source_url: "https://www.travis-ci.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:travisci: pricing.tiers (source: https://www.travis-ci.com/pricing/).'
    source_url: https://www.travis-ci.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Current plan prices/free allowances, queue capacity, and feature roadmap pace are not pinned here; check official Travis CI docs/status before keeping or migrating pipelines."
spec:
  interface: "browser"
  install_methods: ["hosted SaaS (GitHub App signup)", "travis CLI (Ruby gem)"]
  primary_workflows: ["run `.travis.yml` build/test jobs per push/PR", "matrix/language-specific jobs", "build/push Docker images", "deploy/notification hooks per stage"]
  config_files: [".travis.yml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Travis CI

## Overview
Travis CI is a proprietary hosted CI service that runs jobs defined in a repository's `.travis.yml` (language-aware build/test/package/deploy stages) on Linux/macOS VMs triggered from GitHub. It was the default free CI for open source in the 2010s; today it operates in maintenance pace — still running customers' pipelines, but no longer the actively expanding platform it was, with most new adoption centred on GitHub Actions.

## When to use
- You already run a repository on Travis CI with a working `.travis.yml` and need continuity for existing Linux/macOS jobs while planning any migration.

## When to avoid
- You are starting new pipelines, need actively developed features/marketplace actions, broad free-tier builds, or a vendor investing heavily in CI innovation.

## Installation and setup
Nothing to install on runners: enable the Travis GitHub App for the repo/account, commit `.travis.yml`, and set encrypted env vars in repo settings per official docs:

```bash
gem install travis       # optional CLI for settings/logs; verify current gem name in official docs
travis env set DEPLOY_TOKEN "…" --repo example/repo # example shape; prefer UI/secret settings, never commit secrets
```

## Configuration and usage
A minimal job declares language/runtime and lifecycle phases; stages/matrix expand it across versions:

```yaml
language: ruby
rvm: ["3.2", "3.3"] # verify supported runtimes in official docs
script:
  - bundle exec rake test
```

## Limitations and trade-offs
- Maintenance pace means slower feature/queue improvements and a shrinking share of community examples versus GitHub Actions workflows.
- `.travis.yml` semantics, addons, and encrypted-var model do not translate mechanically: migration cost grows the longer legacy pipelines stay.

## Security and trust
- Treat Travis env vars/deploy keys as production credentials: scope per repo/environment, encrypt in settings, and review config changes in PRs.
- Be deliberate about fork/PR builds and secret exposure; disable secrets for untrusted contributions and audit deploy-stage credentials.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; this entry records it as `maintenance` state — check official status/docs before committing new pipelines to it.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Travis CI site describes hosted CI for GitHub repositories; specific current plans/limits are not pinned in this entry. | travis-ci.com | 2026-12-11 |
| `ev-002` | Official Travis CI documentation covers `.travis.yml` jobs (language/build/package/deploy stages), Docker in builds, environment variables, and notifications. | docs.travis-ci.com | 2026-12-11 |

**Unknowns:** Current plan prices/free allowances, queue capacity, and feature roadmap pace are not pinned here; check official Travis CI docs/status before keeping or migrating pipelines.
