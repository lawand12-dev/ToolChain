---
schema_version: "2.0.0"
id: tech:runloop
record_revision: 2
kind: cloud_service
name: Runloop
aliases: []
summary: Cloud service and APIs for creating isolated sandboxes where AI agents can run code, browse, and use developer tools with managed environments.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- sandbox
- managed-saas
- api-first
- coding-agent
- containers
maintainer:
  name: Runloop
  type: company
  url: https://runloop.ai
external_ids: {}
links:
  official_site: https://runloop.ai
  documentation: https://docs.runloop.ai
  repository: https://github.com/runloopai/api-client-python
  changelog: https://docs.runloop.ai/changelog
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: "usage_based"
  summary: "Pay only for what you use with usage-based compute billing on all plans; rates shown include $0.108/CPU-hr and $0.0252/GB-hr, per official Runloop pricing page."
  status: verified
  tiers:
    - name: Basic
      price_usd_month: 0
      summary: Free plan plus usage-based compute; includes 100 GB free storage, devboxes and blueprints, snapshots, and email support.
    - name: Pro
      price_usd_month: 250
      summary: $250/month plus usage; includes 1 TB free storage, suspend and resume, repo connections, beta feature access, and Slack support.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes reinforcement fine-tuning, priority support, VPC deployment, and custom free storage.
platforms:
- cloud
languages:
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Managed cloud sandbox platform for agents; exact pricing/limits not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
  - statement: Your agents need managed cloud sandboxes for code execution and developer tools via API/SDKs.
    evidence_ids:
    - ev-002
  - statement: You want sandbox environments purpose-built for agents (code, shell, browser/devtools) without operating infrastructure.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need to self-host sandbox infrastructure; Runloop is a managed cloud service.
    evidence_ids:
    - ev-002
  - statement: You only execute trusted first-party code where plain containers/functions are cheaper.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Vendor-controlled pricing, limits, and sandbox capabilities were not pinned here; verify current Runloop docs/terms.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud sandboxes for agent-generated code; Runloop emphasizes full agent dev environments.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:daytona
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide SDK-driven cloud sandboxes for agents; offerings differ in environment/tooling focus.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:freestyle"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide managed cloud sandboxes for AI agents, Runloop through sandbox APIs and Freestyle through full Linux VMs."
  status: "verified"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - runloop_api_key
  - outbound_https
  trust_notes: 'Treat sandbox contents as untrusted: no long-lived production secrets in sandboxes, scope/rotate API keys, set timeouts, export artifacts before teardown.'
evidence:
- id: ev-001
  claim: Official Runloop site/docs describe cloud sandboxes/APIs for AI agents to run code and developer tools in isolated environments.
  source_url: https://runloop.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Runloop documentation describes creating sandboxes and using their APIs/SDKs for agent code execution environments.
  source_url: https://docs.runloop.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Pay only for what you use with usage-based compute billing on all plans; rates shown include $0.108/CPU-hr and $0.0252/GB-hr, per official Runloop pricing page. (accessed 2026-12-12)."
  source_url: https://runloop.ai/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact Runloop pricing, sandbox limits, regions, and retention terms were not pinned here.
- Exact SDK package names/versions were not pinned beyond official docs at verification time.
spec:
  service_model: paas
  self_hostable: false
  api_styles:
  - rest_http
  - python_sdk
  - typescript_sdk
  auth_methods:
  - api_key
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Runloop

## Overview
Runloop is a managed cloud sandbox service/API purpose-built for AI agents. It provides isolated environments where agents can run code, use shells and developer tools, and operate browsers/tools without exposing a developer machine.

## When to use
- Your agents need managed cloud sandboxes for code execution and developer tools via API/SDKs.
- You want sandbox environments purpose-built for agents (code, shell, browser/devtools) without operating infrastructure.

## When to avoid
- You need to self-host sandbox infrastructure; Runloop is a managed cloud service.
- You only execute trusted first-party code where plain containers/functions are cheaper.

## Installation and setup
Install the official Runloop SDK for your language per docs.runloop.ai and authenticate with an API key from environment config.

## Configuration and usage
Create a sandbox via API/SDK, run code/commands/tools inside it, and tear it down when done. Keep the API key in env/secret storage.

```text
API key from Runloop dashboard -> environment variable (never commit)
```

## Limitations and trade-offs
- Managed-service pricing, limits, and retention were not pinned here; verify current terms before committing workloads.

## Security and trust
- Treat sandbox contents as untrusted: no long-lived production secrets in sandboxes, scope/rotate API keys, set timeouts, export artifacts before teardown.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Runloop site/docs describe cloud sandboxes/APIs for AI agents to run co | Official primary source | 2026-12-11 |
| `ev-002` | Official Runloop documentation describes creating sandboxes and using their APIs | Official docs/site | 2026-12-11 |

**Unknowns:** Exact Runloop pricing, sandbox limits, regions, and retention terms were not pinned here.
