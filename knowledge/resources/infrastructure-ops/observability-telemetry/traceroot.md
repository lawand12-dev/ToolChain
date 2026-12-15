---
schema_version: "2.0.0"
id: "tech:traceroot"
record_revision: 3
kind: "cloud_service"
name: "traceroot"
aliases: ["TraceRoot", "traceroot-ai"]
summary: "Open-source AI-agent debugging and observability platform that traces runs, detects production failures, clusters signals, and verifies fixes with evals."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "managed-saas", "free-tier", "observability", "debugging", "evaluation", "y-combinator"]
maintainer:
  name: "TraceRoot AI"
  type: "company"
  url: "https://traceroot.ai"
external_ids:
  github_repo: "traceroot-ai/traceroot"
links:
  official_site: "https://traceroot.ai"
  documentation: "https://traceroot.ai/docs/getting-started/introduction"
  repository: "https://github.com/traceroot-ai/traceroot"
  changelog: "https://github.com/traceroot-ai/traceroot/releases"
  pricing: "https://traceroot.ai/pricing"
  security_advisories: "https://traceroot.ai/security"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Freemium cloud with open-source self-hosting: free, starter, and pro plans by events/seats/retention, BYOK or hosted models, enterprise custom."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month, 2 seats, 50k events/month included, 15-day retention, 100 detector runs/month, Slack alerts, BYOK or hosted LLM."
    - name: "Starter"
      price_usd_month: 30
      summary: "$30/month, unlimited seats, 150k events/month included then $4 per 50k over, 30-day retention, unlimited detector runs."
    - name: "Pro"
      price_usd_month: 200
      summary: "$200/month, everything in Starter, 90-day retention, higher rate limits, SOC 2 report and HIPAA BAA, Slack support."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing: everything in Pro, custom retention, SLA support."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: ["Python", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-core platform: Apache-2.0 outside ee/ directories (Enterprise License); hosted cloud rolls separately from repo releases."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.3.16"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-08-08"
    - major: '1'
      status: current
      released_at: "2026-09-16"
fit:
  use_when:
    - statement: "Production agents fail silently and you need traces, LLM-judge detectors, clustered signals, root-cause patches, and eval verification in one loop."
      evidence_ids: ["ev-001"]
    - statement: "You want OpenTelemetry-native tracing from Python/TypeScript SDKs and framework auto-instrumentation without sending data only to a vendor cloud."
      evidence_ids: ["ev-001", "ev-004"]
  avoid_when:
    - statement: "You only need generic APM/metrics for non-agent services and do not need detector/eval improvement loops."
      evidence_ids: ["ev-001"]
    - statement: "Your required features live under ee/ directories and you cannot accept the separate TraceRoot Enterprise License."
      evidence_ids: ["ev-004"]
  tradeoffs:
    - statement: "Full self-hosting and agent-specific debugging, traded against operating the stack and judging which features are Apache-2.0 vs enterprise-licensed."
      evidence_ids: ["ev-004"]
relationships:
  - target_id: "tech:relvy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "traceroot traces AI agent runs and detects production failures with observability and evals, while Relvy investigates production incidents from existing observability stacks."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TraceRoot SDKs and auto-instrumentation are built over OpenTelemetry per the official site."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The full TraceRoot stack can be self-hosted with Docker per the official site."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["traceroot_api_key", "outbound_https", "github_repo_access (signal investigation)"]
  trust_notes: "Traces carry model/tool inputs and outputs: self-host or review retention/BYOK settings, scope project keys, and approve sandbox code fixes before merging."
evidence:
  - id: "ev-001"
    claim: "Official traceroot site describes an open-source platform tracing every model/tool call, detecting failures with LLM judges, clustering signals, investigating root causes in sandboxes, and verifying fixes with evals."
    source_url: "https://traceroot.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0/month, Starter at $30/month, and Pro at $200/month, with Enterprise custom and BYOK or hosted models on every plan."
    source_url: "https://traceroot.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists traceroot in Summer 2025 (S25) as the open-source platform that continuously improves AI agents from production patterns."
    source_url: "https://www.ycombinator.com/companies/traceroot"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub LICENSE is Apache-2.0 for all content except ee/ directories under the TraceRoot Enterprise License, and releases latest resolves to v1.3.16."
    source_url: "https://raw.githubusercontent.com/traceroot-ai/traceroot/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.16"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official traceroot-ai/traceroot releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/traceroot-ai/traceroot/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official TraceRoot site states its Python and TypeScript SDKs and auto-instrumentation work all over OpenTelemetry."
    source_url: "https://traceroot.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official TraceRoot site states the full stack can be self-hosted with Docker."
    source_url: "https://traceroot.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Which detectors, alerts, and RCA features sit under ee/ Enterprise licensing, and current self-host upgrade paths, were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST API", "Python SDK", "TypeScript SDK", "OpenTelemetry", "CLI"]
  auth_methods: ["api_key", "project_keys"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type II (Pro, report available)", "HIPAA (Pro BAA)", "ISO 27001 (listed)"]
  sla_uptime: "SLA support on Enterprise only"
  free_tier_limits: "2 seats, 50k events/month, 15-day retention, and 100 detector runs/month on Free."
  data_portability: "Self-hosting with Docker/Kubernetes keeps traces in your stack; cloud workspace history/retention is plan-bound."
---

# traceroot

## Overview
traceroot is an open-core, self-hostable observability and debugging platform for AI agents. It traces model and tool calls over OpenTelemetry, uses LLM-judge detectors to flag bad production runs, clusters them into signals, investigates root causes against your GitHub code in a sandbox, and verifies proposed fixes with offline evals before you ship them.

## When to use
- Agents pass tests but fail quietly in production on unexpected inputs, silent wrong answers, or drift.
- You want detectors, signals, datasets, evals, alerts, and SQL over traces in one improvement loop.
- Trace data must stay self-hosted (Docker Compose full stack) or in your own Kubernetes cluster.

## When to avoid
- You need only generic infrastructure APM with no agent-specific judges, signals, or fix verification.
- Required features fall under `ee/` directories and the Enterprise License terms are unacceptable.

## Installation and setup
Instrument your app with the Python or TypeScript SDK, or self-host the full stack:

```bash
pip install traceroot
# TypeScript: npm install @traceroot-ai/traceroot
# Self-host: git clone https://github.com/traceroot-ai/traceroot.git && cd traceroot && make prod
```

## Configuration and usage
Initialize tracing where your app starts (not at module scope so imports/tests do not send traces), then define detectors for good behavior and review clustered signals:

```python
import traceroot
from traceroot import Integration

def main():
    ...

if __name__ == "__main__":
    traceroot.initialize(integrations=[Integration.OPENAI])
    main()
```

## Limitations and trade-offs
- The core is Apache-2.0, but `ee/` content carries a separate Enterprise License; check each feature's directory before relying on self-hosting it.
- Detector and RCA value depends on eval/dataset quality and model-judge costs, whether BYOK or hosted.

## Security and trust
- Traces contain prompts, tool inputs/outputs, latency, and cost: self-host, set retention, or use BYOK deliberately for sensitive workloads.
- Background investigation runs in a sandbox against your GitHub repo; review suggested patches and keep project API keys scoped.
- Official security/trust pages are linked from traceroot.ai; SOC 2/HIPAA/ISO claims there should be confirmed before regulated use.

## Version notes
- `latest_stable: 1.3.16` is the latest GitHub release of `traceroot-ai/traceroot` observed 2026-12-12; the hosted cloud rolls separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Traces, detectors, signals, sandbox root cause, evals | traceroot.ai | 2026-12-12 |
| `ev-002` | Free $0, Starter $30/mo, Pro $200/mo, Enterprise custom | traceroot.ai/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2025 company page | ycombinator.com/companies/traceroot | 2026-12-12 |
| `ev-004` | Apache-2.0 outside ee/; latest release v1.3.16 | GitHub traceroot-ai/traceroot | 2026-12-12 |

**Unknowns:** Exact enterprise-licensed feature set and self-host upgrade paths were not pinned here; check the repo LICENSE/docs before planning a deployment.
