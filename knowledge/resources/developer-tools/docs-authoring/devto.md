---
schema_version: 2.0.0
id: tech:devto
record_revision: 2
kind: cloud_service
name: DEV Community (dev.to)
aliases:
  - dev.to
  - DEV Community
summary: Hosted developer publishing community at dev.to where authors publish technical articles discoverable by a built-in developer audience.
primary_category: developer-tools
subcategory: docs-authoring
tags:
  - managed-saas
  - api-first
  - markdown
  - documentation
maintainer:
  name: Forem (DEV Community)
  type: company
  url: https://dev.to
links:
  official_site: https://dev.to
  documentation: https://developers.forem.com/api
  repository: null
  pricing: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Hosted community publishing is free to use; commercial offerings are not pinned in this record.
  status: unknown
  evidence_ids:
    - ev-001
platforms:
  - browser
  - cloud
software_status:
  state: active
  replaced_by: null
  note: Long-running hosted developer writing community (Forem) with article publishing, tags, series, and a REST API.
verification:
  status: partially_verified
  last_verified_at: '2026-12-11'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - statement: You want to publish technical articles where a built-in developer audience already reads, without running your own blog.
      evidence_ids:
        - ev-001
    - statement: You want to create or inspect your own DEV articles programmatically through its REST API with an API key.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You need a publication under your own domain and branding; DEV publishes under dev.to with your profile, not a standalone CMS site.
      evidence_ids:
        - ev-002
    - statement: You cannot depend on a hosted community platform for canonical content that must live in your own repository or CMS.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Instant distribution to a developer audience and a simple API, traded against platform-controlled presentation, discovery algorithms, and terms.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:ghost
    relation: alternative_to
    conditions: Both publish long-form web content; DEV is a hosted community under dev.to with built-in audience, Ghost is an ownable CMS/blog you host or run via Ghost(Pro).
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:wordpress
    relation: alternative_to
    conditions: Both are article publishing platforms; DEV is a closed hosted community with profiles and feeds, WordPress is a general CMS usable self-hosted or hosted.
    status: verified
    evidence_ids:
      - ev-002
security:
  execution_model: network_service
  permissions_required:
    - outbound_network
    - api_key
  trust_notes: Articles live on dev.to under Forem's hosting and terms; keep API keys secret, avoid unpublished secrets in drafts synced through third-party tools, and retain your own copies of canonical article sources.
evidence:
  - id: ev-001
    claim: The official DEV Community site at dev.to presents a hosted community where developers publish and discuss technical articles.
    source_url: https://dev.to
    source_tier: tier4_community_unverified
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Forem API documentation describes the REST API used to list and manage DEV articles with API-key authentication.
    source_url: https://developers.forem.com/api
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:devto: license.spdx (source: https://dev.to/terms).'
    source_url: https://dev.to/terms
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Current API rate limits, article capabilities, and any commercial terms were not pinned for this record on 2026-12-11; check dev.to and the Forem API docs before relying on them.
  - DEV is an unversioned hosted service; no stable release number applies to this record.
spec:
  service_model: saas_api
  self_hostable: false
  api_styles:
    - rest
  auth_methods:
    - api_key
  compliance_certifications: []
  free_tier_limits: Free to publish and read; API rate limits were not pinned in this record.
  data_portability: Articles are Markdown-based and retrievable via the API; retain canonical sources in your own repository for portability.
---

# DEV Community (dev.to)

## Overview
DEV Community, at dev.to, is a hosted publishing community where developers write and discuss technical articles. Authors publish Markdown-based posts
with tags and series under their DEV profile and immediately reach a large
built-in developer audience through feeds and search. A REST API lets authors
and tools list, create, and manage their own articles with an API key,
making dev.to usable as a syndication target alongside your own blog.

## When to use
- You want to publish technical articles where a built-in developer audience already reads, without running your own blog.
- You want to create or inspect your own DEV articles programmatically through its REST API with an API key.

## When to avoid
- You need a publication under your own domain and branding; DEV publishes under dev.to with your profile, not a standalone CMS site.
- You cannot depend on a hosted community platform for canonical content that must live in your own repository or CMS.

## Installation and setup
There is nothing to install: create a DEV account in the browser, then
generate an API key under your profile settings for programmatic access:
```bash
export DEV_API_KEY="..."
curl -s https://dev.to/api/articles/me \
  -H "api-key: $DEV_API_KEY"
```

## Configuration and usage
Articles are Markdown with YAML front matter (title, tags, published flag)
kept in your own files, then pushed or synced to DEV through the API or a
CLI wrapper:
```bash
curl -s -X POST https://dev.to/api/articles -H "api-key: $DEV_API_KEY" \
  -H "Content-Type: application/json" -d '{"article":{"title":"Example","body_markdown":"# Hello DEV","published":false}}'
```

## Limitations and trade-offs
- Presentation, feed ranking, and discovery are controlled by the platform, not by you.
- Your canonical presence sits under the dev.to domain and your profile; moving audiences means rebuilding elsewhere.
- API behaviour and rate limits can change; automation should tolerate failures and keep local Markdown sources.

## Security and trust
- API keys can publish under your account; store them in environment variables or a secret manager, never in committed files.
- Keep canonical article files in your own repository so content survives account or platform changes.
- Do not put secrets, credentials, or embargoed material in drafts synced through third-party tools.

## Version notes
- DEV is an unversioned hosted service; no stable release number is pinned for this record.
- Current API rate limits and capabilities were not pinned here; check dev.to and the Forem API docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official DEV Community site on hosted developer publishing | dev.to | 2026-12-11 |
| `ev-002` | Official Forem API documentation on the articles REST API | developers.forem.com | 2026-12-11 |

**Unknowns:** Current API rate limits, article capabilities, and any commercial terms were not pinned for this record on 2026-12-11; check dev.to and the Forem API docs before relying on them. DEV is an unversioned hosted service; no stable release number applies to this record.
