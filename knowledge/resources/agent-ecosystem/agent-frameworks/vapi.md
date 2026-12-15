---
schema_version: "2.0.0"
id: tech:vapi
record_revision: 2
kind: cloud_service
name: Vapi
aliases: []
summary: "Hosted voice-AI platform for building and deploying realtime phone and voice agents through APIs, with managed telephony and models."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [managed-saas, api-first, llm-api]
maintainer:
  name: Vapi
  type: company
  url: https://vapi.ai
external_ids: {}
links:
  official_site: https://vapi.ai
  documentation: https://docs.vapi.ai
  repository: https://github.com/VapiAI/server-sdk-python
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "$5 free credits to get started, then pay only for minutes used; per-minute rates vary by model/telephony components on official pricing page."
  status: verified
  tiers:
    - name: No Success Package
      price_usd_month: null
      summary: 'Usage-only: pre-paid $0.05/min Vapi hosting, with model costs passed through at cost; includes 2 organizations, 1 Vapi phone number, 4 concurrent calls, and 14 days raw data retention.'
    - name: Core
      price_usd_month: 29
      summary: $29/month, pre-paid and auto-renewing; includes 2 organizations, 5 Vapi phone numbers, 10 concurrent calls, and 30 days raw data retention.
    - name: Pro
      price_usd_month: null
      summary: 10% of Vapi hosting fee, with a $999/month minimum; includes 10 organizations, 10 Vapi phone numbers, 30 concurrent calls, and 180 days raw data retention.
    - name: Premier
      price_usd_month: null
      summary: Custom pricing; direct sales only. Includes elevated organizations, concurrency, and data retention, with a custom number of Vapi phone numbers.
platforms: [cloud]
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Hosted voice-agent platform; exact pricing, telephony coverage, and model options were not pinned here."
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
  - statement: You need a hosted platform to deploy voice agents over phone or web without operating media and telephony infrastructure.
    evidence_ids: ["ev-002"]
  - statement: You want managed speech, LLM, and telephony stages behind one API and dashboard.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You must self-host the voice pipeline on infrastructure you operate; Vapi is a vendor-hosted service.
    evidence_ids: ["ev-002"]
  - statement: You need a code-level realtime media framework to customise every pipeline stage yourself.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Managed telephony and dashboards trade against per-minute vendor pricing and vendor control of the voice stack.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:livekit
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both power realtime voice agents; Vapi is a hosted platform, LiveKit is media infrastructure plus the Agents framework you operate.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:twilio"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide programmable voice infrastructure; Vapi centres hosted AI voice agents, Twilio centres telecom and communications APIs."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:elevenlabs"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both serve voice applications; Vapi is a hosted platform for realtime voice agents, ElevenLabs centres speech synthesis and voice models."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [vapi_api_key, outbound_https]
  trust_notes: "Calls and transcripts flow through a vendor service; review data-retention and recording disclosures, scope API keys, and confirm actions taken by voice tools."
evidence:
- id: ev-001
  claim: Official Vapi site presents Vapi as a platform for building and deploying voice agents.
  source_url: https://vapi.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Vapi documentation describes creating voice assistants, telephony, and agent tools through its APIs.
  source_url: https://docs.vapi.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official pricing page states: $5 free credits to get started, then pay only for minutes used; per-minute rates vary by model/telephony components on official pricing page. (accessed 2026-12-12)."
  source_url: https://vapi.ai/pricing
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- Additional plan, pricing, and limit details were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: [rest_http, sdk]
  auth_methods: [api_key]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: null
---

# Vapi

## Overview
Vapi is a hosted voice-AI platform for building and deploying realtime voice agents. Developers configure an assistant's model, voice, and tools, attach telephony or web calling, and let Vapi operate the speech, LLM, and media stages behind its API.

This record pins Vapi's hosted platform. Self-operable voice frameworks such as LiveKit Agents and Pipecat are alternatives when you need to run the pipeline yourself.

## When to use
- You need a hosted platform to deploy voice agents over phone or web without operating media and telephony infrastructure.
- You want managed speech, LLM, and telephony stages behind one API and dashboard.

## When to avoid
- You must self-host the voice pipeline on infrastructure you operate; Vapi is a vendor-hosted service.
- You need a code-level realtime media framework to customise every pipeline stage yourself.

## Installation and setup
No local server to run: create a Vapi account and expose its API key to your application through environment configuration:

```bash
export VAPI_API_KEY=...  # set from your Vapi account, never committed
```

## Configuration and usage
Create an assistant with your chosen model, voice, and tools, then attach a phone number or web call per the official docs:

```text
create_assistant(model, voice, tools)  # via Vapi API/SDK per official docs
```

## Limitations and trade-offs
- Vendor-hosted platform: per-minute pricing, telephony regions, and model options were not pinned here.
- Customising low-level media behaviour is limited to what Vapi exposes through its assistant configuration.

## Security and trust
- Calls and transcripts flow through a vendor service; review data-retention and recording disclosures, scope API keys, and confirm actions taken by voice tools.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Vapi site presents Vapi as a platform for building and deployin | Official primary source | 2026-12-11 |
| `ev-002` | Official Vapi documentation describes creating voice assistants, telepho | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
