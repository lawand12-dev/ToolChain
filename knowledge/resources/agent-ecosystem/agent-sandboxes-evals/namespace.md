---
schema_version: "2.0.0"
id: tech:namespace
record_revision: 2
kind: cloud_service
name: Namespace
aliases: []
summary: "Cloud development infrastructure that runs builds, tests, and coding agents in full-VM Devboxes on Linux, macOS, and Windows compute."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [managed-saas, sandbox, coding-agent, ci-cd, containers]
maintainer:
  name: Namespace
  type: company
  url: https://namespace.so
external_ids: {}
links:
  official_site: https://namespace.so
  documentation: https://docs.namespace.so
  repository: https://github.com/namespacelabs/typescript-sdk
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free to start; Developer usage from $0.004/min and Business/Devbox Plus $250/mo shown on official Namespace pricing page."
  status: verified
  tiers:
    - name: Developer
      price_usd_month: null
      summary: Pay as you go; no monthly commitment. Includes on-demand compute, Docker builds, Devboxes, managed GitHub runners, cloud image building, and cross-invocation caching.
    - name: Team
      price_usd_month: 100
      summary: $100 per month; includes 100,000 unit minutes shared across CI and remote builds, 1,000 Docker builds, and increased concurrency; Devboxes are pay as you go and billed separately.
    - name: Business
      price_usd_month: 250
      summary: $250 per month; includes 250,000 unit minutes shared across CI and remote builds, 2,500 Docker builds, high concurrency, and very large jobs and builds; Devboxes are pay as you go and billed separately.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes compute, Docker builds, Devboxes, audit log export, enterprise SSO, custom log and metric sinks, and very high build concurrency.
    - name: Devbox Plus
      price_usd_month: 250
      summary: $250 per month; includes 50,000 Devbox Minutes, Linux/macOS/Windows, and 400GB-month storage; other usage is pay as you go.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted Namespace Devbox/build infrastructure; exact pricing, compute limits, and regions were not pinned here."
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
  - statement: Your coding agents or builds need full-VM cloud devboxes with your dependencies instead of minimal code-execution sandboxes.
    evidence_ids: ["ev-002"]
  - statement: You want Namespace to run Devboxes, Bazel builds, or GitHub Actions workflows in the cloud.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You only need short-lived isolated code execution for untrusted snippets, where a sandbox SDK fits better.
    evidence_ids: ["ev-002"]
  - statement: Workloads must run on infrastructure you operate; Namespace Devboxes are vendor-hosted.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Full VMs give agents a real dev machine, at the cost of vendor-hosted compute pricing and Namespace-specific tooling (devbox CLI).
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both run agent code in the cloud; Namespace gives full-VM Devboxes for builds and coding agents, E2B gives microVM code-execution sandboxes.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:blaxel"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both run agent code in cloud machines; Namespace gives full-VM Devboxes for builds and coding agents, Blaxel emphasises resumable microVM sandboxes."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:daytona"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both run agent workloads in cloud machines; Namespace gives full-VM Devboxes, Daytona focuses on full development environments and agent sandboxes."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [namespace_login, outbound_https]
  trust_notes: "Devboxes execute your code and agent commands in vendor VMs; keep secrets scoped per devbox, avoid production credentials, and export work before teardown."
evidence:
- id: ev-001
  claim: Official Namespace site describes Devboxes as full VMs for cloud coding agents with dependencies installed.
  source_url: https://namespace.so/devbox
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Namespace documentation describes running builds, tests, and coding agents on Linux, macOS, and Windows compute via Devboxes and the devbox CLI.
  source_url: https://docs.namespace.so
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Free to start; Developer usage from $0.004/min and Business/Devbox Plus $250/mo shown on official Namespace pricing page. (accessed 2026-12-12)."
  source_url: https://namespace.so/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  service_model: paas
  self_hostable: false
  api_styles: [cli, rest_http, sdk]
  auth_methods: [oauth2, api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Namespace

## Overview
Namespace is cloud development infrastructure that runs builds, tests, and coding agents on full virtual machines rather than lightweight code-execution sandboxes. Its Devbox product gives each agent or developer a cloud VM with dependencies installed, across Linux, macOS, and Windows compute, driven by the `devbox` CLI and integrations such as GitHub Actions and MCP.

This record pins the hosted Namespace service at namespace.so. Programmatic microVM sandboxes such as E2B are a different shape: snippet execution versus a full dev machine.

## When to use
- Your coding agents or builds need full-VM cloud devboxes with your dependencies instead of minimal code-execution sandboxes.
- You want Namespace to run Devboxes, Bazel builds, or GitHub Actions workflows in the cloud.

## When to avoid
- You only need short-lived isolated code execution for untrusted snippets, where a sandbox SDK fits better.
- Workloads must run on infrastructure you operate; Namespace Devboxes are vendor-hosted.

## Installation and setup
Install the devbox CLI, log in, and create a Devbox per the official docs:

```bash
brew install namespacelabs/devbox/cli
devbox login
devbox create --name my-devbox
devbox ssh my-devbox
```

## Configuration and usage
Provision a Devbox sized for the task, connect your coding agent inside it, and export artifacts before the Devbox is torn down:

```text
devbox create --name my-devbox  # then run coding agents/builds inside the Devbox per official docs
```

## Limitations and trade-offs
- Vendor-hosted compute: pricing, limits, and regions were not pinned here, and self-hosting is not claimed.
- Full VMs cost more and start slower than ephemeral microVM sandboxes sized for single snippets.

## Security and trust
- Devboxes execute your code and agent commands in vendor VMs; keep secrets scoped per devbox, avoid production credentials, and export work before teardown.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Namespace site describes Devboxes as full VMs for cloud coding | Official primary source | 2026-12-11 |
| `ev-002` | Official Namespace documentation describes running builds, tests, and | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
