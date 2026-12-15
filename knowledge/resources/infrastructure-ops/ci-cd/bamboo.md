---
schema_version: "2.0.0"
id: "tech:bamboo"
record_revision: 2
kind: "developer_tool"
name: "Bamboo"
aliases: ["Atlassian Bamboo"]
summary: "Atlassian's self-hosted CI server building release pipelines from plans, stages, and jobs with Git-based triggers, artifact sharing, and deployment projects for Jira-centric teams."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["ci-cd", "self-hosted", "git", "workflows"]
maintainer:
  name: "Atlassian"
  type: "company"
  url: "https://www.atlassian.com"
links:
  official_site: "https://www.atlassian.com/software/bamboo"
  documentation: "https://confluence.atlassian.com/bamboo/"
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
  summary: "Proprietary commercial server licence (per-user/agent, Server/Data Center models) sold by Atlassian; current prices belong on official Atlassian pages."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Data Center
      price_usd_month: null
      summary: Annual term license + maintenance; unlimited jobs. Pricing is based on agents rather than users.
    - name: Small teams
      price_usd_month: null
      summary: Up to 10 jobs; unlimited local agents and no remote agents. Pricing is based on agents rather than users.
    - name: Growing teams
      price_usd_month: null
      summary: Unlimited jobs and unlimited local agents. Pricing is based on agents rather than users.
platforms: ["linux", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Bamboo is a self-hosted Server/Data Center product (no SaaS equivalent); check Atlassian lifecycle/EOL notices before new deployments."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "13.0"
  lts: null
  tracked_majors: [{"major": "13", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Your organisation is Atlassian-centric (Jira/Bitbucket/Confluence) and wants plans/stages/jobs CI bound into that workflow on your own servers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a hosted Cloud CI, YAML-first ephemeral pipelines, or open-source self-hosted CI without Atlassian licensing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Atlassian integrations and mature plan/agent model, traded against commercial licensing, server upkeep, and a slower-moving roadmap."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:jenkins"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Vendor-supported self-hosted CI alternative to Jenkins, especially inside Atlassian estates."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted, server-based alternative to hosted GitHub Actions runners for organisations standardised on Atlassian tooling."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:circleci"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bamboo and CircleCI both provide continuous integration pipelines; Bamboo is self-hosted while CircleCI is primarily hosted."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["vcs_credentials", "agent_access", "artifact_repository_credentials"]
  trust_notes: "Bamboo servers/agents run arbitrary build scripts with repository and deployment credentials: isolate agents, scope variables/secrets per plan, and keep the server patched per Atlassian advisories."
evidence:
  - id: "ev-001"
    claim: "Official Atlassian Bamboo site describes the self-hosted CI server; specific current licence prices are not pinned here."
    source_url: "https://www.atlassian.com/software/bamboo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Bamboo documentation covers plans, stages, jobs, agents, artifacts, deployments, and Bamboo Specs (bamboo.yaml)."
    source_url: "https://confluence.atlassian.com/bamboo/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 13.0 confirmed via Official Atlassian Bamboo release notes page is headed 'Bamboo Data Center 13.0' and lists 13.0 ahead of 12.1/12.0/11.0 as the newest release line (no higher line listed). (accessed 2026-12-12)."
    source_url: https://confluence.atlassian.com/bamboo/bamboo-release-notes-289276813.html
    source_tier: tier1_official_primary
    version_scope: "13.0"
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "Official Atlassian Bamboo page describes Bamboo as a self-hosted continuous integration and deployment server."
    source_url: "https://www.atlassian.com/software/bamboo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:bamboo: pricing.tiers (source: https://www.atlassian.com/software/bamboo/pricing).'
    source_url: https://www.atlassian.com/software/bamboo/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Current Bamboo release numbers, Server versus Data Center lifecycle dates, and licence prices are not pinned here; check Atlassian lifecycle pages."
spec:
  interface: "browser"
  install_methods: ["server installer (tarball/MSI)", "Docker image", "Data Center deployment"]
  primary_workflows: ["plan/stage/job pipelines", "Git-triggered builds", "artifact sharing between jobs", "deployment projects/environments"]
  config_files: ["bamboo.yaml (Bamboo Specs)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Bamboo

## Overview
Bamboo is Atlassian's proprietary, self-hosted CI server: `Plans` compose `Stages` of parallel `Jobs` running on agents, triggered by Git (especially Bitbucket) changes, schedules, or manual runs, with artifact sharing between jobs and first-class `Deployment projects` for release promotion. Configurations can live in code as Bamboo Specs (`bamboo.yaml`) instead of only in the UI. There is no Bamboo SaaS; it is Server/Data Center software you operate.

## When to use
- Your organisation is Atlassian-centric (Jira/Bitbucket/Confluence) and wants plans/stages/jobs CI bound into that workflow on your own servers.

## When to avoid
- You want a hosted Cloud CI, YAML-first ephemeral pipelines, or open-source self-hosted CI without Atlassian licensing.

## Installation and setup
Install the Bamboo server (installer or Docker) with its database, then start a local/remote agent and connect a repository:

```bash
docker run -d --name bamboo -p 8085:8085 atlassian/bamboo-server
curl -s http://localhost:8085/ | head -c 200
```

## Configuration and usage
Prefer Bamboo Specs in the repository for reviewable pipelines, with variables/secrets scoped per plan:

```yaml
version: 2
plan:
  project-key: PROJ
  key: BUILD
  name: Build and test
stages:
  - Build:
      jobs:
        - Test:
            tasks:
              - script:
                  finished-action: disable
                  inline: |
                    set -e
                    make test
```

## Limitations and trade-offs
- Server upkeep (database, agents, upgrades, backups) is yours, and the product cadence is slower than cloud-native CIs.
- Deep value appears mainly inside Atlassian estates; outside Jira/Bitbucket the integrations add little.

## Security and trust
- Agents execute plan scripts with VCS and deployment credentials: isolate agents by trust level and scope secrets per plan/environment.
- Track Atlassian security advisories and patch windows; an internet-facing Bamboo server is a prime initial-access target.

## Version notes
- Bamboo uses `major_minor` releases here; the exact latest stable release and lifecycle dates are not pinned — check Atlassian lifecycle/EOL notices before new installs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Atlassian Bamboo site describes the self-hosted CI server; specific current licence prices are not pinned here. | atlassian.com | 2026-12-11 |
| `ev-002` | Official Bamboo documentation covers plans, stages, jobs, agents, artifacts, deployments, and Bamboo Specs (bamboo.yaml). | confluence.atlassian.com | 2026-12-11 |

**Unknowns:** Current Bamboo release numbers, Server versus Data Center lifecycle dates, and licence prices are not pinned here; check Atlassian lifecycle pages.
