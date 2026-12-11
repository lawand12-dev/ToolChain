---
schema_version: "1.0.0"
slug: "mainframe-legacy-data-migration"
title: "Migrating Mainframe and Legacy Data Estates"
domain: "data-architecture"
summary: "Move workloads off COBOL/Db2/Oracle estates incrementally: CDC replication first, API wraps around stored procedures, strangler migrations per application, licensing gates throughout."
symptoms:
  - "Business rules live in COBOL copybooks and Db2 stored procedures nobody dares edit."
  - "A license audit finds unbudgeted cores on Oracle or Db2."
  - "New features require mainframe change windows measured in months."
  - "Data copies for reporting are nightly file drops that silently skew."
pitfalls:
  - title: "Boil the ocean migration"
    detail: "Rewriting decades of COBOL business rules in one program fails on undocumented edge cases. Migrate per application bounded by API contracts."
  - title: "Ignoring license metrics"
    detail: "Oracle/Db2/SAP licensing counts cores, users, and named environments in punitive ways. Virtualization and cloud moves can trigger true-ups; get terms in writing first."
  - title: "Nightly extracts as integration"
    detail: "Batch file drops create day-old truth and silent schema drift. CDC (change data capture) gives incremental, observable replication."
  - title: "Stored procedures as the API"
    detail: "Lifting-and-shifting PL/SQL or COBOL logic into the new database preserves the coupling. Wrap first, reimplement behind the wrap, then retire."
recommended_patterns:
  - "Inventory applications, data flows, licenses, and batch schedules before choosing targets."
  - "Replicate with CDC into PostgreSQL/warehouse read models; new consumers read the replicas."
  - "Wrap legacy transactions behind versioned APIs; reimplement inside the wrap per bounded context."
  - "Decommission engines only after parallel-run reconciliation passes."
related_resource_ids:
  - "tech:cobol"
  - "tech:db2"
  - "tech:oracle"
  - "tech:mssql"
  - "tech:sap-hana"
  - "tech:teradata"
  - "tech:postgresql"
  - "tech:kafka"
verification_checklist:
  - "Application and license inventory signed off by finance and engineering."
  - "CDC lag and reconciliation checks alert on divergence."
  - "Parallel-run period shows identical outputs for migrated transactions."
  - "Rollback path tested before each engine decommission step."
sources:
  - label: "IBM Db2 documentation"
    url: "https://www.ibm.com/docs/en/db2"
  - label: "Oracle Database documentation"
    url: "https://docs.oracle.com/en/database/"
  - label: "Debezium connector documentation (CDC)"
    url: "https://debezium.io/documentation/"
last_reviewed_at: "2026-12-11"
---

# Migrating Mainframe and Legacy Data Estates

## Inventory licenses like architecture

Estate maps usually miss licensing topology: core factors, named users, virtualization rules, and cloud restrictions differ per vendor. Discover them with finance before any technical plan — an Oracle migration that technically succeeds can still fail the audit.

## Replicate before you rewrite

Change data capture from Db2/Oracle/SQL Server into PostgreSQL or lakehouse targets gives new workloads fresh data while the estate still runs the business. Reconciliation jobs compare row counts and checksums continuously; divergence pages a human, not a quarterly surprise.

## Wrap transactions, then reimplement

Legacy stored procedures and COBOL paragraphs encode decades of edge cases. Put versioned APIs in front, characterize behavior with golden tests, reimplement inside the wrap per bounded context, and only then retire code. Strangler pace is set by reconciliation confidence, not enthusiasm.

## Parallel-run everything that matters

Migrated flows run on both stacks for a business cycle (month-end close is the real test). Decommission steps keep rollback paths until outputs match financially, not just structurally.

## Review questions

- Do we know our license exposure per engine, today, in writing?
- Which transactions reconcile automatically, and which rely on hope?
- What is the rollback for the next decommission step?
- Which copybooks/procedures have no tests and no owner?
