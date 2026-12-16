---
schema_version: 2.0.0
id: tech:agentmail
record_revision: 5
kind: cloud_service
name: AgentMail
aliases:
  - agentmail.to
summary: API-first email provider giving AI agents programmatic inboxes to send, receive, thread, and search email autonomously via REST API, SDKs, and MCP.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
  - managed-saas
  - free-tier
  - api-first
  - email
  - mcp
  - y-combinator
maintainer:
  name: AgentMail
  type: company
  url: https://agentmail.to
links:
  official_site: https://agentmail.to
  documentation: https://docs.agentmail.to
  repository: https://github.com/agentmail-to/agentmail-python
  changelog: null
  pricing: https://agentmail.to/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: 'Freemium inboxes-and-email pricing: free, developer, and startup plans with add-ons per inbox, domain, sends, and seat; enterprise custom.'
  status: verified
  evidence_ids:
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month, 3 inboxes, 1 custom domain, 3,000 emails/month, 100 emails/day, 3 GB storage, no credit card required.
    - name: Developer
      price_usd_month: 20
      summary: $20/month, 10 inboxes, 10,000 emails/month, 1,000 emails/day, 10 GB storage, 10 custom domains, 2 organization seats.
    - name: Startup
      price_usd_month: 200
      summary: $200/month, 150 inboxes, 15,000 emails/day, 150 custom domains, 10 organization seats, SOC 2 report, unlimited storage.
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom pricing: unlimited inboxes, bulk discounts, white-label platform, EU region, BYO cloud, dedicated IPs, OIDC/SAML SSO, SLA.'
platforms:
  - browser
  - cloud
languages:
  - Python
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Hosted email platform rolls continuously; no pinned service version is recorded here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-16'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: Agents need their own verifiable email addresses to sign up, receive confirmations, authenticate, and hold threaded conversations.
      evidence_ids:
        - ev-001
        - ev-003
    - statement: You need programmatic inbox creation, send/receive APIs, webhooks/WebSockets, and SDK or MCP access without legacy per-seat mailbox limits.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You only send application transactional email and do not need agent-owned inboxes with two-way threaded mail.
      evidence_ids:
        - ev-001
    - statement: Policy requires keeping all mailbox data in an existing on-premise mail system rather than a hosted API.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Agent-native inboxes and threading, traded against hosted mailbox custody and plan limits on inboxes, sends, and seats.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:resend
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: AgentMail gives AI agents programmatic inboxes via REST, SDKs and MCP, while Resend is a transactional email delivery API for applications.
    status: conditional
    evidence_ids:
      - ev-001
  - target_id: tech:sendgrid
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: AgentMail gives AI agents programmatic inboxes, while SendGrid is an email delivery API for application mail.
    status: conditional
    evidence_ids:
      - ev-001
  - target_id: tech:mailgun
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: AgentMail targets agent inboxes over REST and MCP, while Mailgun provides transactional email delivery APIs for applications.
    status: conditional
    evidence_ids:
      - ev-001
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - agentmail_api_key
    - outbound_https
    - custom_domain_dns_records
  trust_notes: Scope inbox/API keys per agent or tenant, verify signed webhooks, and keep DKIM/SPF/DMARC records in DNS under change control.
evidence:
  - id: ev-001
    claim: Official AgentMail site describes an email inbox API for AI agents with programmatic inbox creation, threading, webhooks/WebSockets, custom domains, Python/TypeScript SDKs, and an MCP server.
    source_url: https://agentmail.to
    source_tier: tier1_official_primary
    version_scope: rolling
    observed_at: '2026-12-12'
  - id: ev-002
    claim: Official pricing lists Free at $0/month, Developer at $20/month, and Startup at $200/month, with Enterprise custom and per-inbox/domain/send/seat add-ons.
    source_url: https://agentmail.to/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-003
    claim: Official YC page lists AgentMail in Summer 2025 (S25) as the email inbox API for AI agents, giving agents their own inboxes like Gmail for humans.
    source_url: https://www.ycombinator.com/companies/agentmail
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official AgentMail documentation covers the inbox API for AI agents, including sending, receiving, and threading email.
    source_url: https://docs.agentmail.to
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: 'Official SDK repository for AgentMail maintained by AgentMail (agentmail-to org, agentmail.to): README is the Agentmail Python Library providing access to the Agentmail APIs.'
    source_url: https://github.com/agentmail-to/agentmail-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-16'
unknowns:
  - Exact Python/TypeScript SDK package names, hosted service license, and regions beyond Enterprise EU/BYO cloud were not pinned here.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - REST API
    - Python SDK
    - TypeScript SDK
    - MCP server
    - webhooks
    - WebSockets
    - IMAP/SMTP
  auth_methods:
    - api_key
    - social_sso
    - mfa
    - oidc/saml_sso (Enterprise)
  regions_summary: EU region cloud and BYO cloud deployment are Enterprise features; default regions were not pinned here.
  compliance_certifications:
    - SOC 2 report (Startup and Enterprise)
  sla_uptime: SLA on Enterprise only
  free_tier_limits: 3 inboxes, 3,000 emails/month, 100 emails/day, and 3 GB storage on Free.
  data_portability: Mail, threads, and attachments are provider-hosted; export via API/IMAP before a move because inboxes are AgentMail identities.
---

# AgentMail

## Overview
AgentMail is an API-first email provider built for AI agents. Every agent can get its own inbox programmatically, then send, receive, thread, label, and search email over a REST API, with Python and TypeScript SDKs, an MCP server, webhooks, WebSockets, and IMAP/SMTP access. Custom domains are supported with DKIM, SPF, and DMARC.

## When to use
- Agents need a verifiable email address to sign up for services, receive confirmations, and authenticate.
- You need many agent inboxes created on demand, threaded replies, attachments, and searchable persistent email records.
- Platform builders want multi-tenant Inbox Pods so agents act with scoped identities.

## When to avoid
- You only need one-way transactional sending from your own app and never need agent-owned two-way inboxes.
- Mail must stay entirely inside your existing on-premise mailbox infrastructure.

## Installation and setup
Create an account in the AgentMail console, create an API key, and configure a custom domain's DNS records (DKIM/SPF/DMARC) as described in the official docs:

```bash
# docs: https://docs.agentmail.to — create inbox, then send/receive via REST, SDK, or MCP
export AGENTMAIL_API_KEY="..."  # illustrative env var name; confirm in official docs
```

## Configuration and usage
Create inboxes programmatically, send and receive with threading, and react to webhook/WebSocket events in real time. Use the MCP server when an agent itself should operate the inbox:

```bash
# REST API / SDKs: create inbox -> send/receive threaded mail -> subscribe to webhooks
# Custom domains: publish DKIM, SPF, and DMARC records before production sending
```

## Limitations and trade-offs
- Plan limits on inboxes, daily sends, storage, domains, and seats grow with tier; add-ons are billed per inbox, domain, 1,000 sends, and seat.
- Agent inboxes are AgentMail-hosted identities, so mailbox history and deliverability reputation do not transfer cleanly to a legacy mailbox provider.

## Security and trust
- Scope API keys per agent or tenant and rotate them like production credentials; verify signed webhooks before acting on events.
- Keep domain DNS records under change control and monitor suppression lists so agents cannot burn deliverability.
- SOC 2 reporting is listed from the Startup tier up; confirm current report scope before sending regulated mail.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted email platform rolls continuously and no service version is pinned here.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Inbox API for agents, SDKs, MCP, webhooks | agentmail.to | 2026-12-12 |
| `ev-002` | Free $0, Developer $20, Startup $200, Enterprise custom | agentmail.to/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2025 company page | ycombinator.com/companies/agentmail | 2026-12-12 |

**Unknowns:** SDK package names, service license, and non-Enterprise regions were not pinned here; confirm them in the official docs before integrating.
