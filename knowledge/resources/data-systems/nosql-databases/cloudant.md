---
schema_version: "2.0.0"
id: tech:cloudant
record_revision: 2
kind: cloud_service
name: "IBM Cloudant"
aliases: []
summary: "IBM managed CouchDB-compatible JSON document database service providing HTTP APIs, replication, and search for distributed applications."
primary_category: data-systems
subcategory: nosql-databases
tags: ["nosql", "managed-saas", "api-first", "distributed-systems"]
maintainer:
  name: "IBM"
  type: company
  url: "https://www.ibm.com"
links:
  official_site: "https://www.ibm.com/products/cloudant"
  documentation: "https://cloud.ibm.com/docs/cloudant"
  repository: "https://github.com/IBM/cloudant-python-sdk"
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "IBM Cloudant is a proprietary IBM Cloud managed service billed by usage; pricing tiers were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Based on provisioned throughput capacity and storage, pro-rated hourly; first 20 GB storage free with Standard plan, overage /bin/bash.0014 per GB per hour (approx. /GB/month).
platforms: ["cloud"]
languages: ["REST", "JSON"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "Applications needing a managed CouchDB-compatible document store with HTTP APIs and multi-region replication on IBM Cloud.", evidence_ids: ["ev-002"]}
    - {statement: "Offline-first and edge data sync designs that benefit from CouchDB-style replication semantics.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a self-hosted document database, complex multi-document transactions, or non-IBM cloud portability.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Cloudant removes CouchDB operations, at the cost of IBM Cloud identity, provisioning, and API differences from self-hosted CouchDB.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:couchdb, relation: alternative_to, status: conditional, conditions: "Both store JSON documents over HTTP; Cloudant is IBM managed CouchDB-compatible service while CouchDB is a self-hosted database.", evidence_ids: ["ev-002"]}
  - {target_id: tech:cosmosdb, relation: alternative_to, status: conditional, conditions: "Both are managed distributed document services; Cloudant follows the CouchDB replication model while Cosmos DB offers multiple APIs on Azure.", evidence_ids: ["ev-002"]}
  - {target_id: tech:couchbase, relation: alternative_to, status: conditional, conditions: "IBM Cloudant and Couchbase both provide distributed document databases; Cloudant is IBM managed and CouchDB-compatible.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope IBM Cloud API keys and IAM roles per application, use TLS everywhere, and avoid embedding account keys in clients."
lock_in:
  level: high
  notes: "CouchDB-compatible replication helps, but IBM Cloud provisioning, IAM, and service limits bind operations to IBM."
evidence:
  - {id: ev-001, claim: "IBM describes Cloudant as a managed NoSQL document database service compatible with CouchDB.", source_url: https://www.ibm.com/products/cloudant, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official IBM Cloudant documentation covers provisioning, documents, replication, queries, and search.", source_url: https://cloud.ibm.com/docs/cloudant, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official IBM Cloudant Python SDK repository presents a client library that interacts with the IBM Cloudant APIs."
    source_url: "https://github.com/IBM/cloudant-python-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:cloudant: pricing.tiers (source: https://cloud.ibm.com/docs/Cloudant?topic=Cloudant-faq-pricing&locale=en).'
    source_url: https://cloud.ibm.com/docs/Cloudant?topic=Cloudant-faq-pricing&locale=en
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Cloudant pricing tiers, capacity units, and regional availability were not verified in this record."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API"]
  auth_methods: ["IBM Cloud IAM", "API keys"]
---

# IBM Cloudant

## Overview
IBM Cloudant is IBM's managed, CouchDB-compatible JSON document database. Applications store documents over HTTP, build query and text indexes, and replicate databases between regions for distributed and offline-tolerant designs.

## When to use
- Applications needing a managed CouchDB-compatible document store with HTTP APIs and multi-region replication on IBM Cloud.
- Offline-first and edge data sync designs that benefit from CouchDB-style replication semantics.

## When to avoid
- You need a self-hosted document database, complex multi-document transactions, or non-IBM cloud portability.

## Installation and setup
```bash
# Create a database over the Cloudant REST API with an IAM API key:
curl -X PUT "https://ACCOUNT.cloudantnosqldb.appdomain.cloud/orders" -u "apikey:API_KEY"
```

## Configuration and usage
```bash
curl -X PUT "https://ACCOUNT.cloudantnosqldb.appdomain.cloud/orders/doc-1" -u "apikey:API_KEY" -H 'Content-Type: application/json' -d '{"amount": 19.99}'
```

## Limitations and trade-offs
- Cloudant removes CouchDB operations, at the cost of IBM Cloud identity, provisioning, and API differences from self-hosted CouchDB.
- CouchDB compatibility eases tooling reuse, but provisioning, query indexes, and replication topology remain IBM Cloud specific.

## Security and trust
- Scope IBM Cloud API keys and IAM roles per application, use TLS everywhere, and avoid embedding account keys in clients.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Cloudant pricing tiers, capacity units, and regional availability were not verified in this record.
