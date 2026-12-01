---
schema_version: "1.0.0"
slug: "zero-downtime-migrations"
title: "Zero-Downtime Expand-and-Contract Database Migrations"
domain: "database-operations"
summary: "Roll out SQL schema changes on live production databases without locking traffic or breaking in-flight rolling application deployments."
symptoms:
  - "A simple ALTER TABLE or CREATE INDEX blocks all reads and writes on a hot table, triggering cascading 504 timeouts."
  - "Rolling deployments crash for 30-120 seconds because older app pods query a column that the migration already renamed or dropped."
  - "A migration waits behind a long-running analytics query and queues every subsequent production query behind its ACCESS EXCLUSIVE lock."
pitfalls:
  - title: "Running CREATE INDEX without CONCURRENTLY"
    detail: "Standard CREATE INDEX acquires a SHARE lock that blocks all INSERT, UPDATE, and DELETE statements on the table for the entire index build."
  - title: "Renaming or dropping columns in the same deploy as application code"
    detail: "During rolling deployments, old (N-1) and new (N) application code run simultaneously against the same database schema."
  - title: "Omitting lock_timeout on DDL statements"
    detail: "Even a fast metadata-only ALTER TABLE queues behind an open transaction and blocks every new query behind it unless lock_timeout fails fast and retries."
  - title: "Backfilling millions of rows in one giant transaction"
    detail: "Single-transaction backfills create massive WAL spikes, dead tuple bloat, replication lag, and long-held row locks."
recommended_patterns:
  - "Follow the 3-phase Expand, Migrate/Backfill, Contract sequence across separate deployments: add nullable columns first, dual-write and backfill in small batches, then drop legacy columns only after all old code is gone."
  - "Set SET lock_timeout = '2s' and retry failed DDL migrations rather than queueing production traffic indefinitely."
  - "Always build indexes with CREATE INDEX CONCURRENTLY (outside a transaction block) and add constraints using NOT VALID followed by VALIDATE CONSTRAINT."
  - "Run batched backfills (1,000-5,000 rows per transaction with short pauses) keyed by primary key range rather than OFFSET."
related_resource_ids:
  - "tech:postgresql"
  - "tech:drizzle-orm"
  - "tech:prisma"
  - "tech:github-actions"
verification_checklist:
  - "Verify every DDL migration file sets a short lock_timeout (for example 2s-5s) and avoids destructive drops in the same release as code changes."
  - "Confirm all new indexes on live tables use CREATE INDEX CONCURRENTLY."
  - "Test the migration against a production-sized staging snapshot and check lock types in pg_locks."
  - "Confirm rollback safety: ensure code version N-1 still boots and serves traffic after running the expand migration."
sources:
  - label: "PostgreSQL Explicit Locking & Concurrency Control"
    url: "https://www.postgresql.org/docs/current/explicit-locking.html"
  - label: "PostgreSQL CREATE INDEX CONCURRENTLY reference"
    url: "https://www.postgresql.org/docs/current/sql-createindex.html"
last_reviewed_at: "2026-12-01"
---

# Zero-Downtime Expand-and-Contract Database Migrations

## The lock-queue trap
In PostgreSQL, a brief `ALTER TABLE` needs an `ACCESS EXCLUSIVE` lock. If a slow report query is currently holding a read lock (`ACCESS SHARE`), the `ALTER TABLE` waits in line, and **every new `SELECT`, `INSERT`, and `UPDATE` queues behind the waiting `ALTER TABLE`**, causing an immediate site-wide outage even if the DDL itself would take 5 milliseconds.

## Safe DDL patterns
```sql
-- 1. Always bound lock wait time so DDL fails fast instead of queueing traffic
SET lock_timeout = '2s';

-- 2. Add NOT NULL or CHECK constraints without blocking writes
ALTER TABLE orders
  ADD CONSTRAINT orders_total_nonnegative CHECK (total_cents >= 0) NOT VALID;

ALTER TABLE orders
  VALIDATE CONSTRAINT orders_total_nonnegative;

-- 3. Build indexes without blocking writes (must run outside BEGIN/COMMIT)
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_org_status
  ON orders (organization_id, status);
```

## Three-release Expand-and-Contract workflow
1. **Release 1 (Expand):** Add the new nullable column (`new_email`) and deploy code that writes both `old_email` and `new_email` while reading `COALESCE(new_email, old_email)`.
2. **Release 2 (Backfill & Switch):** Run a throttled keyset-paginated backfill script (`WHERE id > $cursor LIMIT 2000`), add `NOT VALID` + `VALIDATE CONSTRAINT`, and switch reads strictly to `new_email`.
3. **Release 3 (Contract):** Once 100% of running pods no longer reference `old_email`, drop the obsolete column in a separate migration.
