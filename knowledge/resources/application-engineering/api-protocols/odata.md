---
schema_version: "2.0.0"
id: "tech:odata"
record_revision: 2
kind: "engineering_resource"
name: "OData"
aliases: ["Open Data Protocol"]
summary: "OASIS standard protocol for building and consuming RESTful data APIs with rich querying, entity models, and JSON or XML representations over HTTP."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-standard", "api-first", "typed"]
maintainer: {name: "OASIS", type: "foundation", url: "https://www.odata.org"}
links: {official_site: "https://www.odata.org", documentation: "https://www.odata.org/documentation/", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: LicenseRef-OASIS-Document-License
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Published OASIS standard; implementations are typically free and open source or part of enterprise platforms."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["browser", "cloud", "cross-platform"]
languages: ["JSON", "XML"]
software_status:
  state: "active"
  replaced_by: null
  note: "OData V4.01 is the current OASIS edition family referenced by odata.org; check the OASIS site for the edition you implement."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You expose structured entity data over REST and want standard filtering, ordering, paging, and projection query options.", evidence_ids: ["ev-002"]}
    - {statement: "Enterprise data services built on OData tooling need interoperable entity models and metadata documents.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a client-selected typed query language like GraphQL rather than resource URLs with query options.", evidence_ids: ["ev-002"]}
    - {statement: "Your API is simple CRUD with no rich querying, where plain REST conventions are enough.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "OData standardizes rich data querying over HTTP, traded against URL complexity and a smaller general-purpose ecosystem.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:graphql", relation: "alternative_to", status: "conditional", conditions: "GraphQL lets clients select fields over one typed endpoint; OData exposes entities with standard query options over HTTP.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grpc", relation: "alternative_to", status: "conditional", conditions: "gRPC is binary service RPC over HTTP/2; OData is an HTTP data protocol with JSON or XML entity representations.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:soap", relation: "alternative_to", status: "conditional", conditions: "SOAP defines XML RPC contracts with WSDL; OData exposes RESTful entities with standard query options.", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "OData has no built-in auth: authenticate at the HTTP layer, bound $filter and paging options server-side, and validate every query option against an allowlist."
evidence:
  - {id: "ev-001", claim: "OData presents the Open Data Protocol at odata.org as an OASIS standard for RESTful data APIs.", source_url: "https://www.odata.org", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "OData documentation defines entity models, URL conventions, query options, and JSON/XML representations for V4 services.", source_url: "https://www.odata.org/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official OASIS OData V4.01 Part 1 Protocol document defines the OData RESTful data protocol, entities, and URL conventions."
    source_url: "https://docs.oasis-open.org/odata/odata/v4.01/odata-v4.01-part1-protocol.html"
    source_tier: "tier1_official_primary"
    version_scope: "4.01"
    observed_at: "2026-12-15"
unknowns:
  - "Exact current OASIS OData edition and errata were not pinned in this revision; check docs.oasis-open.org for the edition implemented."
  - "Exact implementation profiles (for example SAP Gateway or Microsoft Dynamics) were not verified in this revision."
spec:
  resource_subtype: "open_standard"
  format: "RESTful data protocol specification (entity model, URL conventions, query options, JSON/XML payloads)"
  intended_audience: "Data API designers and OData service/client implementers"
  standard_body: "OASIS"
  spec_version: null
  last_major_update: null
---

# OData

## Overview
OData is the Open Data Protocol, an OASIS standard for data APIs over HTTP.
Services expose entity types, entity sets, and navigation relationships.
Clients query with URL conventions such as `$filter`, `$select`, and `$orderby`.
Responses are JSON or XML representations with metadata documents.
The protocol standardizes rich querying instead of inventing per-API parameters.
Enterprise platforms commonly implement OData V4 services.

## When to use
- Entity data APIs needing server-driven filtering, paging, and projection.
- Enterprise integrations whose tooling already expects OData services.
- Line-of-business APIs exposing structured models with metadata.
- Clients that benefit from standard query options across endpoints.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Client-shaped responses, where GraphQL field selection fits better.
- Simple CRUD APIs with no rich querying requirements.
- Binary streaming or RPC workloads needing gRPC-style framing.
- Public APIs where OData URL complexity hurts discoverability.

## Installation and setup
OData is a specification, not an installable package.
Adopt it through a server or client library for your platform.
Query an entity set with standard query options:

```bash
curl -s "https://example.com/odata/Products?$filter=Price%20gt%2020&$select=Name,Price&$orderby=Price&$top=10"
```

## Configuration and usage
A minimal OData V4 JSON entity response shape:

```json
{
  "@odata.context": "https://example.com/odata/$metadata#Products",
  "value": [
    { "ID": 1, "Name": "Widget", "Price": 25.0 }
  ]
}
```

Address entities and navigation properties with URL paths:

```text
/Products(1)
/Products?$filter=Price gt 20
/Customers(1)/Orders?$expand=Items
```

## Limitations and trade-offs
- Rich `$filter` URLs are powerful but become complex and hard to cache.
- Server-side query limits must be engineered to prevent abusive filters.
- The general-purpose ecosystem is smaller than plain REST conventions.
- Metadata and entity modelling add up-front design work.

## Security and trust
- Authenticate and authorize at the HTTP layer; OData defines no auth scheme.
- Allowlist query options and bound `$top`, `$skip`, and filter complexity.
- Validate entity keys and navigation paths before data access.
- Pricing claims are evidenced by ev-001; protocol claims by ev-002.

## Version notes
- OData V4.01 is the edition family referenced by odata.org.
- Pin service and client libraries to the same OData edition.
- Exact errata state is not pinned where unverified; see Unknowns.
- Record service metadata versions; clients discover models from `$metadata`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | OData is an OASIS Open Data Protocol standard at odata.org. | https://www.odata.org | 2026-12-11 |
| `ev-002` | OData defines entity models, URL conventions, and query options. | https://www.odata.org/documentation/ | 2026-12-11 |

**Unknowns:** Exact current OASIS OData edition and errata were not pinned in this revision; check docs.oasis-open.org for the edition implemented. Exact implementation profiles (for example SAP Gateway or Microsoft Dynamics) were not verified in this revision.
