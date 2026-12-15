---
schema_version: "2.0.0"
id: "tech:postmark"
record_revision: 3
kind: "cloud_service"
name: "Postmark"
aliases:
  - "Postmark Email API"
summary: "Postmark is a hosted transactional email service offering a fast HTTP API, SMTP, server-side templates, message streams, delivery webhooks, and long log retention for application mail."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["managed-saas", "api-first", "email", "free-tier"]
maintainer: {name: "ActiveCampaign (Postmark)", type: "company", url: "https://postmarkapp.com"}
external_ids: {github_repo: "wildbit/postmark-node", npm_package: "postmark", purl: "pkg:npm/postmark"}
links: {official_site: "https://postmarkapp.com", documentation: "https://postmarkapp.com/developer", repository: "https://github.com/wildbit/postmark-node", changelog: null, pricing: "https://postmarkapp.com/pricing", security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium transactional email with volume-based paid plans; Free/Basic/Pro/Platform monthly prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-004"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0.00/month; 100 emails/month."
    - name: "Basic"
      price_usd_month: 15
      summary: "$15.00/month starting at 10,000 emails/month; extra emails $1.80 per 1,000."
    - name: "Pro"
      price_usd_month: 16.5
      summary: "$16.50/month starting at 10,000 emails/month; extra emails $1.30 per 1,000."
    - name: "Platform"
      price_usd_month: 18
      summary: "$18.00/month starting at 10,000 emails/month; extra emails $1.20 per 1,000."
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript", "Python", "Ruby", "PHP", "Go", ".NET", "Java"]
software_status: {state: "active", replaced_by: null, note: "Transactional-only hosted mail service (message streams separate transactional vs broadcast); not self-hostable."}
verification: {status: "partially_verified", last_verified_at: "2026-12-15", review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - {statement: "Transactional application mail (auth, receipts, alerts) where delivery speed, stream separation, and searchable message logs matter.", evidence_ids: ["ev-002"]}
    - {statement: "Teams that want server-side templates and delivery/bounce webhooks without running SMTP infrastructure.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Marketing/broadcast-heavy programmes needing full campaign automation rather than transactional streams.", evidence_ids: ["ev-002"]}
    - {statement: "Self-hosted mail deployments that forbid third-party cloud relays.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broadcast/marketing mail belongs on its own message stream with separate reputation and suppression handling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:resend", relation: "alternative_to", status: "conditional", conditions: "Both are developer-focused transactional email APIs; Postmark emphasises delivery speed, stream separation, and long message-log retention.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sendgrid", relation: "alternative_to", status: "conditional", conditions: "Postmark and SendGrid are both transactional email APIs, with Postmark emphasising delivery speed and separate message streams.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mailgun", relation: "alternative_to", status: "conditional", conditions: "Postmark and Mailgun are both developer email APIs for sending application mail.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Keep the server token in server environment variables and never bundle it into browser code."
evidence:
  - {id: "ev-001", claim: "Postmark official developer docs describe the HTTP API, SMTP sending, server-side templates, message streams, and webhooks for transactional email.", source_url: "https://postmarkapp.com/developer", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Postmark official site describes fast transactional delivery, deliverability tooling, and separate streams for transactional and broadcast mail.", source_url: "https://postmarkapp.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official postmark.js repository LICENSE file states MIT permission terms for the Postmark client library.","source_url":"https://raw.githubusercontent.com/voodootikigod/postmark.js/master/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {id: "ev-004", claim: "Official Postmark pricing page lists Free, Basic, Pro and Platform plans with monthly prices and included email volumes (accessed 2026-12-12).", source_url: "https://postmarkapp.com/pricing", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-12"}
unknowns:
  - "Exact trial allowance, included monthly volume, and overage rates change with pricing; check the official pricing page."
  - "EU-region sending setup details for a given account were not pinned in this revision."
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: ["REST", "SMTP", "Webhooks"]
  auth_methods: ["api_key"]
  free_tier_limits: Documented trial sending allowance on the official pricing page; verify current limits before production volume.
---

# Postmark

## Overview
Postmark is a hosted email service focused on transactional delivery. It exposes an HTTP API and SMTP, supports server-side templates, separates transactional and broadcast mail into message streams, and emits delivery webhooks. It is known for fast delivery and long retention of sent-message logs.

## When to use
- Transactional application mail (auth, receipts, alerts) where delivery speed, stream separation, and searchable message logs matter.
- Teams that want server-side templates and delivery/bounce webhooks without running SMTP infrastructure.

## When to avoid
- Marketing/broadcast-heavy programmes needing full campaign automation rather than transactional streams.
- Self-hosted mail deployments that forbid third-party cloud relays.

## Installation and setup
```bash
npm install postmark
```

## Configuration and usage
Minimal server-side usage with credentials from the environment:

```typescript
import * as postmark from "postmark";

const client = new postmark.ServerClient(process.env.POSTMARK_SERVER_TOKEN ?? "");
await client.sendEmail({
  From: "no-reply@example.com",
  To: "user@example.com",
  Subject: "Verify your account",
  TextBody: "Your verification code is ready.",
});
```

## Limitations and trade-offs
- Broadcast/marketing mail belongs on its own message stream with separate reputation and suppression handling.
- Like other providers, production delivery requires sender-domain DNS authentication (DKIM/SPF).
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Keep the server token in server environment variables and never bundle it into browser code.
- Verify webhook signatures where available and authenticate domains with DKIM/SPF (ideally DMARC).
- Official documentation: https://postmarkapp.com/developer

## Version notes
- Postmark documents a stable HTTP API; pin the postmark Node SDK major version and review changelogs before upgrading.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Postmark official developer docs describe the HTTP API, SMTP sending, server-side templates, message streams, and webhooks for transactional email. | https://postmarkapp.com/developer | 2026-12-11 |
| `ev-002` | Postmark official site describes fast transactional delivery, deliverability tooling, and separate streams for transactional and broadcast mail. | https://postmarkapp.com | 2026-12-11 |

**Unknowns:** Exact trial allowance, included monthly volume, and overage rates change with pricing; check the official pricing page. EU-region sending setup details for a given account were not pinned in this revision.
