---
schema_version: "2.0.0"
id: "resource:webauthn-specification"
record_revision: 1
kind: "engineering_resource"
name: "WebAuthn (W3C)"
aliases: ["webauthn", "web authentication specification"]
summary: "W3C standard for Web Authentication: browser APIs and authenticator ceremonies (create/get credentials) behind passwordless passkey sign-in."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference", "auth", "security"]
maintainer:
  name: "W3C"
  type: "foundation"
  url: "https://www.w3.org"
external_ids:
  github_repo: "w3c/webauthn"
links:
  official_site: "https://www.w3.org/TR/webauthn/"
  repository: "https://github.com/w3c/webauthn"
  documentation: https://w3c.github.io/webauthn/
license:
  spdx: LicenseRef-W3C-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "W3C standard published under the W3C Document License; no purchase required to read or implement WebAuthn."
  status: "unknown"
  evidence_ids: ["ev-005"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Specification documents licensed under the W3C Document License.
platforms: ["cross-platform", "browser"]
languages: ["JavaScript"]
software_status:
  state: "active"
  note: "Level 2 is the widely deployed Recommendation; Level 3 work continues in the W3C repository behind the TR page."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You implement passwordless sign-in or passkeys and need the normative browser and authenticator ceremonies.", evidence_ids: ["ev-002"]}
    - {statement: "You review registration and assertion flows, attestation formats, and credential options against the standard.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need federated identity across providers, where OpenID Connect is the right layer.", evidence_ids: ["ev-002"]}
    - {statement: "Your platform cannot rely on browser WebAuthn APIs or platform authenticators for the target users.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Phishing-resistant passwordless authentication standardised across browsers, traded against authenticator and attestation variance.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:simplewebauthn-server
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:simplewebauthn-browser
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security:
  execution_model: "static_reference"
  permissions_required: ["browser_credential_api"]
  trust_notes: "Specification text only; relying parties must verify challenges, origin, and signature counters server-side exactly as specified."
evidence:
  - {id: "ev-001", claim: "The w3c/webauthn repository is the W3C Web Authentication specification source for the browser credential ceremonies.", source_url: "https://github.com/w3c/webauthn", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The W3C Technical Report page publishes the Web Authentication specification defining create and get credential operations.", source_url: "https://www.w3.org/TR/webauthn/", source_tier: "tier1_official_primary", version_scope: "current TR", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to resource:webauthn-specification: links.documentation (source: https://github.com/w3c/webauthn).'
    source_url: https://github.com/w3c/webauthn
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:webauthn-specification: license.spdx (source: https://raw.githubusercontent.com/w3c/webauthn/HEAD/LICENSE.md).'
    source_url: https://raw.githubusercontent.com/w3c/webauthn/HEAD/LICENSE.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/w3c/webauthn). w3c/webauthn LICENSE.md states all documents in the repository are licensed under the W3C Document License.'
    source_url: https://github.com/w3c/webauthn
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:simplewebauthn-server for resource:webauthn-specification: Search-driven official SimpleWebAuthn docs: ''The SimpleWebAuthn project contains two complimentary libraries to help reduce the amount of work…'
    source_url: https://simplewebauthn.dev/docs/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:simplewebauthn-browser for resource:webauthn-specification: Search-driven official SimpleWebAuthn docs: ''The SimpleWebAuthn project contains two complimentary libraries to help reduce the amount of work…'
    source_url: https://simplewebauthn.dev/docs/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow W3C document terms for reproduction."
  - "Level 2 versus Level 3 feature availability varies by browser release; check the TR status page for the revision you target."
spec:
  resource_subtype: "open_standard"
  format: "W3C Web Authentication specification (HTML TR plus editor's draft sources)"
  intended_audience: "Identity engineers, passkey implementers, security reviewers"
  standard_body: "W3C"
  spec_version: "WebAuthn (TR landing page)"
  last_major_update: null
---

# WebAuthn (W3C)

## Overview
WebAuthn is the W3C standard behind passkeys: browsers expose `navigator.credentials.create()` and `.get()` ceremonies that talk to authenticators (platform passkeys, security keys) using public-key cryptography. Relying parties register public keys once and verify assertions at sign-in, removing passwords and defeating credential phishing.

## When to use
- You implement passwordless sign-in or passkeys and need the normative browser and authenticator ceremonies.
- You review registration and assertion flows, attestation formats, and credential options against the standard.

## When to avoid
- You need federated identity across providers, where OpenID Connect is the right layer.
- Your platform cannot rely on browser WebAuthn APIs or platform authenticators for the target users.

## Installation and setup
Nothing to install; clone the specification sources or read the TR page:
```bash
git clone https://github.com/w3c/webauthn.git
cd webauthn && ls
```

## Configuration and usage
The relying-party side starts a ceremony with a server-issued challenge:
```javascript
const credential = await navigator.credentials.get({
  publicKey: { challenge: serverChallenge, rpId: "example.com",
    allowCredentials: [{ type: "public-key", id: credentialId }] },
});
// send credential.response to the server for verification
```

## Limitations and trade-offs
- Server-side verification (challenge, origin, RP ID hash, counter) is mandatory and easy to under-implement.
- Attestation formats and authenticator capabilities vary; plan for platform authenticators first.
- Account recovery without passwords is a product problem the spec deliberately does not solve.

## Security and trust
- Always verify the challenge is fresh, single-use, and bound to the session on the server.
- Check rpIdHash and origin in the clientData/authenticator data; never accept assertions blindly.

## Version notes
- No numbered latest_stable release is pinned; the TR page tracks the current Recommendation level.
- Follow the W3C repository for Level 3 changes before depending on newer ceremony options.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | W3C WebAuthn specification repository | github.com | 2026-12-11 |
| `ev-002` | W3C WebAuthn Technical Report | w3.org | 2026-12-11 |

**Unknowns:** No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow W3C document terms for reproduction. Level 2 versus Level 3 feature availability varies by browser release; check the TR status page for the revision you target.
