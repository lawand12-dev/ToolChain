---
schema_version: 2.0.0
id: tech:daytona
record_revision: 2
kind: cloud_service
name: Daytona
aliases: []
summary: Managed cloud sandbox service and SDKs for running AI-generated code in isolated stateful environments with terminals, filesystems, and previews.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- sandbox
- managed-saas
- api-first
- coding-agent
- containers
- python
- typescript
maintainer:
  name: Daytona
  type: company
  url: https://www.daytona.io
external_ids: {}
links:
  official_site: https://www.daytona.io
  documentation: https://www.daytona.io/docs/en/
  repository: https://github.com/daytonaio/daytona
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Build for free, pay as you scale: compute from $0.0504/vCPU/h and memory $0.0162/GiB/h on official pricing page, with first 5 GiB storage free per page note."
  status: verified
  tiers:
    - name: Usage
      price_usd_month: null
      summary: 'Pay-as-you-go per second: compute $0.0504/vCPU/hr, memory $0.0162/GiB/hr, storage $0.000108/GiB/hr; preemptible GPUs e.g. B300 $5.17/h, H100 $2.47/h.'
platforms:
- cloud
languages:
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Managed cloud sandbox platform; the older daytonaio/daytona open-source dev-environment repository is archived and is not this cloud service.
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
  - statement: Your agents execute untrusted generated code and need isolated cloud sandboxes with filesystem/terminal access via SDKs.
    evidence_ids: ["ev-002"]
  - statement: You need stateful sandbox environments (files, processes, previews) rather than one-off function invocations.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need to self-host the sandbox infrastructure (not verified for the current Daytona cloud service).
    evidence_ids: ["ev-002"]
  - statement: You only need trusted first-party code execution where plain containers/functions are cheaper.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Cloud-service terms, pricing, and sandbox limits are vendor-controlled and were not pinned here.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide cloud sandboxes for agent-generated code; Daytona focuses on full development environments, E2B on Firecracker code-interpreter sandboxes.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: "tech:namespace"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both run agent workloads in cloud machines; Daytona focuses on full development environments, Namespace gives full-VM Devboxes for builds and coding agents."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:blaxel"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide cloud sandboxes for agent code; Daytona focuses on full development environments, Blaxel emphasises resumable microVM sandboxes."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["daytona_api_key", "outbound_https"]
  trust_notes: 'Treat sandbox contents as untrusted: never put long-lived production secrets in a sandbox, set timeouts, and export artifacts before teardown.'
evidence:
- id: ev-001
  claim: Official Daytona docs show Python/TypeScript SDK installs (pip install "daytona[v0-sdk]>=2,<3"; npm install @daytona/sdk@2) and sandbox creation/code_run.
  source_url: https://www.daytona.io/docs/en/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Daytona site describes secure, elastic infrastructure for running AI-generated code in sandboxes.
  source_url: https://www.daytona.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: Build for free, pay as you scale: compute from $0.0504/vCPU/h and memory $0.0162/GiB/h on official pricing page, with first 5 GiB storage free per page note. (accessed 2026-12-12)."
  source_url: https://www.daytona.io/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact Daytona pricing, sandbox limits, regions, and self-hosting terms for the current cloud service were not pinned here.
- License for the hosted sandbox service/SDKs was not verified from a LICENSE file; recorded as Proprietary/unknown.
spec:
  service_model: iaas
  self_hostable: false
  api_styles: ["rest_http", "python_sdk", "typescript_sdk"]
  auth_methods: ["api_key"]
---

# Daytona

## Overview
Daytona is a managed cloud sandbox service for running AI-generated code. Its SDKs (Python, TypeScript, Go, Ruby, Java per official docs) create sandboxes with terminals, filesystems, and process execution, so coding agents can run commands and code in isolated, stateful cloud environments instead of on a developer machine.

## When to use
- Coding/data agents that execute untrusted code in isolated cloud sandboxes.
- Workflows needing persistent sandbox state: files, running processes, and previewable services.

## When to avoid
- Self-hosted-only requirements (current cloud service terms not verified as self-hostable).
- Trusted batch code where ordinary containers/functions suffice and cost less.

## Installation and setup
Install an SDK and authenticate with a Daytona API key from DaytonaConfig:

```bash
pip install "daytona[v0-sdk]>=2,<3"
```

## Configuration and usage
Create a sandbox, run a command/code in it, and fetch files/results over the SDK. TypeScript equivalent: `npm install @daytona/sdk@2`. Set timeouts and export artifacts before sandbox teardown.

```text
from daytona import Daytona, DaytonaConfig
daytona = Daytona(DaytonaConfig(api_key="YOUR_API_KEY"))
sandbox = daytona.v0.create()
response = sandbox.process.code_run('print("Hello World")')
print(response.result)
```

## Limitations and trade-offs
- Vendor-controlled pricing/limits/regions were not pinned here; verify current terms before committing workloads.
- Stateful environments persist only per sandbox lifecycle/retention settings; export needed artifacts.

## Security and trust
- Credentials: Daytona API key (keep in env/secret storage; scope/rotate like other cloud keys).
- Never inject long-lived production secrets into a sandbox running untrusted code; restrict egress where possible.
- Track current terms/limits at daytona.io/docs rather than assuming self-hosting from the archived old OSS repo.

## Version notes
Recorded as `unversioned` with no `latest_stable`: this is a hosted service, and SDK major versions (for example daytona v0-sdk 2.x in docs) change independently of a pinned stable release here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SDK installs and sandbox create/code_run examples | daytona.io/docs/en | 2026-12-11 |
| `ev-002` | Secure elastic infrastructure for AI-generated code | daytona.io | 2026-12-11 |

**Unknowns:** Pricing, limits, regions, self-hosting, and exact service license were not pinned here.
