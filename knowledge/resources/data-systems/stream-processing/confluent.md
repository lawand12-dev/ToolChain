---
schema_version: "2.0.0"
id: tech:confluent
record_revision: 2
kind: cloud_service
name: "Confluent Platform"
aliases: ["Confluent"]
summary: "Enterprise streaming platform built on Apache Kafka providing Connect integrations, schema governance, ksqlDB, and managed operations."
primary_category: data-systems
subcategory: stream-processing
tags: ["messaging", "managed-saas", "distributed-systems", "analytics", "sql"]
maintainer:
  name: "Confluent"
  type: company
  url: "https://www.confluent.io"
links:
  official_site: "https://www.confluent.io/"
  documentation: "https://docs.confluent.io/"
  repository: "https://github.com/confluentinc/confluent-platform"
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: paid
  summary: "Confluent Platform and Confluent Cloud are commercial offerings; edition pricing was not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Basic
      price_usd_month: 0
      summary: 'Estimated monthly starting cost $0/month; usage-based billing: first eCKU free, then $0.14/eCKU-hour, $0.05/GB data in/out, and $0.08/GB-month storage. 1,500 partition limit; 5 TB storage limit.'
    - name: Standard
      price_usd_month: 385
      summary: 'Estimated monthly starting cost $385/month; usage-based billing: $0.75/eCKU-hour, $0.035–$0.050/GB data in/out, and $0.08/GB-month storage. 2,500 partition limit; infinite storage.'
    - name: Enterprise
      price_usd_month: 895
      summary: 'Estimated monthly starting cost $895/month; usage-based billing: $1.75–$2.25/eCKU-hour, $0.020–$0.050/GB data in/out, and $0.08/GB-month storage. 96,000 partition limit; infinite storage.'
    - name: Freight
      price_usd_month: 2300
      summary: 'Estimated monthly starting cost $2,300/month; usage-based billing: $2.25/eCKU-hour (minimum 2 eCKUs), $0.014–$0.030/GB data in/out, and $0.03/GB-month storage. 50,000 partition limit; infinite storage.'
platforms: ["linux", "cloud"]
languages: ["Java", "SQL", "Python"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "Kafka estates need Connect integrations, schema registry governance, and managed cluster operations in one platform.", evidence_ids: ["ev-002"]}
    - {statement: "Teams want ksqlDB streaming SQL and enterprise security tooling around Kafka topics.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a fully open-source stack only, or a simple managed Kafka endpoint without platform components.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The platform bundles operations and integrations, at the cost of commercial licensing and Confluent-specific tooling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:kafka, relation: works_with, status: conditional, conditions: "Confluent Platform is built around Apache Kafka clusters and adds Connect, Schema Registry, and ksqlDB around them.", evidence_ids: ["ev-002"]}
  - {target_id: tech:ksqldb, relation: works_with, status: conditional, conditions: "Confluent deployments commonly run ksqlDB for streaming SQL over platform topics.", evidence_ids: ["ev-002"]}
  - {target_id: tech:kinesis, relation: alternative_to, status: conditional, conditions: "Both provide managed streaming ingestion; Confluent centers on Kafka ecosystems while Kinesis is AWS-native.", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Scope Confluent Cloud API keys and service accounts per environment, enable RBAC and encryption, and audit topic ACL changes."
lock_in:
  level: high
  notes: "Commercial platform components, Connectors, and Schema Registry semantics create significant vendor lock-in."
evidence:
  - {id: ev-001, claim: "Confluent publishes Confluent Platform and Confluent Cloud as its enterprise streaming data platform based on Apache Kafka.", source_url: "https://www.confluent.io/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Confluent documentation covers Kafka clusters, Connect, Schema Registry, ksqlDB, and security.", source_url: "https://docs.confluent.io/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Confluent homepage presents its enterprise streaming data platform built on Apache Kafka."
    source_url: "https://www.confluent.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:confluent: pricing.tiers (source: https://www.confluent.io/pricing/).'
    source_url: https://www.confluent.io/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Confluent edition boundaries between self-managed Platform and Confluent Cloud, and pricing tiers, were not verified in this record."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST API", "Kafka APIs", "Connect"]
  auth_methods: ["API keys", "OAuth", "SASL"]
---

# Confluent Platform

## Overview
Confluent Platform is an enterprise distribution built around Apache Kafka. It bundles Kafka brokers with Connect for integrations, Schema Registry for data contracts, ksqlDB for streaming SQL, and control-plane tooling for clusters and topics.

## When to use
- Kafka estates need Connect integrations, schema registry governance, and managed cluster operations in one platform.
- Teams want ksqlDB streaming SQL and enterprise security tooling around Kafka topics.

## When to avoid
- You need a fully open-source stack only, or a simple managed Kafka endpoint without platform components.

## Installation and setup
```bash
# Confluent Cloud is provisioned from the Confluent Cloud console or Terraform provider.
# Self-managed Platform installs via tarball or Kubernetes operators from Confluent repositories.
```

## Configuration and usage
```bash
confluent kafka topic create orders --partitions 12
confluent kafka topic describe orders
confluent pipeline connect create --connector postgres-source
```

## Limitations and trade-offs
- The platform bundles operations and integrations, at the cost of commercial licensing and Confluent-specific tooling.
- Connector and schema governance add platform concepts; costs and limits follow the chosen commercial edition.

## Security and trust
- Scope Confluent Cloud API keys and service accounts per environment, enable RBAC and encryption, and audit topic ACL changes.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted components are vendor-controlled; self-managed Platform versions follow Confluent release cadence.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Confluent edition boundaries between self-managed Platform and Confluent Cloud, and pricing tiers, were not verified in this record.
