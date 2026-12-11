---
schema_version: "1.0.0"
slug: "warehouse-selection"
title: "Choosing a Warehouse Without Regret"
domain: "data-architecture"
summary: "Benchmark Snowflake, BigQuery, Redshift, and Doris on your concurrency, scan, and freshness profile; keep raw data in open formats so the second warehouse is an option, not a migration."
symptoms:
  - "Month-end dashboards queue behind interactive queries and time out."
  - "The first BigQuery bill with a runaway JOIN ends the serverless experiment."
  - "Every team exports warehouse extracts to spreadsheets because queries are too slow."
  - "A 'temporary' extract pipeline becomes the real data platform."
pitfalls:
  - title: "Benchmarking on toy data"
    detail: "Vendors win demos. Benchmark with production-sized tables, your real concurrency, and your worst joins — including the accidental cross join."
  - title: "Ignoring pricing shape"
    detail: "Per-byte, per-second, and capacity pricing reward different behaviors. Model the bill under your query mix, including retries and backfills."
  - title: "No raw-data exit"
    detail: "If the only copy of landing data lives in proprietary warehouse storage, switching means re-ingestion projects. Keep raw tables in open lakehouse formats."
  - title: "One giant cluster for everything"
    detail: "Batch ELT, interactive BI, and serving have different profiles. Size isolation (multi-cluster warehouses, separate serving stores like Doris) prevents noisy-neighbor outages."
recommended_patterns:
  - "Benchmark top candidates on production-shaped data with concurrency and cost caps enforced."
  - "Land raw data in Iceberg/Delta tables; treat the warehouse as a compute choice over portable storage."
  - "Separate ELT, BI concurrency, and serving workloads with independent sizing and budgets."
  - "Federate with Trino/Presto for cross-source queries instead of copying everything into one warehouse."
related_resource_ids:
  - "tech:snowflake"
  - "tech:bigquery"
  - "tech:redshift"
  - "tech:doris"
  - "tech:clickhouse"
  - "tech:duckdb"
  - "tech:presto"
  - "tech:trino"
verification_checklist:
  - "Benchmark report includes p95 latency under peak concurrency and modeled monthly cost."
  - "Raw landing data exists in open table formats outside the warehouse."
  - "Workload isolation tested: a heavy backfill does not starve BI queries."
  - "Cost caps and alerts fire on a deliberately expensive query pattern."
sources:
  - label: "Snowflake documentation"
    url: "https://docs.snowflake.com/en/sql-reference"
  - label: "BigQuery documentation"
    url: "https://cloud.google.com/bigquery/docs"
  - label: "Trino documentation"
    url: "https://trino.io/docs/current/"
last_reviewed_at: "2026-12-11"
---

# Choosing a Warehouse Without Regret

## Benchmark the hurt, not the demo

Every warehouse is fast on a star schema with three users. Run your ten most expensive production queries at peak concurrency against production-sized data, measure p95 latency, and price the run under each candidate's model. Include failure modes: retries, backfills, and the intern's unfiltered scan.

## Match pricing shape to behavior

Per-byte serverless (BigQuery) rewards column pruning and partitioning discipline. Credit-based elastic warehouses (Snowflake) reward right-sizing and auto-suspend. Provisioned warehouses (Redshift) reward steady-state utilization. The cheapest list price is irrelevant if your query mix is shaped wrong for it.

## Keep the exit open

Land raw data in Iceberg or Delta Lake tables on object storage. Warehouses then compete as compute over portable storage, and Trino/Presto federation gives you a query path that survives a warehouse swap. Proprietary-only storage converts a pricing decision into a migration project.

## Isolate workloads

ELT backfills, interactive BI, and serving queries have different latency and cost profiles. Separate them with multi-cluster scaling, resource monitors, or a serving store (Doris, ClickHouse) so one team's backfill cannot starve the executive dashboard.

## Review questions

- What did the benchmark cost run actually spend per candidate?
- Which query pattern would quadruple the bill, and what caps it?
- Can we re-point BI at a second warehouse from open tables in a week?
- Which workload shares capacity with BI today, and should it?
