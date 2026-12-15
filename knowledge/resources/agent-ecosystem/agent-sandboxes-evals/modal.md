---
schema_version: 2.0.0
id: tech:modal
record_revision: 2
kind: cloud_service
name: Modal
aliases: []
summary: Serverless cloud platform and Python SDK for running containers, GPUs, endpoints, and isolated Modal Sandboxes for untrusted agent-generated code.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- serverless
- managed-saas
- api-first
- python
- sandbox
- containers
- gpu-inference
- coding-agent
maintainer:
  name: Modal Labs
  type: company
  url: https://modal.com
external_ids: {}
links:
  official_site: https://modal.com
  documentation: https://modal.com/docs/guide/intro
  repository: https://github.com/modal-labs/modal-client
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: Hosted serverless/GPU compute is usage-billed by Modal; exact rates were not pinned here.
  status: unknown
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: $0 + compute per month; $30/month free compute credits, 3 workspace seats, 250 containers, 10 GPU concurrency, and 1 TiB/month free network egress.
    - name: Team
      price_usd_month: 250
      summary: $250 + compute per month; $100/month free compute credits, unlimited seats, 10,000 containers, 50 GPU concurrency, and 10 TiB/month free network egress.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; volume-based discounts, unlimited seats, higher GPU concurrency, and 100 TiB/month free network egress.
platforms:
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Serverless cloud platform; Modal Sandboxes are its isolated code-execution surface for agents.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: Your agents need isolated cloud code execution (Modal Sandboxes) without managing servers.
    evidence_ids: ["ev-002"]
  - statement: Your workloads need on-demand containers/GPUs via a Python-first serverless platform.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need to self-host the compute platform (Modal is a managed cloud service).
    evidence_ids: ["ev-002"]
  - statement: You only need a simple stateful notebook-style interpreter with no deployment/scaling needs.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Python-first deployment model and usage billing must be verified against current pricing before committing.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:e2b
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both run untrusted agent code in isolation; Modal Sandboxes sit inside a broader serverless/GPU platform, E2B focuses on Firecracker code-interpreter sandboxes.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:langgraph
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Modal documents a coding-agent example combining Modal Sandboxes with LangGraph.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: "tech:fly-machines"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Fly Machines provide general-purpose lightweight VMs via API while Modal Sandboxes sit inside a serverless and GPU platform for agent code."
  status: "conditional"
  evidence_ids: ["ev-003"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["modal_token_credentials", "outbound_https"]
  trust_notes: 'Sandboxes run untrusted code: keep Modal tokens and any in-sandbox secrets scoped/short-lived, set timeouts, and terminate sandboxes explicitly.'
evidence:
- id: ev-001
  claim: 'Official Modal intro docs: pip install modal, then modal setup to authenticate, then run jobs; Python SDK on PyPI.'
  source_url: https://modal.com/docs/guide/intro
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Modal docs include Sandboxes (run commands, scale, persistence, snapshots, networking, security/isolation) and a LangGraph coding-agent example.
  source_url: https://modal.com/docs/guide/sandbox
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official Fly.io Machines documentation describes Machines as lightweight VMs for applications and workloads."
  source_url: "https://docs.fly.io/machines/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact Modal pricing, sandbox limits, regions, and GPU availability were not pinned here.
- Service license/terms for the hosted platform were not verified from a LICENSE file; recorded as Proprietary/unknown.
spec:
  service_model: serverless
  self_hostable: false
  api_styles: ["python_sdk", "cli"]
  auth_methods: ["api_token"]
---

# Modal

## Overview
Modal is a serverless cloud platform for running Python-defined containers, functions, web endpoints, and GPU workloads without managing servers. For agent workloads, Modal Sandboxes provide isolated environments for running commands and untrusted code, alongside snapshots, persistence, networking controls, and security/isolation features documented by Modal.

## When to use
- Coding agents that need isolated cloud execution via Modal Sandboxes.
- Python workloads that want serverless containers/GPUs on demand.

## When to avoid
- Self-hosted compute requirements (Modal is managed cloud only).
- Minimal notebook-only execution where a dedicated code-interpreter sandbox is simpler.

## Installation and setup
Install the Python package and authenticate:

```bash
pip install modal
modal setup
```

## Configuration and usage
Define/run workloads in Python; for agents, create a Modal Sandbox, execute commands/code inside it, stream output, and terminate it when done. Keep tokens in Modal's credential flow (`modal setup`), never in committed code.

```text
import modal
sandbox = modal.Sandbox.create()
result = sandbox.exec("bash", "-c", "echo hello")
print(result.stdout.read())
sandbox.terminate()
```

## Limitations and trade-offs
- Usage-based GPU/container billing: an idle-waiting agent loop can still accrue sandbox/function costs if lifetimes are unmanaged.
- Python-first platform model is a commitment versus polyglot sandbox SDKs.

## Security and trust
- Credentials: Modal token credentials from `modal setup`; keep them out of sandboxes running untrusted code.
- Set explicit timeouts/termination for every sandbox; leaked sandboxes accrue charges.
- Restrict sandbox egress/secrets per Modal networking guidance when executing generated code.

## Version notes
Recorded as `unversioned` with no `latest_stable`: Modal is a continuously deployed hosted platform and no exact stable release was pinned here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | pip install modal + modal setup getting started | modal.com/docs/guide/intro | 2026-12-11 |
| `ev-002` | Modal Sandboxes docs: commands, isolation, snapshots, networking | modal.com/docs/guide/sandbox | 2026-12-11 |

**Unknowns:** Exact pricing, limits, regions, and GPU terms were not pinned here.
