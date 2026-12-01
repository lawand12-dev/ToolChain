---
schema_version: "1.0.0"
slug: "serverless-postgres-pooling"
title: "Connection Pooling & Prepared Statements in Serverless PostgreSQL"
domain: "data-architecture"
summary: "Prevent max_connections exhaustion, prepared-statement errors, and cold-start latency spikes when connecting Vercel, Cloudflare Workers, or AWS Lambda functions to PostgreSQL."
symptoms:
  - "Production errors reporting 'FATAL: sorry, too many clients already' or 'remaining connection slots are reserved'."
  - "Intermittent 'prepared statement s0 already exists' or 'does not exist' errors when routing through PgBouncer or Supavisor."
  - "High p99 latency caused by repeating TCP + TLS + SCRAM handshakes on every serverless invocation."
pitfalls:
  - title: "Opening direct TCP pools inside stateless functions"
    detail: "Each concurrent serverless isolate spawns its own connection pool; 200 warm isolates times 10 pooled connections instantly exhausts a standard Postgres instance."
  - title: "Leaving protocol-level prepared statements enabled on incompatible poolers"
    detail: "Transaction-mode poolers multiplex clients onto different backend connections between transactions, breaking unnamed or session-scoped prepared statements unless explicitly supported or disabled."
  - title: "Running DDL migrations through a transaction pooler"
    detail: "Schema migrations often rely on advisory locks and session-scoped settings that fail or deadlock under transaction pooling; always use a direct session URL for migrations."
recommended_patterns:
  - "Separate DATABASE_URL (pooled transaction endpoint for runtime queries) from DIRECT_DATABASE_URL (direct/session endpoint strictly for migrations and CLI maintenance)."
  - "Keep per-isolate pool max very small (1 to 3 connections) in serverless Node runtimes, or use an HTTP/WebSocket serverless driver on edge isolates."
  - "Disable client prepared statements (`prepare: false` in postgres.js / `?pgbouncer=true` in Prisma) when connecting through transaction-mode poolers that do not support protocol-level statement tracking."
  - "Configure explicit connect_timeout, idle_timeout, and statement_timeout budgets so wedged queries never starve the pool."
related_resource_ids:
  - "tech:postgresql"
  - "tech:supabase"
  - "tech:drizzle-orm"
  - "tech:prisma"
  - "tech:cloudflare-workers"
verification_checklist:
  - "Confirm runtime deploys use the pooled connection string while CI migrations use DIRECT_DATABASE_URL."
  - "Load-test concurrent serverless requests (50-200 parallel requests) and monitor pg_stat_activity connection counts."
  - "Verify statement_timeout and idle_in_transaction_session_timeout are configured on the application role."
  - "Confirm zero 'prepared statement already exists' errors across repeated warm invocations."
sources:
  - label: "PostgreSQL Server Configuration: Connections and Authentication"
    url: "https://www.postgresql.org/docs/current/runtime-config-connection.html"
  - label: "Supabase Connecting to Postgres (Transaction vs Session Pooler)"
    url: "https://supabase.com/docs/guides/database/connecting-to-postgres"
last_reviewed_at: "2026-12-01"
---

# Connection Pooling & Prepared Statements in Serverless PostgreSQL

## Why serverless breaks classic database pools
Traditional long-lived backend servers hold a fixed pool (for example, 20 connections per instance across 4 instances = 80 connections). Serverless functions scale horizontally per concurrent request and freeze or evict isolates unpredictably, turning naive per-process pools into connection storms that crash PostgreSQL under modest traffic spikes.

## Dual connection URL pattern
Always configure two environment variables:
- `DATABASE_URL`: Transaction-mode pooler (port `6543` on Supavisor, PgBouncer, or RDS Proxy) for all application requests.
- `DIRECT_DATABASE_URL`: Direct PostgreSQL or session-mode endpoint (port `5432`) used exclusively by `drizzle-kit migrate` or `prisma migrate deploy` in CI.

## Safe Drizzle + `postgres.js` configuration
```ts
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

const client = postgres(process.env.DATABASE_URL!, {
  prepare: false, // Required for transaction-mode poolers
  max: 1, // Keep low inside short-lived serverless functions
  idle_timeout: 20,
  connect_timeout: 10,
});

export const db = drizzle(client);
```

## Guardrails on PostgreSQL itself
```sql
ALTER ROLE app_runtime SET statement_timeout = '15s';
ALTER ROLE app_runtime SET idle_in_transaction_session_timeout = '30s';
```
These role-level timeouts prevent a single abandoned serverless invocation from holding a pooled backend slot open indefinitely.
