---
schema_version: "2.0.0"
id: tech:codespaces
record_revision: 2
kind: cloud_service
name: GitHub Codespaces
aliases: []
summary: "GitHub-hosted cloud development environments that give developers and coding agents VS Code-based workspaces with repositories and dev containers preconfigured."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [managed-saas, sandbox, coding-agent, editor, containers]
maintainer:
  name: GitHub
  type: company
  url: https://github.com
external_ids: {}
links:
  official_site: https://github.com/features/codespaces
  documentation: https://docs.github.com/en/codespaces
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free for individual use up to 60 hours/month (120 core hours on 2-core, 15 GB storage in free plan); pay-as-you-go after that, per official GitHub Codespaces page."
  status: verified
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; unlimited public/private repositories, 2,000 CI/CD minutes/month, and 500MB of Packages storage.
    - name: Team
      price_usd_month: 4
      summary: $4 per user/month; 3,000 CI/CD minutes/month and 2GB of Packages storage.
    - name: Enterprise
      price_usd_month: 21
      summary: $21 per user/month; 50,000 CI/CD minutes/month and 50GB of Packages storage.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted GitHub Codespaces service; exact pricing, included hours/storage, and machine limits were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your developers or coding agents need a ready-to-code VS Code workspace in the cloud for a GitHub repository.
    evidence_ids: ["ev-002"]
  - statement: You want dev-container configuration from the repository to define the agent/dev environment reproducibly.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need a programmatic sandbox API for ephemeral untrusted code execution rather than an interactive dev environment.
    evidence_ids: ["ev-002"]
  - statement: Repositories or workloads cannot live in GitHub-hosted environments under your organisation's policy.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Instant cloud IDE workspaces with GitHub integration, at the cost of GitHub-hosted compute billing and IDE-shaped lifecycle.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:gitpod
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud dev environments; Codespaces is GitHub-hosted and VS Code-oriented, Gitpod is a vendor-independent cloud IDE service.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:vscode"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "GitHub Codespaces provides a VS Code editing experience hosted in cloud development environments."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:daytona"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud development environments; Codespaces is GitHub-hosted and VS Code-oriented, Daytona focuses on full development environments and agent sandboxes."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [github_account, outbound_https]
  trust_notes: "Codespaces run repository code and agent commands with your GitHub access; use scoped permissions, review devcontainer setup, and avoid production secrets in environments."
evidence:
- id: ev-001
  claim: Official GitHub Codespaces page describes cloud development environments for coding in VS Code from the browser or locally.
  source_url: https://github.com/features/codespaces
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official GitHub Codespaces documentation describes creating codespaces from repositories, dev container configuration, and managing machine types and storage.
  source_url: https://docs.github.com/en/codespaces
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free for individual use up to 60 hours/month (120 core hours on 2-core, 15 GB storage in free plan); pay-as-you-go after that, per official GitHub Codespaces page. (accessed 2026-12-12)."
  source_url: https://github.com/features/codespaces
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  service_model: paas
  self_hostable: false
  api_styles: [rest_http, cli]
  auth_methods: [oauth2, bearer_token]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# GitHub Codespaces

## Overview
GitHub Codespaces are GitHub-hosted cloud development environments. A codespace is a VS Code-based workspace in the cloud, built from your repository and its dev container configuration, that developers and coding agents can use without setting up a local machine first.

This record pins the hosted Codespaces service. Programmatic sandbox APIs for executing untrusted agent code, such as E2B, are a different shape from an interactive IDE environment.

## When to use
- Your developers or coding agents need a ready-to-code VS Code workspace in the cloud for a GitHub repository.
- You want dev-container configuration from the repository to define the agent/dev environment reproducibly.

## When to avoid
- You need a programmatic sandbox API for ephemeral untrusted code execution rather than an interactive dev environment.
- Repositories or workloads cannot live in GitHub-hosted environments under your organisation's policy.

## Installation and setup
No local server to run: create a codespace for a repository from GitHub (web UI, VS Code, or CLI) and let GitHub build its dev container:

```bash
gh codespace create  # or create from github.com / VS Code per official docs
```

## Configuration and usage
Define the environment in the repository's dev container configuration, choose a machine type, and commit work back through normal GitHub workflows:

```text
.devcontainer/devcontainer.json  # repository-defined codespace environment per official docs
```

## Limitations and trade-offs
- GitHub-hosted compute is billed by usage beyond included amounts; exact pricing and limits were not pinned here.
- IDE-shaped lifecycle suits interactive/agent dev work, not high-churn ephemeral snippet execution.

## Security and trust
- Codespaces run repository code and agent commands with your GitHub access; use scoped permissions, review devcontainer setup, and avoid production secrets in environments.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official GitHub Codespaces page describes cloud development environmen | Official primary source | 2026-12-11 |
| `ev-002` | Official GitHub Codespaces documentation describes creating codespaces | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
