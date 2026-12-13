---
schema_version: "2.0.0"
id: "tech:authjs"
record_revision: 2
kind: "library"
name: "Auth.js"
aliases: ["Auth.js", "NextAuth.js", "next-auth"]
summary: "Auth.js (formerly NextAuth.js) is an open-source TypeScript authentication library for web apps with OAuth, email magic links, credentials, and session handling."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "typescript", "auth", "nextjs", "self-hosted"]
maintainer:
  name: "Auth.js Team"
  type: "community"
  url: "https://authjs.dev"
external_ids:
  github_repo: "nextauthjs/next-auth"
  purl: "pkg:npm/next-auth"
  npm_package: "next-auth"
  context7_id: "/nextauthjs/next-auth"
links:
  official_site: "https://authjs.dev"
  documentation: "https://authjs.dev/getting-started"
  repository: "https://github.com/nextauthjs/next-auth"
  changelog: "https://github.com/nextauthjs/next-auth/releases"
  security_advisories: "https://github.com/nextauthjs/next-auth/security/advisories"
license:
  spdx: "ISC"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "ISC-licensed open-source library; you host sessions and user data in your own database, with no per-user vendor fees."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "edge", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Latest stable GitHub release is the 4.x line; the Auth.js v5 line is distributed via prerelease tags. Verified 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.24.15"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You build a Next.js or web app and want OAuth providers, email magic links, and database or JWT sessions without running a separate identity server."
      evidence_ids: ["ev-002"]
    - statement: "You want self-hosted auth where user records live in your own database and there are no per-MAU vendor fees."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a standalone enterprise IdP with SAML federation, SCIM provisioning, and an admin console for non-developer operators."
      evidence_ids: ["ev-002"]
    - statement: "You prefer a fully managed auth UI and compliance boundary outsourced to a hosted provider."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Library-embedded auth avoids IdP infrastructure and vendor lock-in, at the cost of owning session storage, secret rotation, and auth security patching yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=13"
    conditions: "Auth.js mounts as a Next.js App Router route handler at /api/auth/[...nextauth] and works with server components and middleware."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:better-auth"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are self-hosted TypeScript auth libraries; Auth.js/NextAuth is Next.js-first, Better Auth is framework-agnostic with organizations and passkeys built in."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:openid-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:preact
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:uuid
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 4.8
  permissions_required: ["auth_secret_env", "database_write", "outbound_network"]
  trust_notes: "Set a high-entropy NEXTAUTH_SECRET (AUTH_SECRET on v5), enable secure cookies over HTTPS, and validate callback URLs; never commit provider client secrets."
evidence:
  - id: "ev-001"
    claim: "Auth.js/NextAuth latest stable GitHub release next-auth@4.24.15 is published under the ISC License."
    source_url: "https://github.com/nextauthjs/next-auth/releases/tag/next-auth%404.24.15"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.15"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Auth.js getting-started documentation describes adding authentication with providers, sessions, and framework integrations including Next.js."
    source_url: "https://authjs.dev/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: "docs current; stable release 4.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:authjs: npm registry dependencies of next-auth@4.24.15: ^0.7.0 (source: https://registry.npmjs.org/next-auth).'
    source_url: https://registry.npmjs.org/next-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:jose for tech:authjs: npm registry dependencies of next-auth@4.24.15: ^4.15.5 (source: https://registry.npmjs.org/next-auth).'
    source_url: https://registry.npmjs.org/next-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:openid-client for tech:authjs: npm registry dependencies of next-auth@4.24.15: ^5.4.0 (source: https://registry.npmjs.org/next-auth).'
    source_url: https://registry.npmjs.org/next-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:preact for tech:authjs: npm registry dependencies of next-auth@4.24.15: ^10.6.3 (source: https://registry.npmjs.org/next-auth).'
    source_url: https://registry.npmjs.org/next-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:uuid for tech:authjs: npm registry dependencies of next-auth@4.24.15: ^11.1.1 (source: https://registry.npmjs.org/next-auth).'
    source_url: https://registry.npmjs.org/next-auth
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The Auth.js v5 line ships as prerelease/beta npm tags; its final stable version numbering and migration path from 4.24.x should be re-checked before upgrading."
spec:
  package_ecosystem: "npm"
  package_name: "next-auth"
  install_command: "npm install next-auth@4.24.15"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "Node.js >= 18 or supported edge runtime; framework adapter such as Next.js for route handlers"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# Auth.js

## Overview
Auth.js, formerly NextAuth.js, is an open-source TypeScript authentication library that embeds sign-in into your own web application. It supports OAuth providers (GitHub, Google, and many others), email magic links, credentials, and WebAuthn, with JWT or database sessions and callbacks for extending user, account, and session objects. The library runs inside your app; you own the user database and secrets.

## When to use
- Next.js and other supported-framework apps that need OAuth/magic-link sign-in without operating a separate identity server.
- Products where per-user SaaS auth pricing is a concern and the team can own session storage and upgrades.

## When to avoid
- Enterprise identity requirements such as SAML federation to customer IdPs, SCIM, or a non-developer admin console (use a dedicated IdP such as Keycloak or a managed provider).
- Teams that want auth UI, fraud defense, and compliance fully outsourced.

## Installation and setup
```bash
npm install next-auth@4.24.15
```

Set `NEXTAUTH_SECRET` (a long random value) and provider credentials such as `GITHUB_ID`/`GITHUB_SECRET` in your environment.

## Configuration and usage
Mount the handler in a Next.js App Router route (v4 series):

```ts
// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
  ],
});

export { handler as GET, handler as POST };
```

## Limitations and trade-offs
- Version split: current Auth.js docs describe the v5 API, while the latest stable GitHub release remains the 4.24.x line. Pin one major and follow its matching docs; do not mix v4 route patterns with v5 `auth()` helpers.
- You are responsible for user-table schema, adapter correctness, rate limiting, and dependency patching for auth-critical code.
- No built-in hosted UI, bot defense, or enterprise SSO provisioning; assemble those pieces yourself.

## Security and trust
- Use a high-entropy `NEXTAUTH_SECRET`, HTTPS-only cookies, and scoped provider secrets kept server-side.
- Audit callbacks (`signIn`, `session`, `jwt`) that grant roles; a permissive callback is an authorization bypass even when sign-in itself is sound.

## Version notes
- `next-auth@4.24.15` is the latest verified stable GitHub release as of 2026-12-11 (2026-07-20).
- Auth.js v5 is distributed from the same repository as prerelease (`next-auth@beta`) builds; treat v5 upgrades as a planned migration, not a patch bump.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Stable release `4.24.15` and `ISC` license | GitHub release | 2026-12-11 |
| `ev-002` | Providers, sessions, and framework auth setup | authjs.dev/getting-started | 2026-12-11 |

**Unknowns:** Final stable v5 numbering and the exact 4.x-to-5.x migration window should be re-verified before adopting the prerelease line in production.
