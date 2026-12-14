---
schema_version: "2.0.0"
id: "resource:verifiable-credentials"
record_revision: 1
kind: "engineering_resource"
name: "Verifiable Credentials"
aliases: ["vc-data-model", "Verifiable Credentials Data Model v2.0"]
summary: "W3C Recommendation v2.0 data model for tamper-evident verifiable credentials and presentations, expressing issuer claims about subjects for holder-verifier exchange."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference", "auth", "security"]
maintainer:
  name: "W3C"
  type: "foundation"
  url: "https://www.w3.org"
external_ids:
  github_repo: "w3c/vc-data-model"
links:
  official_site: "https://www.w3.org/TR/vc-data-model-2.0/"
  documentation: https://w3c.github.io/vc-data-model/
  repository: "https://github.com/w3c/vc-data-model"
  changelog: null
license:
  spdx: LicenseRef-W3C-Software-and-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "W3C Recommendation published under the W3C Software and Document License; no purchase required to read or implement it."
  status: "unknown"
  evidence_ids: ["ev-006"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Specification text published openly under the W3C Software and Document License.
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "W3C Recommendation v2.0, 15 May 2025; supersedes the v1.1 data model for new deployments while v1.1 ecosystems persist."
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
    - {statement: "You build issuer, holder (wallet), or verifier systems and need the normative credential/presentation data model and verification algorithm.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You must express issuer claims about a subject in a tamper-evident, machine-verifiable form (for example education or licence credentials).", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You only need portable identifiers/resolution; that layer is the separate W3C Decentralized Identifiers specification, which VCs do not depend on.", evidence_ids: ["ev-001"]}
    - {statement: "You need federated user sign-in; OpenID Connect handles authentication, while VCs express verifiable claims exchanged in an issuer-holder-verifier model.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Interoperable, privacy-aware credential exchange without a central identity provider, traded against securing-mechanism and business-rule complexity.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: resource:did-specification
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Specification text only; verification proves authenticity/currency of a credential, never the truth of its claims, so verifiers must apply their own policies."
evidence:
  - {id: "ev-001", claim: "The W3C Verifiable Credentials Data Model v2.0 Recommendation (15 May 2025) specifies an extensible credential data model, securing mechanisms, and an issuer-holder-verifier ecosystem.", source_url: "https://www.w3.org/TR/vc-data-model-2.0/", source_tier: "tier1_official_primary", version_scope: "Verifiable Credentials Data Model v2.0", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The w3c/vc-data-model repository is the W3C Verifiable Credentials v2.0 specification source, linked from the Recommendation feedback/commit history.", source_url: "https://github.com/w3c/vc-data-model", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to resource:verifiable-credentials: links.documentation (source: https://github.com/w3c/vc-data-model).'
    source_url: https://github.com/w3c/vc-data-model
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:verifiable-credentials: license.spdx (source: https://raw.githubusercontent.com/w3c/vc-data-model/HEAD/LICENSE.md).'
    source_url: https://raw.githubusercontent.com/w3c/vc-data-model/HEAD/LICENSE.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with resource:did-specification for resource:verifiable-credentials: VC Data Model spec: "many verifiable credentials will use DIDs, and software libraries implementing this specification will need to resolve DIDs"…'
    source_url: https://w3c.github.io/vc-data-model/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/w3c/vc-data-model). w3c/vc-data-model LICENSE.md states all documents are licensed under the W3C Software and Document License.'
    source_url: https://github.com/w3c/vc-data-model
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow W3C document terms for reproduction."
  - "Securing mechanisms (for example Data Integrity proofs and JOSE/COSE enveloping proofs) are separate specifications; record which profiles and versions your implementation targets, including v1.1 interop needs."
spec:
  resource_subtype: "open_standard"
  format: "W3C Recommendation HTML specification (core data model for credentials/presentations, JSON-LD syntax, media types, verification algorithms)"
  intended_audience: "Verifiable-credential implementers, wallet/issuer/verifier engineers, identity architects"
  standard_body: "W3C"
  spec_version: "Verifiable Credentials Data Model v2.0"
  last_major_update: null
---

# Verifiable Credentials
## Overview
Verifiable Credentials Data Model v2.0 is the W3C standard for expressing a set of claims made by an issuer about a subject (such as a driver's licence or education certificate) in a tamper-evident, cryptographically verifiable form. It defines credentials and presentations, an issuer-holder-verifier ecosystem, required/optional properties, syntaxes (JSON-LD, with application/vc and application/vp media types), and a verification algorithm. Verification proves a credential's authenticity and currency; it does not prove the truth of the claims inside it.

## When to use
- You build issuer, holder (wallet), or verifier systems and need the normative credential/presentation data model and verification algorithm.
- You must express issuer claims about a subject in a tamper-evident, machine-verifiable form (for example education or licence credentials).

## When to avoid
- You only need portable identifiers/resolution; that layer is the separate W3C Decentralized Identifiers specification, which VCs do not depend on.
- You need federated user sign-in; OpenID Connect handles authentication, while VCs express verifiable claims exchanged in an issuer-holder-verifier model.

## Installation and setup
Nothing to install; read the Recommendation or clone the specification sources:

```bash
git clone https://github.com/w3c/vc-data-model.git
cd vc-data-model && ls
```

Building a working system additionally requires chosen securing-mechanism libraries and trust/business rules outside this document.

## Configuration and usage
A credential minimally carries context/types, an issuer, a credentialSubject with claims, and a securing proof so a verifier can check it:

```json
{
  "@context": ["https://www.w3.org/ns/credentials/v2"],
  "type": ["VerifiableCredential"],
  "issuer": "did:example:issuer-1",
  "credentialSubject": { "id": "did:example:subject-1", "alumniOf": "Example University" }
}
```

The snippet is a data-model sketch, not a valid secured credential: add validity period, status, and a securing mechanism per Section 4.12.

## Limitations and trade-offs
- Interoperable, privacy-aware credential exchange without a central identity provider, traded against securing-mechanism and business-rule complexity.
- Verifiability is not truth: verifiers still need issuer trust policy, status/revocation checks, and claim validation for their use case.
- Rich privacy features (selective disclosure, unlinkability) depend on choosing compatible profiles and implementations.

## Security and trust
- Specification text only; verification proves authenticity/currency of a credential, never the truth of its claims, so verifiers must apply their own policies.
- Check issuer trust, proof verification material, validity period, and credential status on every presentation; expect replay/cloning attacks the spec enumerates.
- Minimise disclosed claims: presenting extra attributes increases correlation and privacy risk for holders.

## Version notes
- Verifiable Credentials Data Model v2.0 is the W3C Recommendation dated 15 May 2025 in this record; v1.1 remains widely deployed.
- Record data-model version plus securing-mechanism profiles your deployment inter-operates with.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | W3C VC Data Model v2.0 Recommendation: data model, ecosystem, verification | w3.org | 2026-12-11 |
| `ev-002` | W3C vc-data-model specification repository | github.com | 2026-12-11 |

**Unknowns:** No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow W3C document terms for reproduction. Securing mechanisms (for example Data Integrity proofs and JOSE/COSE enveloping proofs) are separate specifications; record which profiles and versions your implementation targets, including v1.1 interop needs.
