---
schema_version: "2.0.0"
id: "tech:webflow"
record_revision: 2
kind: "cloud_service"
name: "Webflow"
aliases: ["Webflow CMS"]
summary: "Managed visual website builder and CMS hosting platform for designing responsive sites and publishing content without deploying servers."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["managed-saas", "frontend", "components", "api-first"]
maintainer: {name: "Webflow", type: "company", url: "https://webflow.com"}
links: {official_site: "https://webflow.com", documentation: "https://help.webflow.com", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted site and workspace plans include free tiers; current limits and pricing were not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: Free; for exploring and experimenting with Webflow. Includes 2 static pages, 1 GB bandwidth, and 50 form submissions.
    - name: Basic
      price_usd_month: 15
      summary: Per site/month, billed yearly; for simple sites without a CMS. Includes 300 static pages and 10 GB bandwidth.
    - name: Premium
      price_usd_month: 25
      summary: Per site/month, billed yearly; for content-rich sites. Includes CMS, 50 GB bandwidth, and code components.
    - name: Team
      price_usd_month: 2500
      summary: Per month; annual contract required. Includes Site & Workspace, publishing workflows, governance, security and priority support.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; flexible, customizable solution with enterprise scale, granular permissions, advanced governance and dedicated account management.
    - name: Optimize
      price_usd_month: 299
      summary: Monthly, based on page views; selectable usage levels from 25,000 to 500,000 page views/month, with up to 5 concurrent optimizations.
    - name: Analyze
      price_usd_month: 9
      summary: Monthly, based on sessions; selectable usage levels from 2,000 to 500,000 sessions/month.
    - name: Localize Essential
      price_usd_month: 9
      summary: Monthly, based on number of locales; selectable 1–3 locales and includes 10,000 words per month.
    - name: Localize Advanced
      price_usd_month: 29
      summary: Monthly, based on number of locales; selectable 1–10 locales and includes 50,000 words per month.
    - name: Localize
      price_usd_month: null
      summary: Contact sales; for Enterprise, includes a custom number of locales and enterprise-scale localization features.
    - name: Standard
      price_usd_month: 29
      summary: Per site/month, billed yearly; includes 500 ecommerce items and a 2% transaction fee.
    - name: Plus
      price_usd_month: 74
      summary: Per site/month, billed yearly; includes 5,000 ecommerce items and 0% transaction fee.
    - name: Advanced
      price_usd_month: 212
      summary: Per site/month, billed yearly; includes 15,000 ecommerce items and 0% transaction fee.
    - name: Core
      price_usd_month: 19
      summary: Workspace plan, billed yearly; includes 10 staging sites, 300 pages per staged site, and 300 AI credits.
    - name: Growth
      price_usd_month: 49
      summary: Workspace plan, billed yearly; includes unlimited staging sites, 400 AI credits, and advanced collaboration tools.
    - name: Freelancer
      price_usd_month: 16
      summary: Workspace plan, billed yearly; includes 10 staging sites, 1 free client seat per site, and 300 AI credits.
    - name: Agency
      price_usd_month: 35
      summary: Workspace plan, billed yearly; includes unlimited staging sites, 3 free client seats per site, and 400 AI credits.
platforms: ["cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Webflow is a continuously updated managed SaaS; features and pricing change by plan."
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
    - {statement: "A team wants to design, build, and host a responsive marketing site visually without operating servers.", evidence_ids: ["ev-002"]}
    - {statement: "Editors need a hosted CMS for pages and collections with publishing handled by the vendor.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a self-hosted or headless-first content backend integrated with an existing application codebase.", evidence_ids: ["ev-002"]}
    - {statement: "Your site depends on custom server logic that cannot run in Webflow site pages or its APIs.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Webflow removes hosting and design-to-site friction, but the site, CMS, and export behaviour are governed by the vendor platform and plan.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress runs on your own PHP hosting with themes and plugins; Webflow sites are vendor-hosted and visually built.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:contentful", relation: "alternative_to", status: "conditional", conditions: "Contentful is a headless content API for any frontend; Webflow couples design, CMS, and hosting in one SaaS.", evidence_ids: ["ev-002"]}
  - target_id: "tech:ghost"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Ghost is an open-source publishing CMS you self-host while Webflow couples visual design, CMS, and hosting in one SaaS."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access_to_webflow_workspace", "api_token"]
  trust_notes: "Restrict workspace roles, keep Webflow API tokens server-side and scoped, and review custom embeds and published pages for unsafe third-party code."
evidence:
  - {id: "ev-001", claim: "Webflow presents Webflow on webflow.com as its managed website builder and hosting platform.", source_url: "https://webflow.com", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Webflow help documentation covers the Designer, CMS collections, hosting, publishing, and site settings.", source_url: "https://help.webflow.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Webflow site presents its managed website builder with integrated CMS, hosting, and publishing."
    source_url: "https://webflow.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:webflow: pricing.tiers (source: https://webflow.com/pricing).'
    source_url: https://webflow.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact/latest version does not apply to the hosted service; API versions were not pinned in this revision."
  - "Webflow pricing, CMS item limits, bandwidth, and code-export behaviour were not verified in this revision."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["Hosted sites", "CMS API", "Data API"]
  auth_methods: ["OAuth", "API token"]
---

# Webflow

## Overview
Webflow is a managed visual website builder that combines a Designer canvas, a hosted CMS for collections, and vendor hosting. Teams build responsive pages visually, publish directly to Webflow hosting, and can read or manage CMS content through Webflow APIs.

## When to use
- Marketing sites and landing pages designed and published visually by one team.
- Hosted CMS content operations with no server deployment work.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Headless-first architectures consuming content in a separate application.
- Sites needing custom server runtimes, databases, or self-hosting.

## Installation and setup
No local install is required. Create a Webflow workspace and site, then configure the CMS and publishing settings in the browser. For API access, create a site API token in Webflow settings and keep it secret.

## Configuration and usage
Read CMS collection items through the Webflow Data API (replace collection and token values):

```bash
curl -H "Authorization: Bearer $WEBFLOW_API_TOKEN" \
  "https://api.webflow.com/v2/collections/$COLLECTION_ID/items"
```

## Limitations and trade-offs
- The visual site model fits page-driven sites better than application backends.
- Exported code and CMS portability are constrained by the platform model.
- Plan limits on CMS items, bandwidth, and seats affect scaling cost.

## Security and trust
- Restrict workspace roles, keep Webflow API tokens server-side and scoped, and review custom embeds and published pages for unsafe third-party code.
- Rotate API tokens if exposed and never embed workspace tokens in public client bundles.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Webflow is a continuously updated SaaS; check Webflow release notes and plan changes before committing a production site.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Webflow presents Webflow on webflow.com as its managed website builder and hosting platform. | https://webflow.com | 2026-12-11 |
| `ev-002` | Official Webflow help documentation covers the Designer, CMS collections, hosting, publishing, and site settings. | https://help.webflow.com | 2026-12-11 |

**Unknowns:** Exact/latest version does not apply to the hosted service; API versions were not pinned in this revision. Webflow pricing, CMS item limits, bandwidth, and code-export behaviour were not verified in this revision.
