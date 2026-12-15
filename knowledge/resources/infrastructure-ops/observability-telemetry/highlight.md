---
schema_version: "2.0.0"
id: "tech:highlight"
record_revision: 2
kind: "cloud_service"
name: "Highlight.io"
aliases: ["Highlight"]
summary: "Open-core observability platform combining error monitoring, logs, traces, and session replay through SDKs and OpenTelemetry, hosted as a SaaS or self-hosted."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "self-hosted", "observability", "error-tracking", "api-first", "source-available"]
maintainer:
  name: "Highlight"
  type: "company"
  url: "https://highlight.io"
external_ids:
  github_repo: "highlight/highlight"
links:
  official_site: "https://highlight.io/"
  documentation: "https://www.highlight.io/docs"
  repository: "https://github.com/highlight/highlight"
  changelog: "https://github.com/highlight/highlight/releases"
  pricing: "https://highlight.io/pricing"
  security_advisories: "https://github.com/highlight/highlight/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted Highlight is a proprietary SaaS with free/usage plans; self-hosting the open-core stack is free apart from your infrastructure."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Developer
      price_usd_month: 0
      summary: Free every month, never billed; includes 5,000 session replays, 5,000 errors and 10M log lines/month.
    - name: Foundation
      price_usd_month: null
      summary: 'Pay as you go past free limits: 0 per service connection and .33 per 1,000 client-side MAU/month billed yearly (2/0 monthly).'
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing, sized in your contract.
platforms: ["browser", "cloud", "linux"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously. The GitHub repo splits licensing by directory (enterprise/ separate), so no single SPDX is claimed here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want errors, logs, traces, and browser session replay correlated in one product, hosted or self-hosted from the open-core repo."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a strict single-licence open-source release, or proprietary-vendor APM depth (profiles, synthetics) beyond Highlight's scope."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Sentry-like errors plus replay/logs/traces with self-host option, traded against mixed repo licensing that needs legal review."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:sentry"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Error-monitoring alternative adding session replay, logs, and traces; Sentry remains the error-tracking specialist."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Highlight ingests OpenTelemetry traces/logs/metrics alongside its native SDK instrumentation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Highlight and Datadog are both observability platforms; Highlight adds session replay to error, log, and trace monitoring."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["project_id", "api_token", "outbound_network"]
  trust_notes: "Session replay and error payloads capture user data: mask inputs/PII in SDK config, scope project tokens per app/environment, and review self-hosted exposure like any observability backend."
evidence:
  - id: "ev-001"
    claim: "Official Highlight site describes hosted observability with session replay; repo licensing is split by directory and not pinned as one SPDX here."
    source_url: "https://highlight.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Highlight documentation covers SDK setup, error monitoring, session replay, logs/traces ingestion, and self-hosting."
    source_url: "https://www.highlight.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official highlight/highlight LICENSE states content outside the highlight.io/ and enterprise/ directories is under the Apache License 2.0."
    source_url: "https://raw.githubusercontent.com/highlight/highlight/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:highlight: pricing.tiers (source: https://launchdarkly.com/pricing/).'
    source_url: https://launchdarkly.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact hosted plan limits/prices and per-directory repo licence boundaries change over time; check official Highlight pricing/docs and repo LICENSE files."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "SDKs", "OTLP ingestion"]
  auth_methods: ["api_token", "project_id"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "OTLP/raw logs and errors are exportable; session-replay recordings, alerts, and dashboards need re-creation elsewhere"
---

# Highlight.io

## Overview
Highlight.io is an open-core observability platform combining error monitoring, logs, distributed traces, metrics, and browser/mobile session replay, instrumented through per-framework SDKs or OpenTelemetry and consumed as a hosted SaaS or self-hosted from the `highlight/highlight` repository. The repository uses directory-split licensing (an `enterprise/` area is separately licensed), so this entry records the hosted service licence as unknown rather than pinning one SPDX id.

## When to use
- You want errors, logs, traces, and browser session replay correlated in one product, hosted or self-hosted from the open-core repo.

## When to avoid
- You need a strict single-licence open-source release, or proprietary-vendor APM depth (profiles, synthetics) beyond Highlight's scope.

## Installation and setup
Create a Highlight project to get its project ID, install the SDK for your stack, and point the app at Highlight (hosted or your self-hosted backend):

```bash
npm install @highlight-run/node
export HIGHLIGHT_PROJECT_ID="<project-id-from-dashboard>"
```

## Configuration and usage
Initialize with the project ID, masking sensitive inputs before anything is recorded or shipped:

```bash
npm start
curl -s https://www.highlight.io/docs | head -c 200
```

## Limitations and trade-offs
- Mixed licensing means self-hosting needs a directory-level licence review, not just a glance at the root LICENSE.
- Replay/recording features widen privacy review scope versus errors-only tools; plan masking and consent early.

## Security and trust
- Configure PII/input masking for session replay and scrub error/log payloads; recordings can contain credentials typed by users.
- Scope tokens per app/environment and restrict self-hosted instances like any backend holding production telemetry.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; repo/SDK releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Highlight site describes hosted observability with session replay; repo licensing is split by directory and not pinned as one SPDX here. | highlight.io | 2026-12-11 |
| `ev-002` | Official Highlight documentation covers SDK setup, error monitoring, session replay, logs/traces ingestion, and self-hosting. | highlight.io | 2026-12-11 |

**Unknowns:** Exact hosted plan limits/prices and per-directory repo licence boundaries change over time; check official Highlight pricing/docs and repo LICENSE files.
