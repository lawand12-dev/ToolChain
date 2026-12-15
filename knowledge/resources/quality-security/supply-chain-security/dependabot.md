---
schema_version: "2.0.0"
id: "tech:dependabot"
record_revision: 2
kind: "cloud_service"
name: "Dependabot"
aliases: ["github-dependabot"]
summary: "Dependabot is GitHub's hosted bot/service that opens pull requests to update dependencies and alerts on vulnerable versions across many package ecosystems."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["managed-saas", "security", "vulnerability-scanning", "git", "ci-cd", "workflows"]
maintainer:
  name: "GitHub"
  type: "company"
  url: "https://github.com"
external_ids:
  github_repo: "github/dependabot-core"
links:
  official_site: "https://github.com/dependabot"
  documentation: "https://docs.github.com/en/code-security/dependabot"
  repository: "https://github.com/github/dependabot-core"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted Dependabot features are included/free for many public-repo uses; private-repo/advanced security terms are GitHub-plan dependent and not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 USD; includes unlimited public/private repositories, 2,000 CI/CD minutes/month, and 500 MB of Packages storage.
    - name: Team
      price_usd_month: 4
      summary: $4 per user/month; includes 3,000 CI/CD minutes/month and 2 GB of Packages storage.
    - name: Enterprise
      price_usd_month: 21
      summary: $21 per user/month; includes 50,000 CI/CD minutes/month and 50 GB of Packages storage.
platforms: ["cloud"]
languages: ["Ruby (service)"]
software_status:
  state: "active"
  replaced_by: null
  note: "Configured via .github/dependabot.yml; version-update PRs plus vulnerability alerts grouped by ecosystem."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 0.408.0
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "A GitHub-hosted repo wants automated dependency-update PRs and vulnerability alerts without operating an update bot."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-GitHub hosts or air-gapped repos where a self-hosted updater (Renovate) or manual process is required."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-ops GitHub-native update PRs and alerts, balanced against GitHub hosting lock-in and PR noise to tune."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:renovate"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare hosted Dependabot update PRs with self-hostable Renovate."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:snyk-cli"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Dependabot alerts/updates with Snyk CLI dependency testing."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dependabot opens update pull requests for GitHub Actions dependencies declared in workflow files."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["repo_access", "outbound_network", "pull_request_write"]
  trust_notes: "Dependabot runs as a GitHub hosted service with repo write access for PRs; review its permissions, grouping, and auto-merge policy per repo."
evidence:
  - id: "ev-001"
    claim: "Dependabot's hosted service is a GitHub offering; the open Dependabot Core updater library is published on GitHub without an SPDX licence pinned for the hosted service here."
    source_url: "https://github.com/github/dependabot-core"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "GitHub documentation describes Dependabot version updates, security updates/alerts, and .github/dependabot.yml configuration."
    source_url: "https://docs.github.com/en/code-security/dependabot"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official dependabot/dependabot-core release v0.408.0 confirms latest stable version 0.408.0."
    source_url: "https://github.com/dependabot/dependabot-core/releases/tag/v0.408.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.408.0"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:dependabot: pricing.tiers (source: https://github.com/pricing).'
    source_url: https://github.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-005"
    claim: "Official dependabot/dependabot-core LICENSE file states the MIT License terms for Dependabot Core."
    source_url: "https://raw.githubusercontent.com/dependabot/dependabot-core/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest Dependabot behaviour/limits were not pinned here; check GitHub docs for your plan."
  - "Private-repository Dependabot availability/pricing depends on GitHub plan; confirm before rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["oauth", "token"]
---

# Dependabot

## Overview
Dependabot is GitHub's hosted dependency-automation service. For repositories that enable it, Dependabot monitors manifests/lockfiles across ecosystems, opens pull requests updating dependencies, and raises security alerts (with automated security-update PRs) when advisories affect pinned versions.

## When to use
- GitHub repos wanting hands-off update PRs grouped by ecosystem with CI checks on each PR.
- Public/open-source repos needing vulnerability alerts without extra SaaS spend.

## When to avoid
- GitLab/self-managed or air-gapped estates where Dependabot cannot run.
- Repos where PR volume cannot be governed by grouping/schedules in dependabot.yml.

## Installation and setup
Enable Dependabot on GitHub and add configuration:

```bash
# Settings -> Code security -> Dependabot alerts/version updates
# Add .github/dependabot.yml (below) and merge to default branch
```

## Configuration and usage
Configure ecosystems, schedules, and grouping:

```
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule: {interval: weekly}
    groups: {minor-and-patch: {patterns: ['*']}}
```

Pair PRs with required CI checks; only auto-merge after green checks and policy review.

## Limitations and trade-offs
- Update PRs still need human/CI validation; merged lockfile bumps can break builds semantically.
- Ecosystem coverage and alert precision vary; tune ignore/group rules per repo.

## Security and trust
- Dependabot has repo permissions to open PRs; scope enabled repos and review auto-merge rules.
- Secrets are not needed in dependabot.yml; never commit tokens there.

## Version notes
- Dependabot features/plan entitlements evolve with GitHub; re-check docs when changing plans or ecosystems.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Dependabot's hosted service is a GitHub offering; the open Dependabot Core updater library is published on GitHub without an SPDX licence pinned for the hosted service here. | https://github.com/github/dependabot-core | 2026-12-11 |
| `ev-002` | GitHub documentation describes Dependabot version updates, security updates/alerts, and .github/dependabot.yml configuration. | https://docs.github.com/en/code-security/dependabot | 2026-12-11 |

**Unknowns:** Exact latest Dependabot behaviour/limits were not pinned here; check GitHub docs for your plan. Private-repository Dependabot availability/pricing depends on GitHub plan; confirm before rollout.
