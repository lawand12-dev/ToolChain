---
schema_version: "2.0.0"
id: "tech:soap"
record_revision: 2
kind: "engineering_resource"
name: "SOAP"
aliases: ["Simple Object Access Protocol"]
summary: "W3C XML messaging protocol for RPC-style service calls using envelope, header, and body messages with WSDL contracts in enterprise service stacks."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-standard", "rpc", "messaging", "api-first"]
maintainer: {name: "W3C", type: "foundation", url: "https://www.w3.org"}
links: {official_site: "https://www.w3.org/TR/soap12-part1/", documentation: "https://www.w3.org/TR/soap12-part2/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: LicenseRef-W3C-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Published W3C standard; implementations are typically free and open source or part of enterprise platforms."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["cloud", "cross-platform", "linux", "macos", "windows"]
languages: ["XML"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "SOAP 1.2 is a stable W3C Recommendation maintained for enterprise interoperability; new public APIs usually choose REST, GraphQL, or gRPC."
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
    - {statement: "You integrate with enterprise SOAP services that publish WSDL contracts and expect envelope-based XML messaging.", evidence_ids: ["ev-002"]}
    - {statement: "Your platform stack already standardizes on WS-* specifications for security, transactions, or reliable messaging.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are designing a new public API; REST, GraphQL, or gRPC usually give simpler tooling and debugging.", evidence_ids: ["ev-002"]}
    - {statement: "Your clients are browsers or mobile apps needing small payloads and simple HTTP semantics.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "SOAP gives formal WSDL contracts and enterprise interoperability, traded against verbose XML payloads and heavy tooling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "alternative_to", status: "conditional", conditions: "gRPC uses binary HTTP/2 with Protobuf contracts; SOAP uses XML envelopes with WSDL contracts over HTTP.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:jsonrpc", relation: "alternative_to", status: "conditional", conditions: "JSON-RPC is minimal JSON method calls; SOAP is a formal XML envelope protocol with WSDL-described services.", evidence_ids: ["ev-002"]}
  - target_id: "tech:graphql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "GraphQL exposes a typed query schema over HTTP while SOAP uses XML envelopes with WSDL-described services."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "SOAP stacks must disable XXE in XML parsers, validate envelopes against the WSDL, and layer WS-Security or TLS plus auth; the base protocol defines no authentication."
evidence:
  - {id: "ev-001", claim: "W3C SOAP 1.2 Part 1 defines the SOAP messaging framework, envelope, header blocks, and processing model.", source_url: "https://www.w3.org/TR/soap12-part1/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "W3C SOAP 1.2 Part 2 defines adjuncts including HTTP binding and related XML processing requirements.", source_url: "https://www.w3.org/TR/soap12-part2/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official W3C document licence page describes the terms for W3C documents including the SOAP 1.2 Recommendation."
    source_url: "https://www.w3.org/copyright/document-license-2023/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact interoperability profiles (for example WS-I Basic Profile) applicable per deployment were not pinned in this revision."
  - "Exact current W3C errata state was not pinned in this revision; check the W3C SOAP 1.2 Recommendations."
spec:
  resource_subtype: "open_standard"
  format: "XML SOAP envelope messaging protocol specification (Part 1 messaging framework, Part 2 adjuncts)"
  intended_audience: "Enterprise service designers and SOAP client/server implementers"
  standard_body: "W3C"
  spec_version: null
  last_major_update: null
---

# SOAP

## Overview
SOAP is the Simple Object Access Protocol from the W3C.
Messages are XML envelopes with an optional header and a body.
Services are formally described with WSDL contracts.
SOAP 1.2 split the specification into Part 1 and Part 2.
Part 1 defines the messaging framework and processing model.
Part 2 defines adjuncts such as the HTTP binding.

## When to use
- Integrating enterprise services that only expose SOAP/WSDL endpoints.
- Java or .NET enterprise stacks standardized on WS-* specifications.
- B2B partners contractually requiring SOAP interoperability.
- Long-lived integrations where formal contracts ease governance.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- New public APIs designed from a blank sheet.
- Browser and mobile clients needing compact, simple payloads.
- Teams without XML tooling experience on staff.
- Streaming workloads where HTTP/2 binary RPC fits better.

## Installation and setup
SOAP is a specification, not an installable package.
Adopt it through a SOAP stack for your platform, such as JAX-WS or WCF-era tooling.
Validate parsers against XXE before accepting untrusted envelopes:

```bash
curl -s "https://example.com/service?wsdl" | head -c 2000
```

Inspect the WSDL contract before generating a client stub.
Confirm operation names, faults, and binding style from the WSDL.
Generate stubs only with a pinned SOAP stack version.

## Configuration and usage
A minimal SOAP 1.2 envelope calling an operation in the body:

```xml
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope">
  <soap:Header/>
  <soap:Body>
    <GetStockPrice xmlns="http://example.com/stocks">
      <Symbol>MSFT</Symbol>
    </GetStockPrice>
  </soap:Body>
</soap:Envelope>
```

Add WS-Security headers only when the partner contract requires them:

```xml
<soap:Header>
  <wsse:Security xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
    <wsse:UsernameToken>
      <wsse:Username>service-user</wsse:Username>
    </wsse:UsernameToken>
  </wsse:Security>
</soap:Header>
```

Header blocks are how SOAP carries quality-of-service metadata.
Each header block may require processing or be marked must-understand.
Keep extensions profiled; unprofiled WS-* stacks fail interoperability.

## Limitations and trade-offs
- XML envelopes are verbose compared with JSON or binary RPC payloads.
- WSDL-first tooling is powerful but heavyweight for small teams.
- WS-* extensions fragment interoperability without strict profiles.
- Browser debugging of SOAP traffic is painful without tooling.

## Security and trust
- Disable external entities (XXE) in every XML parser on the path.
- Validate envelopes and payloads against the published WSDL.
- Layer TLS plus WS-Security or application auth; base SOAP has neither.
- Pricing claims are evidenced by ev-001; protocol claims by ev-002.

## Version notes
- SOAP 1.2 is the current W3C Recommendation line (Parts 1 and 2).
- SOAP 1.1 remains common in legacy estates; do not mix assumptions.
- Exact errata state is not pinned where unverified; see Unknowns.
- Pin SOAP stacks and generated stubs to one specification edition.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | SOAP 1.2 Part 1 defines the messaging framework and envelope model. | https://www.w3.org/TR/soap12-part1/ | 2026-12-11 |
| `ev-002` | SOAP 1.2 Part 2 defines adjuncts including the HTTP binding. | https://www.w3.org/TR/soap12-part2/ | 2026-12-11 |

**Unknowns:** Exact interoperability profiles (for example WS-I Basic Profile) applicable per deployment were not pinned in this revision. Exact current W3C errata state was not pinned in this revision; check the W3C SOAP 1.2 Recommendations.
