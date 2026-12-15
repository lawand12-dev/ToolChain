---
schema_version: "2.0.0"
id: "resource:openid-connect-specification"
record_revision: 2
kind: "engineering_resource"
name: "OpenID Connect Core"
aliases: ["oidc", "openid connect core 1.0"]
summary: "Identity layer on OAuth 2.0 (OpenID Connect Core 1.0) adding ID Tokens, UserInfo, and discovery so clients can verify user authentication."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference", "auth", "security"]
maintainer:
  name: "OpenID Foundation"
  type: "foundation"
  url: "https://openid.net"
links:
  official_site: "https://openid.net/specs/openid-connect-core-1_0.html"
  documentation: "https://openid.net/developers/specs/"
license:
  spdx: LicenseRef-OpenID-Foundation-Specification-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Specification licensed royalty-free by the OpenID Foundation for implementation with attribution; reading it requires no purchase."
  status: "unknown"
  evidence_ids: ["ev-004"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Royalty-free copyright license for developing and implementing specifications based on this document.
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "OIDC Core 1.0 is the stable identity profile over OAuth 2.0; discovery, dynamic registration, and session specs complement it."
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
    - {statement: "You need federated sign-in beyond raw OAuth tokens: standard ID Token validation and user identity claims.", evidence_ids: ["ev-002"]}
    - {statement: "You build or review an OIDC relying party, provider, or SSO integration against normative claims and flows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need machine-to-machine authorization without user identity (OAuth 2.0 alone suffices).", evidence_ids: ["ev-002"]}
    - {statement: "You need passkeys/WebAuthn ceremony details, which are a separate W3C specification.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Interoperable federated identity on OAuth 2.0, traded against claim, nonce, and discovery complexity implementers must get exactly right.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: resource:oauth-2-specification
    relation: works_with
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: "tech:okta"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Okta implements OpenID Connect identity flows built on OAuth 2.0."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:auth0"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Auth0 implements OpenID Connect sign-in flows built on OAuth 2.0."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Specification text only; security depends on ID Token signature, issuer, audience, and nonce validation in your implementation."
evidence:
  - {id: "ev-001", claim: "The OpenID Foundation publishes OpenID Connect Core 1.0 as the identity layer on OAuth 2.0, including ID Tokens and UserInfo.", source_url: "https://openid.net/specs/openid-connect-core-1_0.html", source_tier: "tier1_official_primary", version_scope: "OpenID Connect Core 1.0", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The OpenID Foundation developer specifications page lists the Core specification alongside discovery and related OIDC documents.", source_url: "https://openid.net/developers/specs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "RFC 6749 defines the OAuth 2.0 authorization framework with authorization grants, access tokens, and refresh tokens."
    source_url: "https://www.rfc-editor.org/rfc/rfc6749.txt"
    source_tier: "tier1_official_primary"
    version_scope: "RFC 6749"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://openid.net/specs/openid-connect-core-1_0.html). OpenID Connect Core 1.0 Appendix C grants a non-exclusive, royalty-free, worldwide copyright license to…'
    source_url: https://openid.net/specs/openid-connect-core-1_0.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow OpenID Foundation terms for reproduction."
  - "Discovery and registration companion specs evolve separately from Core; record the exact document set your implementation targets."
spec:
  resource_subtype: "open_standard"
  format: "OpenID Connect Core 1.0 HTML specification (identity layer over OAuth 2.0)"
  intended_audience: "Identity engineers, relying-party developers, SSO architects"
  standard_body: "OpenID Foundation"
  spec_version: "OpenID Connect Core 1.0"
  last_major_update: null
---

# OpenID Connect Core

## Overview
OpenID Connect Core 1.0 layers identity on OAuth 2.0: besides access tokens, an authentication response carries a signed ID Token with standard claims (issuer, subject, audience, expiry, nonce), a UserInfo endpoint returns claims, and issuers publish metadata at a discovery endpoint. It is the specification behind most enterprise and consumer SSO.

## When to use
- You need federated sign-in beyond raw OAuth tokens: standard ID Token validation and user identity claims.
- You build or review an OIDC relying party, provider, or SSO integration against normative claims and flows.

## When to avoid
- You only need machine-to-machine authorization without user identity (OAuth 2.0 alone suffices).
- You need passkeys/WebAuthn ceremony details, which are a separate W3C specification.

## Installation and setup
Nothing to install; fetch the specification or probe an issuer's discovery document:
```bash
curl -fsSL https://issuer.example.com/.well-known/openid-configuration | jq .
```

## Configuration and usage
Clients discover endpoints, then validate ID Tokens (signature, iss, aud, exp, nonce). Discovery is the entry point:
```bash
curl -s https://issuer.example.com/.well-known/openid-configuration \
  | jq '{issuer, authorization_endpoint, token_endpoint, jwks_uri}'
```

## Limitations and trade-offs
- Correct validation is unforgiving: skipping nonce, audience, or signature checks breaks the security model.
- Core assumes OAuth 2.0 machinery works first; secure the underlying flows with current profiles.
- Claim names and optional features vary by provider, so test against real issuers.

## Security and trust
- Validate ID Tokens cryptographically against the issuer JWKS; never trust unsigned or `alg=none` tokens.
- Bind the nonce through the flow and check expiry and audience on every login.

## Version notes
- OpenID Connect Core 1.0 is the stable core document; no newer numbered core release is pinned in this record.
- Record companion specs (discovery, registration, session) versions your deployment relies on.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenID Connect Core specification | openid.net | 2026-12-11 |
| `ev-002` | OpenID Foundation specifications index | openid.net | 2026-12-11 |

**Unknowns:** No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow OpenID Foundation terms for reproduction. Discovery and registration companion specs evolve separately from Core; record the exact document set your implementation targets.
