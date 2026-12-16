---
schema_version: 2.0.0
id: tech:hashnode
record_revision: 3
kind: cloud_service
name: Hashnode
aliases:
  - Hashnode blogging platform
summary: Hosted blogging and publication platform for developers with custom domains, Markdown authoring, and a GraphQL API for posts and drafts.
primary_category: developer-tools
subcategory: docs-authoring
tags:
  - managed-saas
  - api-first
  - graphql
  - markdown
  - documentation
maintainer:
  name: Hashnode
  type: company
  url: https://hashnode.com
links:
  official_site: https://hashnode.com
  documentation: https://docs.hashnode.com/
  repository: null
  pricing: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-002
pricing:
  model: freemium
  summary: Proprietary hosted service with free and paid tiers; current plan limits are not pinned in this record.
  status: unknown
  evidence_ids:
    - ev-002
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 forever; hosted blog, unlimited posts, Markdown editor, comments, series, analytics.
    - name: Pro
      price_usd_month: 5
      summary: $5/month per seat (yearly billing list price); everything in Free plus Pro features.
    - name: Growth
      price_usd_month: 34
      summary: $34/month with Pro included (yearly billing list price); Growth features on official pricing page.
platforms:
  - browser
  - cloud
software_status:
  state: active
  replaced_by: null
  note: Hosted developer blogging platform with publications, custom domains, and a public GraphQL API.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You want a hosted developer blog or publication with a custom domain without operating your own CMS.
      evidence_ids:
        - ev-001
    - statement: You want to publish and manage posts and drafts programmatically through a GraphQL API.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need to self-host the publishing platform on your own infrastructure; Hashnode is a hosted SaaS.
      evidence_ids:
        - ev-002
    - statement: Your content must live as files in your Git repository for a static-site build rather than in a hosted CMS.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Zero-ops hosted publications with API access, traded against vendor hosting, plan-gated API features, and content portability that depends on export tooling.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:ghost
    relation: alternative_to
    conditions: Both are publishing platforms for blogs and newsletters; Hashnode targets developer publications with built-in distribution, Ghost is a general-purpose open-source CMS with a hosted tier.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:wordpress
    relation: alternative_to
    conditions: Both publish web content at scale; Hashnode is a focused hosted developer-blogging service, WordPress is a general CMS usable self-hosted or hosted.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:devto
    relation: alternative_to
    conditions: DEV Community (dev.to) is a hosted developer blogging platform competing with Hashnode publications.
    status: conditional
    evidence_ids:
      - ev-002
security:
  execution_model: network_service
  permissions_required:
    - outbound_network
    - api_key
  trust_notes: Posts, drafts, and publication settings live in Hashnode's cloud; treat personal access tokens like passwords, review which plan features your API usage requires, and confirm export routes before relying on Hashnode for irreplaceable content.
evidence:
  - id: ev-001
    claim: Official Hashnode documentation describes Hashnode publications, posts, drafts, and API access for developer blogging.
    source_url: https://docs.hashnode.com/
    source_tier: tier4_community_unverified
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: The official Hashnode site presents Hashnode as a hosted blogging and publication platform for developers and engineering teams.
    source_url: https://hashnode.com
    source_tier: tier4_community_unverified
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official Hashnode site presents its hosted blogging and publication platform offered under proprietary SaaS terms.
    source_url: https://hashnode.com
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:hashnode: pricing.tiers (source: https://hashnode.com/pricing).'
    source_url: https://hashnode.com/pricing
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Current plan tiers, API plan gating, and pricing were not pinned for this record on 2026-12-11; check hashnode.com pricing and docs before citing limits.
  - Hashnode API endpoint and authentication details change over time; verify the current GraphQL endpoint and token requirements in the official docs.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - rest
    - graphql
  auth_methods:
    - oauth2
    - api_key
  compliance_certifications: []
  free_tier_limits: Free publishing exists; current publication and API limits by plan were not pinned in this record.
  data_portability: Content export and API access vary by plan; verify export routes before relying on migration paths.
---

# Hashnode

## Overview
Hashnode is a hosted blogging and publication platform built for developers and engineering teams. Authors publish posts and longer publications under
their own domain or a Hashnode subdomain, with Markdown-based writing flows
and built-in distribution to a developer audience. A public GraphQL API
exposes publications, posts, drafts, tags, and users for programmatic
publishing and syndication, so the blog can be driven like a headless CMS.

## When to use
- You want a hosted developer blog or publication with a custom domain without operating your own CMS.
- You want to publish and manage posts and drafts programmatically through a GraphQL API.

## When to avoid
- You need to self-host the publishing platform on your own infrastructure; Hashnode is a hosted SaaS.
- Your content must live as files in your Git repository for a static-site build rather than in a hosted CMS.

## Installation and setup
There is nothing to install: create a Hashnode account and publication in the
browser, then generate a personal access token for API work. Verify API
access from a shell with your token in an environment variable:
```bash
export HASHNODE_TOKEN="..."
curl -s -X POST https://api.hashnode.com/ -H "Authorization: $HASHNODE_TOKEN" -d '{"query":"{ viewer { id } }"}'
```

## Configuration and usage
Publication settings (domain, pages, series, and API access) live in the
Hashnode dashboard; content operations then go through GraphQL mutations:
```bash
curl -s -X POST https://api.hashnode.com/ -H "Authorization: $HASHNODE_TOKEN" \
  -H "Content-Type: application/json" -d '{"query":"query { viewer { id } }"}'
```

## Limitations and trade-offs
- Fully hosted: you do not operate the platform, but availability, features, and API access follow Hashnode's plans and roadmap.
- API capabilities and plan gating change over time; automation built on undocumented endpoint behaviour is fragile.
- Leaving the platform depends on export and migration tooling, which is weaker than keeping Markdown files in your own repository.

## Security and trust
- Personal access tokens can publish and edit content; store them like passwords and revoke unused tokens.
- Drafts and publication analytics live in Hashnode's cloud; do not publish secrets or embargoed material there.
- Confirm current authentication and endpoint requirements in the official docs before wiring production automation.

## Version notes
- Hashnode is an unversioned hosted service; no stable release number is pinned for this record.
- Current plan tiers and API limits were not pinned here; check hashnode.com and docs.hashnode.com.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Hashnode docs on publications, posts, and API access | docs.hashnode.com | 2026-12-11 |
| `ev-002` | Official Hashnode site on the hosted developer blogging platform | hashnode.com | 2026-12-11 |

**Unknowns:** Current plan tiers, API plan gating, and pricing were not pinned for this record on 2026-12-11; check hashnode.com pricing and docs before citing limits. Hashnode API endpoint and authentication details change over time; verify the current GraphQL endpoint and token requirements in the official docs.
