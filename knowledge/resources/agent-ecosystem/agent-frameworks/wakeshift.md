---
schema_version: "2.0.0"
id: "tech:wakeshift"
record_revision: 2
kind: "cloud_service"
name: "Wakeshift"
aliases: []
summary: "Wake-up layer that delivers MCP server events to sleeping agents (Claude Code, Codex, Cursor, and more) the moment long-running work finishes, via typed SDKs or HTTP."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["managed-saas", "free-tier", "api-first", "mcp", "y-combinator"]
maintainer:
  name: "Wakeshift"
  type: "company"
  url: "https://wakeshift.ai"
links:
  official_site: "https://wakeshift.ai"
  documentation: "https://wakeshift.ai/docs"
  repository: null
  changelog: null
  pricing: "https://wakeshift.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium delivery-based pricing: every plan includes 50,000 deliveries/month; hosted or self-host the same open-source server."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0, 50,000 deliveries/month, 10 deliveries/second, 7 days of event history."
    - name: "Starter"
      price_usd_month: 29
      summary: "$29/month plus $0.10 per 1,000 deliveries past 50,000, 50 deliveries/second, 30 days of event history."
    - name: "Custom"
      price_usd_month: null
      summary: "Custom volume pricing; volume discounts, custom throughput/history, audit log export, fixed webhook IPs, SSO, data residency, named contact."
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "Python", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; the same server can be self-hosted on your own infrastructure per the homepage. Exact license identifier was not pinned here (record policy)."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Your MCP server's tools return immediately while real work finishes minutes-to-days later, and the user's agent must wake with the result."
      evidence_ids: ["ev-001"]
    - statement: "End users' local agents must receive your app events without polling, public callback URLs, or a Wakeshift signup on their side."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your agent/client already natively subscribes to final-spec MCP Events and receives wakes without a bridging layer."
      evidence_ids: ["ev-001"]
    - statement: "Work is synchronous request/response with no long-running jobs, human waits, or external triggers."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "One integration wakes every agent client, traded against delivery-count billing and trusting the wake layer with event payloads."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Wakeshift delivers MCP server events to sleeping agents such as Claude Code, Codex and Cursor via typed SDKs or HTTP."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["wakeshift_key", "outbound_https"]
  trust_notes: "Connecting an MCP server is recorded consent with an audit log per the homepage, and events are marked as coming from your app (not the user); keep WAKESHIFT_KEY server-side, validate event payloads as untrusted data, and self-host if event contents cannot transit the hosted service."
evidence:
  - id: "ev-001"
    claim: "Official Wakeshift site describes delivering MCP Events from your server to wake sleeping agents (Claude Code, Codex, Cursor, Copilot CLI, opencode, and more), with TypeScript/Python/Go SDKs and HTTP, hosted or self-hosted."
    source_url: "https://wakeshift.ai"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free at $0, Starter at $29/month plus $0.10 per 1,000 deliveries past 50,000, and Custom on request; a delivery is one event reaching one subscribed agent."
    source_url: "https://wakeshift.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Wakeshift in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/wakeshift"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:wakeshift: license.spdx (source: https://wakeshift.ai/pricing).'
    source_url: https://wakeshift.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact open-source license identifier for the self-hostable server was not pinned here (record policy); verify in the repo before redistribution."
  - "Hosted service terms/SLA were not pinned here beyond plan limits; check official docs/pricing before production reliance."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["MCP Events", "HTTP API", "TypeScript/Python/Go SDKs"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: "Delivery latency target on Custom plan only (per pricing comparison)."
  free_tier_limits: "50,000 deliveries/month, 10 deliveries/second, 7 days of event history."
  data_portability: "Event definitions live in your MCP server code; hosted delivery history/activity records are provider-managed, and the server can be self-hosted to keep data in your infrastructure."
---

# Wakeshift

## Overview
Wakeshift is the wake-up call for AI agents: your MCP server emits typed events when long-running work finishes (a crawl completes, a render finishes, a person replies, a threshold crosses), and Wakeshift delivers them per the final MCP Events spec to the exact agent session that subscribed — including clients that cannot subscribe yet (Claude Code, Codex, Cursor, Copilot CLI, opencode, and more) — so the agent wakes and continues instead of polling and burning tokens. Integration is three calls (define an event, attach to your MCP server, emit from your backend) via TypeScript, Python, or Go SDKs or plain HTTP; end users connect your server as usual and never sign up for Wakeshift. The same server is open-source and self-hostable, or hosted by Wakeshift.

## When to use
- Your MCP server's tools return immediately while real work finishes minutes-to-days later, and the user's agent must wake with the result.
- End users' local agents must receive your app events without polling, public callback URLs, or a Wakeshift signup on their side.

## When to avoid
- Your agent/client already natively subscribes to final-spec MCP Events and receives wakes without a bridging layer.
- Work is synchronous request/response with no long-running jobs, human waits, or external triggers.

## Installation and setup
Install the SDK for your language next to your MCP server, set `WAKESHIFT_KEY`, and wire the three calls:

```bash
npm install @wakeshift/sdk @modelcontextprotocol/server @modelcontextprotocol/node zod
```

## Configuration and usage
Define a typed event (name, args, payload, human-readable text), attach Wakeshift to your MCP server so agent sessions can subscribe (your start_* tool can subscribe the caller automatically), then `emit()` from the webhook handler/job that finishes the work:

```ts
import { Wakeshift } from "@wakeshift/sdk";
import { z } from "zod";

const wake = new Wakeshift(); // reads WAKESHIFT_KEY
const crawlFinished = wake.defineEvent("crawl.finished", {
  description: "A site crawl finished",
  args: z.object({ site: z.string() }),
  payload: z.object({ pages: z.number() }),
  text: (crawl, { site }) => `Crawl of ${site} finished: ${crawl.pages} pages`,
});
wake.attach(server); // agents can now subscribe
await crawlFinished.emit({ site: "example.com" }, { pages: 1834 });
```

## Limitations and trade-offs
- Billing counts deliveries (one event reaching one subscribed agent); retries, filtered events, and unsubscribed events never count per pricing.
- Wakes depend on the subscribing session existing in a supported client; clients without any bridge path still will not hear events.

## Security and trust
- Connecting an MCP server is recorded consent with an audit log per the homepage, and events are marked as coming from your app (not the user); keep `WAKESHIFT_KEY` server-side, validate event payloads as untrusted data, and self-host if event contents cannot transit the hosted service.
- Treat woken-agent actions like any automation: confirmations for consequential writes belong in your app/agent flow.

## Version notes
- The hosted service is `unversioned` here; SDK packages roll independently and no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MCP Events wake layer for sleeping agents; TS/Python/Go SDKs; hosted or self-hosted | wakeshift.ai | 2026-12-12 |
| `ev-002` | Free $0, Starter $29/month + $0.10/1k deliveries past 50k, Custom quoted | wakeshift.ai/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/wakeshift | 2026-12-12 |

**Unknowns:** Exact open-source license identifier for the self-hostable server was not pinned here (record policy); verify in the repo before redistribution. Hosted service terms/SLA were not pinned beyond plan limits.
