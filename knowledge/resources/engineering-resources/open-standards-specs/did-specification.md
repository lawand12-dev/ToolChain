---
schema_version: "2.0.0"
id: "resource:did-specification"
record_revision: 2
kind: "engineering_resource"
name: "DID Specification (W3C)"
aliases: ["did-core", "Decentralized Identifiers (DIDs) v1.0"]
summary: "W3C Recommendation v1.0 specifying decentralized identifier syntax, DID documents, verification methods, resolution, and DID methods for verifiable decentralized identity."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference", "auth", "security"]
maintainer:
  name: "W3C"
  type: "foundation"
  url: "https://www.w3.org"
external_ids:
  github_repo: "w3c/did-core"
links:
  official_site: "https://www.w3.org/TR/did-core/"
  documentation: https://www.w3.org/TR/did/upcoming
  repository: "https://github.com/w3c/did-core"
  changelog: null
license:
  spdx: LicenseRef-W3C-Software-and-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "W3C Recommendation published under the W3C Software and Document License; no purchase is required to read or implement the specification."
  status: "unknown"
  evidence_ids: ["ev-006"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Specification text published openly under the W3C Software and Document License.
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "W3C Recommendation, 19 July 2022 (Decentralized Identifiers (DIDs) v1.0); editor's draft and errata continue in the W3C repository."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
    - {statement: "You implement a DID resolver, DID URL dereferencer, or a new DID method and need the normative syntax, data model, and operations.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You produce or consume DID documents (core properties, verification methods, services) in JSON or JSON-LD representations.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need to issue or verify credential claims; that data model is the separate W3C Verifiable Credentials specification.", evidence_ids: ["ev-001"]}
    - {statement: "You need federated sign-in through an identity provider; that deployment model is OpenID Connect over OAuth 2.0, not controller-controlled DIDs.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Identifier control without a central registry, traded against per-method interoperability work and privacy/correlation risks implementers must manage.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: resource:verifiable-credentials
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: resource:json-schema-specification
    relation: works_with
    conditions: "DID documents and related verifiable data are expressed in JSON that can be described and validated with JSON Schema."
    status: conditional
    evidence_ids: ["ev-001"]
  - target_id: resource:openid-connect-specification
    relation: works_with
    conditions: "Both define decentralized and federated identity layers; DIDs identify subjects without a central issuer while OpenID Connect builds authentication on OAuth 2.0 providers."
    status: conditional
    evidence_ids: ["ev-001"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Specification text only; implementations must protect verification-method private keys and follow the spec security/privacy considerations when resolving DIDs."
evidence:
  - {id: "ev-001", claim: "The W3C Decentralized Identifiers (DIDs) v1.0 Recommendation (19 July 2022) specifies DID syntax, a common data model, core properties, representations, operations, and resolution.", source_url: "https://www.w3.org/TR/did-core/", source_tier: "tier1_official_primary", version_scope: "Decentralized Identifiers (DIDs) v1.0", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The w3c/did-core repository is the W3C specification source for Decentralized Identifier Specification v1.0, linked from the Recommendation feedback/commit history.", source_url: "https://github.com/w3c/did-core", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The w3c/did GitHub repository is the W3C Decentralized Identifier Specification repository."
    source_url: "https://github.com/w3c/did"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official w3c/did-core LICENSE.md states documents in the repository are licensed under the W3C Software and Document License."
    source_url: "https://raw.githubusercontent.com/w3c/did-core/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The W3C DID specification page references Verifiable Credentials in the DID ecosystem."
    source_url: "https://www.w3.org/TR/did/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/w3c/did-core). w3c/did-core LICENSE.md states all documents are licensed under the W3C Software and Document License, and the W3C Recommenda…'
    source_url: https://github.com/w3c/did-core
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow W3C document terms for reproduction/permissive document licence."
  - "Concrete DID methods are separate specifications evolving outside this core document; record the exact method specification and version your implementation targets."
spec:
  resource_subtype: "open_standard"
  format: "W3C Recommendation HTML specification (DID/DID-URL syntax, data model, core properties, JSON/JSON-LD representations, resolution, DID methods)"
  intended_audience: "Decentralized-identity engineers, DID method/resolver implementers, identity architects"
  standard_body: "W3C"
  spec_version: "Decentralized Identifiers (DIDs) v1.0"
  last_major_update: null
---

# DID Specification (W3C)
## Overview
The DID Specification defines Decentralized Identifiers: URIs of the form did:method:identifier that an entity can control without a central registry, identity provider, or certificate authority. A DID resolves to a DID document expressing cryptographic verification methods and services so the controller can prove control. The W3C Recommendation v1.0 (19 July 2022) normatively specifies DID and DID URL syntax, the common data model, core properties, JSON/JSON-LD representations, resolution, and requirements for DID method specifications.

## When to use
- You implement a DID resolver, DID URL dereferencer, or a new DID method and need the normative syntax, data model, and operations.
- You produce or consume DID documents (core properties, verification methods, services) in JSON or JSON-LD representations.

## When to avoid
- You need to issue or verify credential claims; that data model is the separate W3C Verifiable Credentials specification.
- You need federated sign-in through an identity provider; that deployment model is OpenID Connect over OAuth 2.0, not controller-controlled DIDs.

## Installation and setup
Nothing to install; read the Recommendation or clone the specification sources:

```bash
git clone https://github.com/w3c/did-core.git
cd did-core && ls
```

Resolution in real systems still requires a concrete DID method implementation and a verifiable data registry behind it.

## Configuration and usage
A minimal DID document carries an id plus verification relationships whose keys the controller holds privately:

```json
{
  "id": "did:example:123456789abcdefghi",
  "authentication": [{
    "id": "did:example:123456789abcdefghi#keys-1",
    "type": "Ed25519VerificationKey2020",
    "controller": "did:example:123456789abcdefghi",
    "publicKeyMultibase": "zH3C2AVvLMv6gmMNam3uVAjZpfkcJCwDwnZn6z3wXmqPV"
  }]
}
```

Example keys are illustrative only: never publish private keys, and validate method-specific rules in the method specification you implement.

## Limitations and trade-offs
- Identifier control without a central registry, traded against per-method interoperability work and privacy/correlation risks implementers must manage.
- The spec is technology-agnostic by design, so security and availability depend entirely on the chosen DID method and registry.
- Human-friendly names are deliberately not solved by DIDs; discovery and user experience need additional layers.

## Security and trust
- Specification text only; implementations must protect verification-method private keys and follow the spec security/privacy considerations when resolving DIDs.
- Treat DID documents fetched from untrusted resolvers as untrusted input: verify proofs against the document's verification methods.
- Minimise correlation: reusing one DID across contexts can leak linkability, a risk the specification's privacy section details.

## Version notes
- Decentralized Identifiers (DIDs) v1.0 is the W3C Recommendation (19 July 2022); no newer numbered core version is pinned in this record.
- Follow the W3C repository/errata for editorial fixes, and pin the DID method specification version you target.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | W3C DID v1.0 Recommendation: syntax, data model, representations, resolution | w3.org | 2026-12-11 |
| `ev-002` | W3C did-core specification repository | github.com | 2026-12-11 |

**Unknowns:** No single SPDX licence expression was verified for this specification for this record on 2026-12-11; follow W3C document terms for reproduction/permissive document licence. Concrete DID methods are separate specifications evolving outside this core document; record the exact method specification and version your implementation targets.
