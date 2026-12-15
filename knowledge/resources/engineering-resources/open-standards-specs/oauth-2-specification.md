---
schema_version: "2.0.0"
id: "resource:oauth-2-specification"
record_revision: 2
kind: "engineering_resource"
name: "OAuth 2.0 (RFC 6749)"
aliases: ["oauth2", "rfc 6749", "oauth 2.0 framework"]
summary: "IETF standard defining the OAuth 2.0 authorization framework: actors, flows, access tokens, and refresh tokens for delegated API authorization."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference", "auth", "security"]
maintainer:
  name: "Internet Engineering Task Force (IETF)"
  type: "foundation"
  url: "https://www.ietf.org"
links:
  official_site: "https://datatracker.ietf.org/doc/html/rfc6749"
  documentation: "https://www.rfc-editor.org/rfc/rfc6749.txt"
license:
  spdx: LicenseRef-IETF-Trust-Legal-Provisions
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "IETF RFC published openly under the IETF Trust Legal Provisions; no purchase required to read or implement OAuth 2.0."
  status: "unknown"
  evidence_ids: ["ev-004"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: RFC text freely published by the IETF; extracted code components under Simplified BSD terms.
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "The base authorization framework every OAuth 2.0 deployment builds on; later RFCs profile and harden specific flows."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You design delegated authorization (grant an app access to an API without password sharing) and need the normative flow definitions.", evidence_ids: ["ev-002"]}
    - {statement: "You review token endpoint, redirect, and scope behaviour against the framework's actor and grant model.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need authentication semantics, where OpenID Connect profiles must be layered on top of OAuth 2.0.", evidence_ids: ["ev-002"]}
    - {statement: "You implement a public OAuth client: use the authorization-code-plus-PKCE profile from later RFCs, not bare RFC 6749 flows.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Universal delegated-authorization vocabulary and flows, traded against deliberately generic text that profiles must pin down.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: resource:openid-connect-specification
    relation: works_with
    status: verified
    evidence_ids: ["ev-003"]
  - target_id: "tech:okta"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Okta identity services implement OAuth 2.0 authorization flows defined by RFC 6749."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:auth0"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Auth0 implements OAuth 2.0 flows and token issuance as defined by RFC 6749."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "RFC text is a specification, not code; implementation security depends on profile choices (PKCE, token storage) layered on top."
evidence:
  - {id: "ev-001", claim: "The IETF datatracker publishes RFC 6749 as the OAuth 2.0 Authorization Framework specification.", source_url: "https://datatracker.ietf.org/doc/html/rfc6749", source_tier: "tier1_official_primary", version_scope: "RFC 6749", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The RFC Editor text of RFC 6749 defines roles, authorization grants, access tokens, refresh tokens, and endpoints.", source_url: "https://www.rfc-editor.org/rfc/rfc6749.txt", source_tier: "tier1_official_primary", version_scope: "RFC 6749", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official OpenID Connect Core 1.0 specification describes OpenID Connect as an identity layer on top of the OAuth 2.0 protocol."
    source_url: "https://openid.net/specs/openid-connect-core-1_0.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://datatracker.ietf.org/doc/html/rfc6749). RFC 6749 as published by the IETF datatracker states its copyright notice under the IETF Trust Legal Provisions…'
    source_url: https://datatracker.ietf.org/doc/html/rfc6749
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "No single SPDX licence expression was verified for this RFC document for this record on 2026-12-11; follow IETF document rights terms for reproduction."
  - "Errata and successor profiles (for example PKCE and security best practices) modify deployments; cite the profile RFCs you implement alongside RFC 6749."
spec:
  resource_subtype: "open_standard"
  format: "IETF RFC 6749 text (authorization framework specification)"
  intended_audience: "Identity engineers, API platform engineers, security reviewers"
  standard_body: "IETF"
  spec_version: "RFC 6749"
  last_major_update: null
---

# OAuth 2.0 (RFC 6749)

## Overview
RFC 6749 defines the OAuth 2.0 Authorization Framework: the resource owner, client, authorization server, and resource server roles; authorization grant types; and how short-lived access tokens and refresh tokens are issued. It is an authorization framework, not an authentication protocol — identity on top is OpenID Connect's job.

## When to use
- You design delegated authorization (grant an app access to an API without password sharing) and need the normative flow definitions.
- You review token endpoint, redirect, and scope behaviour against the framework's actor and grant model.

## When to avoid
- You need authentication semantics, where OpenID Connect profiles must be layered on top of OAuth 2.0.
- You implement a public OAuth client: use the authorization-code-plus-PKCE profile from later RFCs, not bare RFC 6749 flows.

## Installation and setup
Nothing to install; fetch the canonical RFC text:
```bash
curl -fsSL https://www.rfc-editor.org/rfc/rfc6749.txt | head -n 50
```

## Configuration and usage
A conforming authorization-code request carries client, redirect, scope, and (under modern profiles) PKCE parameters:
```bash
https://auth.example.com/authorize?response_type=code
  &client_id=web-app-123
  &redirect_uri=https://app.example.com/callback
  &scope=openid%20profile&state=random-value
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
  &code_challenge_method=S256
```

## Limitations and trade-offs
- RFC 6749 alone permits flow choices (implicit grant) that later security BCPs deprecate; always implement current profiles.
- It defines authorization, not authentication, signatures, or token format — those come from companion RFCs.
- Error handling and token lifecycle details must be pinned by your deployment profile.

## Security and trust
- Never reuse implicit-flow patterns from examples in old tutorials; require authorization code with PKCE.
- Treat redirect_uri matching and state parameters as security-critical: validate them exactly as the RFCs prescribe.

## Version notes
- RFC 6749 is a fixed IETF document; no numbered latest_stable release applies and none is pinned here beyond the RFC number.
- Check datatracker errata and the OAuth security BCP before implementing flows from RFC 6749 alone.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | IETF datatracker for RFC 6749 | datatracker.ietf.org | 2026-12-11 |
| `ev-002` | RFC 6749 full text | rfc-editor.org | 2026-12-11 |

**Unknowns:** No single SPDX licence expression was verified for this RFC document for this record on 2026-12-11; follow IETF document rights terms for reproduction. Errata and successor profiles (for example PKCE and security best practices) modify deployments; cite the profile RFCs you implement alongside RFC 6749.
