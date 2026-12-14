---
schema_version: "2.0.0"
id: "tech:mailgun"
record_revision: 2
kind: "cloud_service"
name: "Mailgun"
aliases:
  - "Mailgun Email API"
summary: "Mailgun is a cloud email delivery service offering REST APIs, SMTP relay, inbound routing, email validation, templates, tracking, and webhooks for transactional and bulk mail."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["managed-saas", "free-tier", "api-first", "email"]
maintainer: {name: "Mailgun (Sinch)", type: "company", url: "https://www.mailgun.com"}
external_ids: {github_repo: "mailgun/mailgun-js", npm_package: "mailgun.js", purl: "pkg:npm/mailgun.js"}
links: {official_site: "https://www.mailgun.com", documentation: "https://documentation.mailgun.com", repository: "https://github.com/mailgun/mailgun-js", changelog: null, pricing: "https://www.mailgun.com/pricing/", security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium email API with volume-based plans; Free/Basic/Foundation/Scale monthly prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month; 3,000 emails/month included."
    - name: "Basic"
      price_usd_month: 15
      summary: "Starting at $15/month; 10,000 emails/month included."
    - name: "Foundation"
      price_usd_month: 35
      summary: "$35/month; 50,000 emails/month included."
    - name: "Scale"
      price_usd_month: 90
      summary: "$90/month; 100,000 emails/month included."
platforms: ["cloud", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "Go", "Ruby"]
software_status: {state: "active", replaced_by: null, note: "Cloud email API with inbound routing and validation primitives; the hosted sending infrastructure is not self-hostable."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: "14.1.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - {statement: "Applications needing programmatic transactional sending plus inbound email routing/parsing in the same hosted account.", evidence_ids: ["ev-002"]}
    - {statement: "Teams wanting email validation, template storage, per-tag analytics, and webhook delivery events alongside sending.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Self-hosted or air-gapped mail deployments that cannot route mail through a vendor cloud.", evidence_ids: ["ev-002"]}
    - {statement: "Very simple single-template sends where a lighter developer-first API (for example Resend) reduces integration surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Sending domains must be DNS-verified (DKIM/SPF) before production mail to external recipients is reliable.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:resend", relation: "alternative_to", status: "conditional", conditions: "Both are hosted transactional email APIs; Mailgun emphasises inbound routing, validation, and developer primitives alongside sending.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "verified", conditions: "Mailgun provides the official mailgun.js Node SDK for calling its email APIs from server applications.", evidence_ids: ["ev-002"]}
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_outbound", "secret_api_key"]
  trust_notes: "Keep API keys server-side and scope them per sending domain/environment instead of sharing one full-access key."
evidence:
  - {id: "ev-001", claim: "Mailgun official pricing and docs describe RESTful email APIs, SMTP relay, custom sending domains, tracking, analytics, and webhooks.", source_url: "https://www.mailgun.com/pricing/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Mailgun official documentation covers sending APIs, inbound routes, templates, validation, and webhook events for email delivery.", source_url: "https://documentation.mailgun.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms mailgun.js license MIT (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/mailgun.js","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:mailgun: npm registry dependencies of mailgun.js@14.1.2: axios ^1.20.0 (source: https://registry.npmjs.org/mailgun.js).'
    source_url: https://registry.npmjs.org/mailgun.js
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mailgun: versions.latest_stable (source: https://github.com/mailgun/mailgun.js/releases/tag/v14.1.1).'
    source_url: https://github.com/mailgun/mailgun.js/releases/tag/v14.1.1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact free/entry allowances, overage rates, and log-retention windows vary by plan; check the official pricing page."
  - "Dedicated IP minimum volume thresholds were not pinned in this revision."
spec:
  service_model: saas_api
  self_hostable: false
  api_styles: ["REST", "SMTP", "Webhooks"]
  auth_methods: ["api_key"]
  free_tier_limits: Documented entry allowance on the official pricing page; verify current daily/monthly limits before committing to volume.
---

# Mailgun

## Overview
Mailgun is a hosted email delivery and API platform. It combines a REST sending API and SMTP relay with inbound routes for receiving and parsing mail, stored templates, address validation, tracking/analytics, and webhooks. Per-domain send limits, retention, and dedicated-IP options vary by plan.

## When to use
- Applications needing programmatic transactional sending plus inbound email routing/parsing in the same hosted account.
- Teams wanting email validation, template storage, per-tag analytics, and webhook delivery events alongside sending.

## When to avoid
- Self-hosted or air-gapped mail deployments that cannot route mail through a vendor cloud.
- Very simple single-template sends where a lighter developer-first API (for example Resend) reduces integration surface.

## Installation and setup
```bash
npm install mailgun.js
```

## Configuration and usage
Minimal server-side usage with credentials from the environment:

```typescript
import Mailgun from "mailgun.js";
import formData from "form-data";

const mg = new Mailgun(formData);
const client = mg.client({ key: process.env.MAILGUN_API_KEY ?? "" });
await client.messages.create(process.env.MAILGUN_DOMAIN ?? "", {
  from: "no-reply@example.com",
  to: "user@example.com",
  subject: "Verify your account",
  text: "Your verification code is ready.",
});
```

## Limitations and trade-offs
- Sending domains must be DNS-verified (DKIM/SPF) before production mail to external recipients is reliable.
- Log and message retention windows are plan-dependent and short on entry tiers; export events you must keep.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Keep API keys server-side and scope them per sending domain/environment instead of sharing one full-access key.
- Verify webhook signatures and authenticate sending domains with DKIM/SPF (ideally DMARC) in production.
- Official documentation: https://documentation.mailgun.com

## Version notes
- Mailgun APIs are versioned service-side; pin the mailgun.js SDK major and review its changelog before major upgrades.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Mailgun official pricing and docs describe RESTful email APIs, SMTP relay, custom sending domains, tracking, analytics, and webhooks. | https://www.mailgun.com/pricing/ | 2026-12-11 |
| `ev-002` | Mailgun official documentation covers sending APIs, inbound routes, templates, validation, and webhook events for email delivery. | https://documentation.mailgun.com | 2026-12-11 |

**Unknowns:** Exact free/entry allowances, overage rates, and log-retention windows vary by plan; check the official pricing page. Dedicated IP minimum volume thresholds were not pinned in this revision.
