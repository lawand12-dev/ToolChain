---
schema_version: 2.0.0
id: tech:silmaril
record_revision: 2
kind: cloud_service
name: Silmaril
aliases:
  - Silmaril Firewall
summary: AI security platform and runtime firewall that discovers agent use, classifies model/tool/MCP activity, and blocks harmful outcomes across coding agents, AI apps, and gateways.
primary_category: quality-security
subcategory: appsec-scanning
tags:
  - managed-saas
  - security
  - api-first
  - mcp
  - y-combinator
maintainer:
  name: Silmaril
  type: company
  url: https://silmaril.security
links:
  official_site: https://silmaril.security
  documentation: https://silmaril.security/docs
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: enterprise
  summary: AI security platform evaluated via free three-week proof of concept and sales call per the official homepage; no public plan prices are listed (official /pricing returns 404). Confirm current Silmaril pricing before budgeting.
  status: unknown
  evidence_ids:
    - ev-001
    - ev-002
    - ev-005
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: Free proof of concept then sales call; price genuinely not listed on official pages checked, so null.
platforms:
  - linux
  - macos
  - cloud
  - browser
languages:
  - TypeScript
  - Python
  - Go
  - Java
software_status:
  state: active
  replaced_by: null
  note: Hosted firewall plus SDKs, agent plugins, gateway integrations, and self-hosting in your cloud account.
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: You need runtime protection over model requests, responses, and tool/MCP activity for agents you build or your teams run.
      evidence_ids:
        - ev-001
        - ev-002
    - statement: You want scoped, ephemeral agent credentials and findings lineage across API keys, data access, and inference calls.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You only need static code/appsec scanning of repositories rather than runtime agent enforcement.
      evidence_ids:
        - ev-002
    - statement: You require published pricing without a sales call.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Self-improving runtime enforcement and observability, traded against a proprietary firewall in the tool-call path and sales-led pricing.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:guardrails
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both guard LLM/agent inputs and outputs; Silmaril adds runtime identity, agent discovery, and enforcement across agents/MCP/gateways, Guardrails is a validation toolkit.
    status: conditional
    evidence_ids:
      - ev-002
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - api_key
    - outbound_network
    - agent_or_gateway_connection
  trust_notes: 'The firewall sees prompts, tool calls, and outputs by design: scope API keys per app/environment, review data-handling docs, and use self-hosting for sensitive traffic.'
evidence:
  - id: ev-001
    claim: Official Silmaril site describes discovering agent use, runtime protection before/after inference, tool calls and MCP invocations, and scoped ephemeral runtime identity.
    source_url: https://silmaril.security
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-002
    claim: Official docs provide TypeScript, Python, Go, and Java SDKs to classify input/output/tool activity, plus gateway integrations, agent plugins, Firewall MCP, and self-hosting.
    source_url: https://silmaril.security/docs
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: '2026-12-12'
  - id: ev-003
    claim: YC directory lists Silmaril (silmaril.security) as a Spring 2026 company.
    source_url: https://www.ycombinator.com/companies/silmaril
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:silmaril: license.spdx (source: https://silmaril.security).'
    source_url: https://silmaril.security
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-005
    claim: 'Staging draft evidence: pricing model set to enterprise from official pricing page (source: https://silmaril.security/). Re-verified this session: Silmaril homepage (fetched via Context) offers Book a call as its primary CTA and its FAQ states ''With a free…'
    source_url: https://silmaril.security/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Public pricing, exact SOC scope behind site badges, and enforcement-mode latency guarantees were not pinned here.
spec:
  service_model: saas_api
  self_hostable: true
  api_styles:
    - REST API
    - language SDKs
    - gateway integrations
    - Firewall MCP
  auth_methods:
    - api_key
  regions_summary: null
  compliance_certifications:
    - ISO 27001
  sla_uptime: null
  free_tier_limits: null
  data_portability: Firewalls policies and findings are vendor-managed; self-hosted deployments keep data in your cloud account per vendor docs.
---

# Silmaril

## Overview
Silmaril is an AI security platform built around Silmaril Firewall: it discovers where teams use AI, then protects model requests, responses, and tool activity at runtime. You connect through application SDKs (TypeScript, Python, Go, Java), coding-agent plugins (Claude Code, Codex, Cursor, Copilot), AI-platform gateways (LiteLLM, Vercel AI Gateway, Bedrock AgentCore, Microsoft Foundry, Google Cloud), or a macOS MDM rollout, and apply the returned decision with your chosen enforcement mode.

## When to use
- Agents in production can reach secrets, data, and tools, and you need blocking before/after inference, tool calls, and MCP invocations.
- You want findings turned into tests and improved coverage, with lineage across API keys, data access, and inference.

## When to avoid
- You only need repository scanning (SAST/DAST/secrets) with no runtime agent traffic to govern.
- You need a published price list; onboarding is via booked calls.

## Installation and setup
Install the SDK for your language, set credentials from secret storage, and classify user input with a hook label:

```bash
# npm install @silmaril-security/sdk   (TypeScript; Python/Go/Java SDKs also published)
export SILMARIL_API_KEY=... SILMARIL_API_URL=...
```

## Configuration and usage
Classify each boundary — user input, model output, tool calls, MCP traffic — and enforce the returned action:

```typescript
import { Firewall, HookLabel } from "@silmaril-security/sdk";

const fw = new Firewall({
  apiKey: process.env.SILMARIL_API_KEY!,
  apiUrl: process.env.SILMARIL_API_URL!,
});
const result = await fw.classify("Summarize this release note.", {
  hook: HookLabel.USER_INPUT,
});
console.log(result.action);
```

## Limitations and trade-offs
- A runtime firewall in the call path must be tuned: overly broad enforcement blocks legitimate agent work.
- Policies, findings, and identity semantics are Silmaril-specific across SDK, gateway, and endpoint surfaces.

## Security and trust
- Traffic content passes through the firewall (or stays in your cloud when self-hosted): review data-handling terms first.
- Scope API keys per application/environment and treat Firewall MCP access as an investigations credential.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted firewall rolls continuously; SDK versions are listed per language in docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Runtime protection, agent discovery, ephemeral identity | silmaril.security | 2026-12-12 |
| `ev-002` | SDKs, gateways, agent plugins, Firewall MCP, self-hosting | silmaril.security/docs | 2026-12-12 |
| `ev-003` | YC Spring 2026 company page | ycombinator.com/companies/silmaril | 2026-12-12 |

**Unknowns:** Public pricing and exact certification scope were not pinned here; book a call for terms.
