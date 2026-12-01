---
schema_version: "1.0.0"
slug: "multi-tenant-rls"
title: "Multi-Tenant Isolation with PostgreSQL Row-Level Security (RLS)"
domain: "data-architecture"
summary: "Prevent cross-tenant data leaks in shared-database B2B SaaS by pairing least-privilege PostgreSQL roles, transaction-scoped SET LOCAL tenant context, and RLS policies."
symptoms:
  - "A single missing WHERE tenant_id = ? predicate in an ORM query or raw SQL report exposes another organization's rows."
  - "Connection poolers in transaction mode leak previous tenant context when SET SESSION is used instead of SET LOCAL."
  - "Application connects as a table owner or superuser role, silently bypassing all RLS policies."
pitfalls:
  - title: "Connecting as table owner or BYPASSRLS role"
    detail: "PostgreSQL table owners bypass RLS by default unless FORCE ROW LEVEL SECURITY is enabled, and superusers or roles with BYPASSRLS always bypass RLS."
  - title: "Using SET instead of SET LOCAL with connection poolers"
    detail: "In PgBouncer or Supavisor transaction pooling, session-level SET leaks across pooled requests; always bind tenant context inside a transaction via SET LOCAL."
  - title: "Missing WITH CHECK clause on writes"
    detail: "A USING policy alone guards reads and updates of existing rows, while INSERT and new UPDATE values require explicit WITH CHECK predicates."
  - title: "Unindexed tenant_id leading columns"
    detail: "RLS appends tenant predicates to every query; without composite indexes leading with tenant_id, tables degrade to full sequential scans."
recommended_patterns:
  - "Run migrations as an admin role and execute application traffic as a dedicated NOBYPASSRLS runtime role that does not own tables."
  - "Wrap each request query unit in a transaction and execute SELECT set_config('app.tenant_id', $1, true) (is_local = true) before touching tenant tables."
  - "Use current_setting('app.tenant_id', true) with NULLIF and strict UUID casting so unset tenant context fails closed (returns zero rows) instead of crashing or returning all rows."
  - "Index every tenant table with composite B-tree indexes starting with tenant_id (e.g. (tenant_id, created_at DESC))."
related_resource_ids:
  - "tech:postgresql"
  - "tech:drizzle-orm"
  - "tech:prisma"
  - "tech:supabase"
  - "resource:owasp-asvs"
verification_checklist:
  - "Verify the runtime DB role has rolsuper = false and rolbypassrls = false in pg_roles."
  - "Write automated integration tests attempting to read, update, and insert Tenant B rows while authenticated as Tenant A."
  - "Write a test running a query with no app.tenant_id set and confirm zero rows are returned (fail-closed)."
  - "Inspect EXPLAIN (ANALYZE, BUFFERS) on hot queries to confirm index scans on (tenant_id, ...) rather than sequential scans."
sources:
  - label: "PostgreSQL Row Security Policies documentation"
    url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html"
  - label: "OWASP ASVS Access Control verification requirements"
    url: "https://owasp.org/www-project-application-security-verification-standard/"
last_reviewed_at: "2026-12-01"
---

# Multi-Tenant Isolation with PostgreSQL Row-Level Security (RLS)

## Why application-only filtering fails
Relying exclusively on `WHERE tenant_id = $1` across every repository method, GraphQL resolver, background worker, and ad-hoc analytics query guarantees an eventual omission. PostgreSQL Row-Level Security (RLS) turns tenant isolation into a database-enforced invariant that acts as defense-in-depth even when application code forgets a filter.

## Canonical SQL setup
```sql
-- 1. Create a dedicated non-owner runtime role without BYPASSRLS
CREATE ROLE app_runtime NOINHERIT LOGIN PASSWORD '...';

-- 2. Enable and force RLS on every tenant-scoped table
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices FORCE ROW LEVEL SECURITY;

-- 3. Fail-closed policy using transaction-local config
CREATE POLICY tenant_isolation ON invoices
  FOR ALL
  TO app_runtime
  USING (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid)
  WITH CHECK (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid);

-- 4. Lead composite indexes with tenant_id
CREATE INDEX CONCURRENTLY idx_invoices_tenant_created
  ON invoices (tenant_id, created_at DESC);
```

## Safe transaction wrapper (Drizzle / node-postgres)
```ts
export async function withTenant<T>(
  tenantId: string,
  fn: (tx: DbTransaction) => Promise<T>,
): Promise<T> {
  return db.transaction(async (tx) => {
    await tx.execute(sql`SELECT set_config('app.tenant_id', ${tenantId}, true)`);
    return fn(tx);
  });
}
```

## Operational trade-offs
- Background jobs spanning multiple tenants (billing sweeps, admin metrics) should iterate per tenant using `withTenant()` rather than granting the worker `BYPASSRLS`.
- Always test query plans with realistic multi-tenant row distributions because RLS predicates can disable certain cross-table planner shortcuts if policies invoke volatile functions.
