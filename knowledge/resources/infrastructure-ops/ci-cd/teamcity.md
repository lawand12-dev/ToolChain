---
schema_version: "2.0.0"
id: "tech:teamcity"
record_revision: 2
kind: "developer_tool"
name: "TeamCity"
aliases: []
summary: "JetBrains CI/CD server with build configurations, agent pools, artifact publishing, and deployment workflows, self-hosted or as TeamCity Cloud."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["ci-cd", "self-hosted", "managed-saas", "workflows"]
maintainer:
  name: "JetBrains"
  type: "company"
  url: "https://www.jetbrains.com"
links:
  official_site: "https://www.jetbrains.com/teamcity/"
  documentation: "https://www.jetbrains.com/help/teamcity/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Proprietary commercial CI licensed by agents/users (self-hosted) or subscription (TeamCity Cloud); current prices belong on official JetBrains pricing pages."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Professional
      price_usd_month: 0
      summary: Free forever; unlimited users, 3 build agents and 100 build configurations included.
    - name: Enterprise
      price_usd_month: null
      summary: $2,399 per year; unlimited users, 3 build agents and unlimited build configurations included.
    - name: Cloud
      price_usd_month: 15
      summary: $15 per committer per month (minimum 3); includes 120 GB storage, 600 GB monthly data transfer, 24,000 monthly build credits and unlimited users.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "TeamCity spans a self-hosted server and TeamCity Cloud; the two deployment models have different agent, storage, and licensing terms."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "calver"
  latest_stable: "2026.3"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You run many build configurations across agent pools and want JetBrains' VCS-triggered builds, gatekeepers, and artifact/deployer workflows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a tiny YAML-only self-hosted CI or a free-tier hosted CI without per-agent licensing discussions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature server/agent model with rich build chains and reporting, traded against commercial licensing and server administration."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:jenkins"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Commercial, vendor-supported alternative to self-hosted Jenkins for build servers and deployment pipelines."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TeamCity agents commonly build/test inside Docker containers or publish Docker images as build steps."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:gitlab-ci"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "GitLab CI runs pipelines defined in .gitlab-ci.yml while TeamCity uses server-side build configurations and Kotlin DSL."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["vcs_credentials", "agent_access", "artifact_registry_credentials"]
  trust_notes: "TeamCity servers/agents execute build code with VCS and deployment credentials: isolate agent pools, scope parameters/secrets per configuration, and patch promptly (historical RCE advisories make currency critical)."
evidence:
  - id: "ev-001"
    claim: "Official JetBrains TeamCity site describes the commercial CI server and TeamCity Cloud; specific prices are not pinned here."
    source_url: "https://www.jetbrains.com/teamcity/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official TeamCity documentation covers build configurations, agents, Kotlin DSL, artifacts, VCS triggers, and deployment workflows."
    source_url: "https://www.jetbrains.com/help/teamcity/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2026.3 confirmed via Official JetBrains TeamCity documentation: \"What's New in TeamCity 2026.3\" / 'TeamCity On-Premises 2026.3 Help' is the current release documentation (download page is JS-driven and curl-invisible). (accessed…"
    source_url: https://www.jetbrains.com/teamcity/whatsnew/
    source_tier: tier1_official_primary
    version_scope: "2026.3"
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "Official TeamCity licensing policy documentation describes JetBrains licensing terms for the TeamCity CI server."
    source_url: "https://www.jetbrains.com/help/teamcity/licensing-policy.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:teamcity: pricing.tiers (source: https://www.jetbrains.com/teamcity/buy/).'
    source_url: https://www.jetbrains.com/teamcity/buy/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current version numbers, agent licensing prices, and Cloud limits change over time; check official JetBrains pages before budgeting."
spec:
  interface: "browser"
  install_methods: ["server installer/binary distribution", "Docker image", "TeamCity Cloud (hosted)"]
  primary_workflows: ["build configuration chains", "agent pool execution", "artifact publishing and deployment steps", "VCS-triggered and scheduled builds"]
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# TeamCity

## Overview
TeamCity is JetBrains' proprietary CI/CD server (also offered as hosted TeamCity Cloud): build configurations chain build/test/artifact/deploy steps across agent pools, triggered by VCS changes, schedules, or manually, with reporting, build statistics, and parameter/secret management. Server-side configuration can be kept in code via the Kotlin DSL (`settings.kts`). This entry records the spdx licence as unknown because the product is commercial closed-source.

## When to use
- You run many build configurations across agent pools and want JetBrains' VCS-triggered builds, gatekeepers, and artifact/deployer workflows.

## When to avoid
- You want a tiny YAML-only self-hosted CI or a free-tier hosted CI without per-agent licensing discussions.

## Installation and setup
Self-hosted installs run a TeamCity server plus at least one build agent (installer or Docker); hosted teams provision TeamCity Cloud and register agents. Agents need the Java runtime your pinned version requires:

```bash
docker run -d --name teamcity-server -p 8111:8111 jetbrains/teamcity-server
curl -s http://localhost:8111/ | head -c 200
```

## Configuration and usage
Prefer Kotlin DSL in version control over UI-only configuration so build chains are reviewable code:

```kotlin
object Build : BuildType({
    name = "Build"
    vcs { root(DslContext.settingsRoot) }
    steps { script { name = "Test"; scriptContent = "make test" } }
})
```

## Limitations and trade-offs
- Per-agent/user licensing and server administration are real costs versus free open-source CI options.
- UI-created configurations drift from code unless DSL-in-VCS discipline is enforced from day one.

## Security and trust
- A TeamCity server is a high-value target (past critical RCE advisories): patch continuously, restrict admin access, and segment agents.
- Scope VCS/registry/deployment credentials per configuration and use agent pools to isolate untrusted builds.

## Version notes
- TeamCity uses year-based versioning recorded here as `calver`; the exact latest stable release is not pinned — check JetBrains release notes before upgrading servers/agents.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official JetBrains TeamCity site describes the commercial CI server and TeamCity Cloud; specific prices are not pinned here. | jetbrains.com | 2026-12-11 |
| `ev-002` | Official TeamCity documentation covers build configurations, agents, Kotlin DSL, artifacts, VCS triggers, and deployment workflows. | jetbrains.com | 2026-12-11 |

**Unknowns:** Exact current version numbers, agent licensing prices, and Cloud limits change over time; check official JetBrains pages before budgeting.
