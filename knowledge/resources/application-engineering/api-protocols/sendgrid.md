---
schema_version: "2.0.0"
id: "tech:sendgrid"
record_revision: 2
kind: "cloud_service"
name: "SendGrid"
aliases:
  - "Twilio SendGrid"
  - "SendGrid Email API"
summary: "Twilio SendGrid is a cloud email delivery service providing a REST v3 API, SMTP relay, dynamic templates, event webhooks, and delivery analytics for transactional and marketing mail."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["managed-saas", "free-tier", "api-first", "email"]
maintainer: {name: "Twilio (SendGrid)", type: "company", url: "https://sendgrid.com"}
external_ids: {github_repo: "sendgrid/sendgrid-nodejs", npm_package: "@sendgrid/mail"}
links: {official_site: "https://sendgrid.com", documentation: "https://www.twilio.com/docs/sendgrid", repository: "https://github.com/sendgrid/sendgrid-nodejs", changelog: null, pricing: "https://sendgrid.com/en/pricing", security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted email API with a free daily send tier and paid volume/marketing plans; verify current quotas on the official pricing page."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free Trial
      price_usd_month: 0
      summary: /bin/bash/mo for 60 days; lets you send 100 emails/day for 60 days.
    - name: Essentials
      price_usd_month: 19.95
      summary: Starting at 9.95/mo; exact pricing depends on email send volume and features.
    - name: Pro
      price_usd_month: 89.95
      summary: Starting at 9.95/mo; includes dedicated IPs, with option to purchase more.
    - name: Premier
      price_usd_month: null
      summary: Custom pricing; includes dedicated IPs, with option to purchase more.
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript", "Python", "Go", "PHP", "Ruby", "Java", "C#"]
software_status: {state: "active", replaced_by: null, note: "Cloud email API; official SDKs are client libraries for the hosted service, not a self-hostable mail server."}
verification: {status: "partially_verified", last_verified_at: "2026-12-15", review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: "8.1.6", lts: null, tracked_majors: [{major: "8", status: "current", released_at: null}]}
fit:
  use_when:
    - {statement: "Server applications sending transactional mail (verification codes, receipts, password resets, notifications) through a hosted REST API or SMTP relay.", evidence_ids: ["ev-002"]}
    - {statement: "Teams needing dynamic templates, event webhooks for bounces/opens/clicks, and contact/marketing campaigns in one vendor account.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Air-gapped or self-hosted deployments that forbid routing mail through a third-party cloud relay.", evidence_ids: ["ev-002"]}
    - {statement: "Senders whose incremented volume is large and low-margin enough that raw SES infrastructure pricing is materially cheaper.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Production sending requires domain authentication with DKIM/SPF DNS records before external recipients accept mail reliably.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:resend", relation: "alternative_to", status: "conditional", conditions: "Both are hosted transactional email APIs; Resend targets developer-first TypeScript flows, SendGrid targets large-scale transactional plus marketing volume.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "SendGrid provides an official Node.js SDK (@sendgrid/mail) for calling the v3 REST API from server applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postmark", relation: "alternative_to", status: "conditional", conditions: "Both are hosted transactional email services; Postmark focuses on transactional delivery while SendGrid also covers marketing email at scale.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Store the SendGrid API key server-side only; scope keys to mail-send permissions rather than full account access."
evidence:
  - {id: "ev-001", claim: "SendGrid official documentation describes the v3 REST API, SMTP sending, event webhooks, and official open-source SDKs including Node.js.", source_url: "https://www.twilio.com/docs/sendgrid/api-reference", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "SendGrid official site describes transactional and marketing email sending, templates, analytics, and deliverability tooling at scale.", source_url: "https://sendgrid.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official sendgrid/sendgrid-nodejs LICENSE file states the MIT license terms.", "source_url": "https://raw.githubusercontent.com/sendgrid/sendgrid-nodejs/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - id: "ev-004"
    claim: "Official sendgrid/sendgrid-nodejs release 8.1.6 confirms the SendGrid Node.js SDK version 8.1.6."
    source_url: "https://github.com/sendgrid/sendgrid-nodejs/releases/tag/8.1.6"
    source_tier: "tier1_official_primary"
    version_scope: "8.1.6"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:sendgrid: pricing.tiers (source: https://www.twilio.com/en-us/products/email-api/pricing).'
    source_url: https://www.twilio.com/en-us/products/email-api/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact free-tier daily quota, plan overage rates, and dedicated IP thresholds change with pricing; check the official pricing page."
  - "Regional data-residency options for mail content were not pinned in this revision."
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: ["REST", "SMTP", "Webhooks"]
  auth_methods: ["api_key"]
  free_tier_limits: Documented free daily send tier on the official pricing page; verify current quota before committing to volume.
---

# SendGrid

## Overview
SendGrid (now Twilio SendGrid) is a hosted email delivery platform. Applications send via the v3 REST API or an SMTP relay, manage contacts and campaigns, use dynamic templates, and consume event webhooks for delivery, bounce, open, and click events. Official SDKs wrap the REST API for Node.js, Python, Go, PHP, Ruby, Java, and C#.

## When to use
- Server applications sending transactional mail (verification codes, receipts, password resets, notifications) through a hosted REST API or SMTP relay.
- Teams needing dynamic templates, event webhooks for bounces/opens/clicks, and contact/marketing campaigns in one vendor account.

## When to avoid
- Air-gapped or self-hosted deployments that forbid routing mail through a third-party cloud relay.
- Senders whose incremented volume is large and low-margin enough that raw SES infrastructure pricing is materially cheaper.

## Installation and setup
```bash
npm install @sendgrid/mail
```

## Configuration and usage
Minimal server-side usage with credentials from the environment:

```typescript
const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.SENDGRID_API_KEY ?? "");
await sgMail.send({
  to: "user@example.com",
  from: "no-reply@example.com",
  subject: "Verify your account",
  text: "Your verification code is ready.",
});
```

## Limitations and trade-offs
- Production sending requires domain authentication with DKIM/SPF DNS records before external recipients accept mail reliably.
- Event webhooks are asynchronous and at-least-once: persist delivery/bounce events and deduplicate handler runs.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Store the SendGrid API key server-side only; scope keys to mail-send permissions rather than full account access.
- Authenticate the sending domain (DKIM/SPF, ideally DMARC) and verify webhook signatures where supported before trusting event payloads.
- Official documentation: https://www.twilio.com/docs/sendgrid

## Version notes
- SendGrid service versioning is API-side (v3); pin SDK major versions and review SDK changelogs before major upgrades.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | SendGrid official documentation describes the v3 REST API, SMTP sending, event webhooks, and official open-source SDKs including Node.js. | https://www.twilio.com/docs/sendgrid/api-reference | 2026-12-11 |
| `ev-002` | SendGrid official site describes transactional and marketing email sending, templates, analytics, and deliverability tooling at scale. | https://sendgrid.com | 2026-12-11 |

**Unknowns:** Exact free-tier daily quota, plan overage rates, and dedicated IP thresholds change with pricing; check the official pricing page. Regional data-residency options for mail content were not pinned in this revision.
