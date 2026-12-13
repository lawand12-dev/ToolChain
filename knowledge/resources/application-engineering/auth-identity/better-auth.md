---
schema_version: "2.0.0"
id: "tech:better-auth"
record_revision: 1
kind: "library"
name: "Better Auth"
aliases: ["better-auth"]
summary: "Framework-agnostic TypeScript authentication and authorization library storing users and sessions directly in your own database."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "typescript", "auth", "self-hosted", "postgresql", "sqlite"]
maintainer:
  name: "Better Auth Team"
  type: "company"
  url: "https://www.better-auth.com"
external_ids:
  context7_id: "/better-auth/better-auth"
  npm_package: "better-auth"
  purl: "pkg:npm/better-auth"
  github_repo: "better-auth/better-auth"
links:
  official_site: "https://www.better-auth.com"
  documentation: "https://www.better-auth.com/docs/introduction"
  repository: "https://github.com/better-auth/better-auth"
  changelog: "https://github.com/better-auth/better-auth/releases"
  security_advisories: "https://github.com/better-auth/better-auth/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed self-hosted TypeScript library; optional commercial enterprise add-ons."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "cloud", "edge"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Frequent patch releases with active plugin ecosystem (2FA, passkeys, organizations, OAuth)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.7.29"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: "2026-11-28"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want self-hosted email/password, OAuth, passkeys, 2FA, and organization RBAC stored directly in your Drizzle, Prisma, or SQLite/Postgres database."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a fully outsourced managed identity UI and compliance boundary without owning auth tables or session infrastructure."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Eliminates per-MAU hosted auth vendor lock-in while placing secret management, rate limiting, and upgrade diligence on your team."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:drizzle-orm"
    relation: "integrates_with"
    source_version_range: ">=1.0"
    target_version_range: ">=0.30"
    conditions: "Includes an official Drizzle database adapter and schema CLI generator."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:prisma"
    relation: "integrates_with"
    source_version_range: ">=1.0"
    target_version_range: ">=5.0"
    conditions: "Includes an official Prisma adapter and schema generation."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=14"
    conditions: "Mounts via Next.js App Router catch-all route handler."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:kysely
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:nanostores
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["database_write", "auth_secret_env"]
  trust_notes: "Configure BETTER_AUTH_SECRET, trustedOrigins, secure cookies, and rate limiting before production deployment."
evidence:
  - id: "ev-001"
    claim: "GitHub release v1.7.29 published 2026-11-28 covering core, Drizzle/Prisma adapters, passkey, and SSO plugins."
    source_url: "https://github.com/better-auth/better-auth/releases/tag/v1.7.29"
    source_tier: "tier1_official_primary"
    version_scope: "1.7.29"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official docs describe Better Auth as a framework-agnostic TypeScript authentication and authorization framework."
    source_url: "https://www.better-auth.com/docs/introduction"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Better Auth documentation explains session creation, cookies, caching, and session management concepts."
    source_url: "https://www.better-auth.com/docs/concepts/session-management"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Better Auth basic-usage documentation shows wiring authentication into an application with the client and server."
    source_url: "https://www.better-auth.com/docs/basic-usage"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:jose for tech:better-auth: npm registry dependencies of better-auth@1.7.30: ^6.2.3 (source: https://registry.npmjs.org/better-auth).'
    source_url: https://registry.npmjs.org/better-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:kysely for tech:better-auth: npm registry dependencies of better-auth@1.7.30: ^0.28.17 || ^0.29.0 (source: https://registry.npmjs.org/better-auth).'
    source_url: https://registry.npmjs.org/better-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:nanostores for tech:better-auth: npm registry dependencies of better-auth@1.7.30: ^1.3.0 (source: https://registry.npmjs.org/better-auth).'
    source_url: https://registry.npmjs.org/better-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:better-auth: npm registry dependencies of better-auth@1.7.30: ^4.6.6 (source: https://registry.npmjs.org/better-auth).'
    source_url: https://registry.npmjs.org/better-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Enterprise SSO plugin pricing and SLA terms require direct inquiry."
spec:
  package_ecosystem: "npm"
  package_name: "better-auth"
  install_command: "npm install better-auth"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Node.js >= 18, Bun, Deno, or Edge runtimes"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# Better Auth

## Overview
Better Auth is an open-source, framework-agnostic TypeScript authentication and authorization framework that stores user accounts, sessions, passkeys, and organization memberships directly inside your own database.

## When to use
- TypeScript web apps (Next.js, Hono, Astro, SvelteKit) that want full data ownership over auth tables without per-user SaaS billing.

## When to avoid
- Teams that prefer offloading auth UI, fraud mitigation, and session ops entirely to a managed identity provider.

## Installation and setup
```bash
npm install better-auth
```

## Configuration and usage
Configure `betterAuth({ database, emailAndPassword: { enabled: true } })`, mount the handler on `/api/auth/*`, and generate migrations with `npx @better-auth/cli generate`.

## Limitations and trade-offs
- Fast patch cadence means staying current on minor/patch releases is important for security and hook behavior.

## Security and trust
- Always set a high-entropy `BETTER_AUTH_SECRET`, explicit `trustedOrigins`, HTTPS cookies, and rate limiting.

## Version notes
- `v1.7.29` released 2026-11-28.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.7.29`, adapters, plugins | GitHub release | 2026-12-01 |
| `ev-002` | Framework-agnostic TS auth docs | better-auth.com/docs | 2026-12-01 |
| `ev-003` | Session management concepts | Better Auth sessions | 2026-12-11 |
| `ev-004` | Basic client and server wiring | Better Auth basic usage | 2026-12-11 |

**Unknowns:** Commercial enterprise support pricing is not publicly fixed.
