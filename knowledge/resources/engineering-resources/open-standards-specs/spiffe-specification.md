---
schema_version: "2.0.0"
id: "resource:spiffe-specification"
record_revision: 1
kind: "engineering_resource"
name: "SPIFFE specification"
aliases: ["SPIFFE", "SPIFFE ID", "SVID"]
summary: "Open standard defining SPIFFE IDs and SVIDs (X.509 and JWT) for strongly attested workload identity in distributed systems."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "security", "reference"]
maintainer:
  name: "SPIFFE contributors"
  type: "community"
  url: "https://github.com/spiffe"
external_ids:
  github_repo: "spiffe/spiffe"
links:
  official_site: "https://spiffe.io/"
  documentation: https://spiffe.io/docs/latest/try/
  repository: "https://github.com/spiffe/spiffe"
  changelog: "https://github.com/spiffe/spiffe/releases"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open specification from the SPIFFE project; no purchase required to read or implement it."
  status: "unknown"
  evidence_ids: ["ev-005"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Apache-2.0 licensed specification repository.
platforms: ["cross-platform"]
software_status:
  state: "active"
  note: "Workload-identity standard (SPIFFE ID, X.509 SVID, JWT SVID) implemented by SPIRE and other identity/control-plane tooling."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Services must authenticate workloads by attested identity (for example Kubernetes/container/platform attestation) rather than shared static secrets.", evidence_ids: ["ev-002"]}
    - {statement: "You issue short-lived X.509 or JWT identity documents (SVIDs) bound to a SPIFFE ID for mTLS/service-to-service auth.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You only authenticate human users; SPIFFE identifies workloads/software processes, not people or sessions.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot run/operate an identity control plane; a static credential or cloud IAM role may be the pragmatic fit.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Standard, portable workload identity across platforms, traded against operating attestation/issuance infrastructure correctly.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:istio
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "SVIDs are bearer identity documents: protect private keys, keep lifetimes short, validate trust bundles, and bind authorization to SPIFFE ID plus attested selectors."
evidence:
  - {id: "ev-001", claim: "The official spiffe/spiffe repository publishes the SPIFFE specification documents defining SPIFFE IDs and SVIDs.", source_url: "https://github.com/spiffe/spiffe", source_tier: "tier1_official_primary", version_scope: "current spec", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official SPIFFE website presents SPIFFE as the standard for workload identity in distributed systems.", source_url: "https://spiffe.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms spiffe/spiffe license Apache-2.0 (accessed 2026-12-12).","source_url":"https://github.com/spiffe/spiffe/releases/latest","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:spiffe-specification: links.documentation (source: https://spiffe.io/docs/latest/try/).'
    source_url: https://spiffe.io/docs/latest/try/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/spiffe/spiffe). spiffe/spiffe LICENSE fetched via GitHub MCP is the Apache License, Version 2.0.'
    source_url: https://github.com/spiffe/spiffe
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:istio for resource:spiffe-specification: Official Istio SPIRE integration docs: ''To enable Istio to federate SPIFFE identities through SPIRE integration, consult SPIRE Agent SDS configuration''…'
    source_url: https://istio.io/latest/docs/ops/integrations/spire/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression of the specification repository was not pinned for this record on 2026-12-11; confirm in the repository before redistributing spec text."
  - "Latest stable specification version was not pinned for this record; declare the SPIFFE/SVID versions your issuers and verifiers implement."
spec:
  resource_subtype: "open_standard"
  format: "Specification documents defining SPIFFE ID format and X.509/JWT SVID profiles"
  intended_audience: "Platform/security engineers, service-mesh and identity implementers, backend architects"
  standard_body: "SPIFFE community"
  spec_version: null
  last_major_update: null
---

# SPIFFE specification
## Overview
SPIFFE is an open standard for workload identity in distributed systems. It defines a universal SPIFFE ID format for workloads and SVIDs — short-lived identity documents issued as X.509 certificates or JWTs — that a control plane grants only after attesting the workload (for example by node, container, or platform selectors). Services then authenticate peers by validated SVID and authorize by SPIFFE ID.

## When to use
- Services must authenticate workloads by attested identity (for example Kubernetes/container/platform attestation) rather than shared static secrets.
- You issue short-lived X.509 or JWT identity documents (SVIDs) bound to a SPIFFE ID for mTLS/service-to-service auth.

## When to avoid
- You only authenticate human users; SPIFFE identifies workloads/software processes, not people or sessions.
- You cannot run/operate an identity control plane; a static credential or cloud IAM role may be the pragmatic fit.

## Installation and setup
Nothing to install for the specification itself; adopt an implementation/control plane that issues SVIDs per the spec, such as SPIRE in Kubernetes/container environments:

```bash
# no spec package to install: deploy an identity control plane (e.g. SPIRE) per its docs,
# then workloads fetch short-lived SVIDs bound to their SPIFFE IDs
```

## Configuration and usage
Register workloads by SPIFFE ID plus attestation selectors, fetch/rotate SVIDs before expiry, and authorize peers by validated identity rather than network location:

```text
workload: spiffe://example.org/ns/prod/sa/payments-api
identity document: X.509 SVID (mTLS) or JWT SVID (API call)
authorize: SPIFFE ID and attested selectors, not source IP alone
```

Keep trust-bundle validation and clock-skew handling explicit; expired or untrusted SVIDs must fail closed.

## Limitations and trade-offs
- Identity only: SPIFFE attests who/what a workload is; authorization policy remains your application's job.
- Attestation quality caps security: weak selectors (for example mutable names) emanate weak identity guarantees.
- Running issuance/rotation infrastructure is real operational work compared with long-lived static secrets.

## Security and trust
- Protect SVID private keys/endpoints: a stolen SVID is a usable workload identity until expiry, so keep lifetimes short.
- Validate the full chain/trust bundle and SPIFFE ID format on every peer; never trust a self-asserted ID claim.
- Log SPIFFE IDs (not key material) for audit, and immediately deregister compromised workloads.

## Version notes
- No numbered latest_stable spec version is recorded; pin the SPIFFE/SVID spec versions your tooling implements.
- Licence expression was not pinned in this record; verify against the repository LICENSE.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official SPIFFE specification repository | github.com | 2026-12-11 |
| `ev-002` | Official SPIFFE website | spiffe.io | 2026-12-11 |

**Unknowns:** Exact licence expression of the specification repository was not pinned for this record on 2026-12-11; confirm in the repository before redistributing spec text. Latest stable specification version was not pinned for this record; declare the SPIFFE/SVID versions your issuers and verifiers implement.
