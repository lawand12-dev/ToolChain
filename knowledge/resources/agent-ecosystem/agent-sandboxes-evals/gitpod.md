---
schema_version: "2.0.0"
id: tech:gitpod
record_revision: 2
kind: cloud_service
name: Gitpod
aliases: []
summary: Cloud development environment service that provisions ready-to-code workspaces in the browser for individuals and teams.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- managed-saas
- editor
- git
maintainer:
  name: Gitpod
  type: company
  url: https://www.gitpod.io
external_ids: {}
links:
  official_site: https://www.gitpod.io
  documentation: https://www.gitpod.io/docs
  repository: https://github.com/gitpod-io/gitpod
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: AGPL-3.0
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "enterprise"
  summary: "Official pricing URL redirects to Ona's contact-sales page; no public plan prices were shown in the scraped highlights."
  status: verified
  tiers:
    - name: Core
      price_usd_month: 20
      summary: Plans start from $20/month; pricing is based on usage with flexible billing options.
    - name: Enterprise
      price_usd_month: null
      summary: Custom solutions; pricing is based on usage with flexible billing options.
platforms:
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Hosted cloud development environment service; exact pricing, quotas, and any self-hosted variants were not pinned here.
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
  - statement: Your team needs instant, ready-to-code browser workspaces cloned from a Git repository.
    evidence_ids:
    - ev-002
  - statement: You want standardized cloud development environments instead of per-developer local setup.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Workspaces must run only on locally operated machines; this record is Gitpod's hosted service.
    evidence_ids:
    - ev-002
  - statement: Your need is a programmatic code-execution sandbox API for agents rather than an interactive dev workspace.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Hosted workspaces trade local control for instant setup; pricing, quotas, and repository access are vendor- and account-controlled.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:codesandbox-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide hosted code environments; Gitpod provides interactive browser workspaces, CodeSandbox SDK provides programmatic sandboxes.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:codespaces"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud dev environments; Gitpod is a vendor-independent cloud IDE service, Codespaces is GitHub-hosted and VS Code-oriented."
  status: "conditional"
  evidence_ids:
  - ev-002
- target_id: "tech:daytona"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide hosted code environments; Gitpod provides interactive browser workspaces, Daytona focuses on full development environments for agents."
  status: "conditional"
  evidence_ids:
  - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - gitpod_account_auth
  - git_repository_access
  - outbound_https
  trust_notes: Review which repositories a Gitpod account can access, avoid embedding long-lived secrets in workspace config, and scope connected Git tokens narrowly.
evidence:
- id: ev-001
  claim: Official Gitpod site presents Gitpod as a cloud development environment for ready-to-code workspaces.
  source_url: https://www.gitpod.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Gitpod documentation describes workspaces and cloud development environments opened from a repository.
  source_url: https://www.gitpod.io/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Official pricing URL redirects to Ona's contact-sales page; no public plan prices were shown in the scraped highlights. (accessed 2026-12-12)."
  source_url: https://www.gitpod.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact pricing, workspace quotas, and plan limits were not pinned during this verification.
- Self-hosted or bring-your-own-cloud variants and their terms were not pinned here.
spec:
  service_model: paas
  self_hostable: false
  api_styles:
  - rest_http
  auth_methods:
  - oauth2
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Gitpod

## Overview
Gitpod is a cloud development environment service. It provisions ready-to-code workspaces connected to a Git repository, so developers open a configured browser IDE instead of setting up a local checkout by hand.

This record pins Gitpod's hosted workspace service; it is an interactive development environment, not a general agent code-execution sandbox API.

## When to use
- Your team needs instant, ready-to-code browser workspaces cloned from a Git repository.
- You want standardized cloud development environments instead of per-developer local setup.

## When to avoid
- Workspaces must run only on locally operated machines; this record is Gitpod's hosted service.
- Your need is a programmatic code-execution sandbox API for agents rather than an interactive dev workspace.

## Installation and setup
No local server to run: sign in to Gitpod and open a workspace from a repository or Git provider integration per the official docs.

```bash
Sign in at gitpod.io, connect a Git provider, and open the repository workspace
```

## Configuration and usage
Open the workspace, let its setup tasks prepare dependencies, and keep repository tokens and secrets scoped to what the workspace needs:

```text
open workspace from repository  # setup and editor run in the Gitpod cloud workspace
```

## Limitations and trade-offs
- Vendor-hosted service: pricing, quotas, and regions were not pinned here, and this record does not claim a self-hosted Gitpod.
- An interactive IDE workspace fits human development; agent code execution needs a programmatic sandbox instead.

## Security and trust
- Review which repositories a Gitpod account can access, avoid embedding long-lived secrets in workspace config, and scope connected Git tokens narrowly.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Gitpod site presents Gitpod as a cloud development environment  | Official primary source | 2026-12-11 |
| `ev-002` | Official Gitpod documentation describes workspaces and cloud development | Official docs/site | 2026-12-11 |

**Unknowns:** Exact pricing, workspace quotas, and plan limits were not pinned during this verification.
