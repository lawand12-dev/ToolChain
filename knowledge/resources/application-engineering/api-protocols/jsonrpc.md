---
schema_version: "2.0.0"
id: "tech:jsonrpc"
record_revision: 2
kind: "engineering_resource"
name: "JSON-RPC"
aliases: ["JSON-RPC 2.0"]
summary: "Lightweight remote procedure call protocol using JSON-encoded requests, responses, and notifications over transports such as HTTP and WebSockets."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-standard", "rpc", "api-first"]
maintainer: {name: "JSON-RPC community", type: "community", url: "https://www.jsonrpc.org"}
links: {official_site: "https://www.jsonrpc.org", documentation: "https://www.jsonrpc.org/specification", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: LicenseRef-JSON-RPC-Specification-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Published open specification; implementations are typically free and open source."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["browser", "cloud", "cross-platform", "edge"]
languages: ["JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "JSON-RPC 2.0 is the widely implemented specification edition; check the specification site for errata."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You need simple method-call RPC over JSON without schema generators, binary framing, or a query language.", evidence_ids: ["ev-002"]}
    - {statement: "Your tools, editors, or internal services already speak JSON-RPC and you should implement the same wire format.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a strongly typed schema, streaming, or code generation across polyglot services; gRPC or GraphQL fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your API is public and needs resource semantics, HTTP caching, and discoverability that REST provides directly.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "JSON-RPC is minimal and debuggable as plain JSON, but typing, versioning, and auth must be designed by the implementer.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "alternative_to", status: "conditional", conditions: "gRPC adds Protobuf contracts, HTTP/2 streaming, and generated stubs; JSON-RPC is manual JSON method calls.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:graphql", relation: "alternative_to", status: "conditional", conditions: "GraphQL is a typed client query language over a schema; JSON-RPC dispatches named methods with params.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:websockets", relation: "works_with", status: "conditional", conditions: "JSON-RPC messages are commonly exchanged over WebSocket connections for bidirectional request-response messaging.", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "JSON-RPC has no built-in auth or typing: authenticate transport-side, validate every params payload, and never dispatch method names from untrusted input without an allowlist."
evidence:
  - {id: "ev-001", claim: "JSON-RPC presents its specification at jsonrpc.org as a lightweight RPC protocol using JSON encoding.", source_url: "https://www.jsonrpc.org", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The JSON-RPC specification defines request, response, notification, batch, and error objects with id correlation.", source_url: "https://www.jsonrpc.org/specification", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "JSON-RPC's official specification is published at jsonrpc.org/specification and defines the protocol message objects."
    source_url: "https://www.jsonrpc.org/specification"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact specification errata and edition state were not pinned in this revision; check jsonrpc.org/specification."
  - "Transport bindings and authentication profiles are deployment choices and were not pinned in this revision."
spec:
  resource_subtype: "open_standard"
  format: "JSON request, response, notification, and error-object protocol specification"
  intended_audience: "API designers and JSON-RPC client/server implementers"
  standard_body: "JSON-RPC community (jsonrpc.org)"
  spec_version: null
  last_major_update: null
---

# JSON-RPC

## Overview
JSON-RPC is a lightweight remote procedure call protocol.
Requests are JSON objects naming a method and params.
Responses correlate to requests with a matching `id` value.
Notifications omit the `id` and expect no response.
Error objects use reserved numeric codes for parse and invalid-request cases.
The protocol is transport-agnostic: HTTP and WebSockets are common carriers.

## When to use
- Internal tooling protocols where simple method dispatch is enough.
- Editor and language-server style APIs already based on JSON-RPC.
- Lightweight RPC where payloads must stay readable in logs and curl.
- Pairs of clients and servers you control on both ends.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Polyglot public APIs needing typed contracts and generated clients.
- High-throughput streaming workloads needing binary framing.
- Public resource APIs that benefit from HTTP caching semantics.
- Unauthenticated endpoints exposed directly to untrusted callers.

## Installation and setup
JSON-RPC is a specification, not an installable package.
Adopt it through a client or server library for your language.
Send a request as plain JSON over your chosen transport:

```bash
curl -s -X POST http://localhost:8080/rpc \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"math.sum","params":[1,2]}'
```

## Configuration and usage
Request, response, notification, and error shapes from the specification:

```json
{ "jsonrpc": "2.0", "id": 1, "method": "math.sum", "params": [1, 2] }
{ "jsonrpc": "2.0", "id": 1, "result": 3 }
{ "jsonrpc": "2.0", "method": "ping" }
{ "jsonrpc": "2.0", "id": 1, "error": { "code": -32601, "message": "Method not found" } }
```

Batch requests send an array of request objects in one payload:

```json
[
  { "jsonrpc": "2.0", "id": 1, "method": "math.sum", "params": [1, 2] },
  { "jsonrpc": "2.0", "id": 2, "method": "math.mul", "params": [3, 4] }
]
```

Responses to batch payloads are arrays correlated by `id`.
Notification entries in a batch produce no response entry.
Servers may reject non-array batches depending on the implementation profile.

## Limitations and trade-offs
- No schema, typing, or capability negotiation is built into the protocol.
- Versioning and deprecation of methods are implementer responsibilities.
- Batching and notifications need care with ordering and error handling.
- Plain JSON is debuggable, but verbose for high-frequency binary data.
- Error semantics beyond the reserved codes are entirely application-defined.
- Discoverability is poor: clients must learn method names out of band.

## Security and trust
- Authenticate and authorize at the transport layer; JSON-RPC has none built in.
- Allowlist method names; never reflect caller-supplied methods into dispatch.
- Validate and bound every `params` payload before invoking handlers.
- Pricing claims are evidenced by ev-001; protocol claims by ev-002.

## Version notes
- JSON-RPC 2.0 is the widely implemented specification edition.
- Pin client and server libraries to the specification behaviours they implement.
- Exact errata state is not pinned where unverified; see Unknowns.
- Record method versions in your own API changelog; the protocol has no version field.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | jsonrpc.org presents JSON-RPC as a lightweight JSON RPC protocol. | https://www.jsonrpc.org | 2026-12-11 |
| `ev-002` | The specification defines request, response, notification, and error objects. | https://www.jsonrpc.org/specification | 2026-12-11 |

**Unknowns:** Exact specification errata and edition state were not pinned in this revision; check jsonrpc.org/specification. Transport bindings and authentication profiles are deployment choices and were not pinned in this revision.
