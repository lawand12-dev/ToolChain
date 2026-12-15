---
schema_version: "2.0.0"
id: "tech:lucia"
record_revision: 2
kind: "library"
name: "Lucia"
aliases: []
summary: "TypeScript authentication library for server-side session management that works with your database and framework without embedded OAuth or UI."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["typescript", "javascript", "auth", "security", "open-source"]
maintainer: {name: "Pilcrow", type: "individual", url: "https://lucia-auth.com"}
external_ids: {npm_package: "lucia", purl: "pkg:npm/lucia", github_repo: "lucia-auth/lucia"}
links: {official_site: "https://lucia-auth.com", documentation: "https://v3.lucia-auth.com/", repository: "https://github.com/lucia-auth/lucia", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library; the npm package line is deprecated (see software status)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cloud", "edge"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Lucia was deprecated in March 2025; the maintainer points to a single-file auth_session replacement built with Oslo utilities."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.2.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-08-24"
    - major: '1'
      status: unknown
      released_at: "2023-06-12"
    - major: '2'
      status: unknown
      released_at: "2023-07-26"
    - major: '3'
      status: current
      released_at: "2024-01-27"
fit:
  use_when:
    - {statement: "You maintain a Lucia v3 app and need its session API while planning migration.", evidence_ids: ["ev-002"]}
    - {statement: "Your server auth manually implements sessions with Lucia patterns and your own database adapter.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You start a new authenticated app; Lucia is deprecated and actively maintained auth libraries fit better.", evidence_ids: ["ev-002"]}
    - {statement: "You need hosted users, OAuth UI, or email flows built in.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Lucia kept session handling small and typed, traded against deprecated status and migration to maintained alternatives.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:better-auth", relation: "alternative_to", status: "conditional", conditions: "Better Auth is an actively developed TypeScript auth framework; Lucia v3 is deprecated.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:authjs", relation: "alternative_to", status: "conditional", conditions: "Auth.js provides framework auth integrations; Lucia provided bare session primitives with your database adapter.", evidence_ids: ["ev-002"]}
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lucia session storage can use @lucia-auth/adapter-postgresql with PostgreSQL drivers per official v3 docs."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Lucia session code runs on your server: keep session secrets server-side, validate cookies and session ids, and pin the deprecated package only for legacy maintenance."
evidence:
  - {id: "ev-001", claim: "The lucia-auth/lucia repository distributes Lucia under MIT terms and records its March 2025 deprecation.", source_url: "https://github.com/lucia-auth/lucia", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Lucia documentation describes a TypeScript auth library abstracting server-side session handling with your database.", source_url: "https://v3.lucia-auth.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official lucia-auth/lucia tags page lists the repository published version tags.", source_url: "https://github.com/lucia-auth/lucia/tags", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lucia-auth/lucia tags page lists published version tags used for tracked majors."
    source_url: "https://github.com/lucia-auth/lucia/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Lucia v3 PostgreSQL page describes the @lucia-auth/adapter-postgresql package providing adapters for PostgreSQL drivers."
    source_url: "https://v3.lucia-auth.com/database/postgresql"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact migration path from Lucia v3 to the single-file replacement was not pinned per framework here."
  - "Exact final lucia npm version was not pinned in this revision; check the repository."
spec:
  package_ecosystem: "npm"
  package_name: "lucia"
  install_command: "npm install lucia"
  module_formats: ["esm"]
  runtime_requirements: "Server JavaScript runtime with a database adapter (deprecated npm line)"
  typescript_types: "bundled"
---
# Lucia

## Overview
Lucia is a TypeScript authentication library.
It abstracts server-side session complexity.
Your database stores users and sessions via an adapter.
OAuth and UI are deliberately left to your own code.
Lucia v3 leaned on Oslo auth utilities alongside it.
The npm package was deprecated in March 2025.

For evaluation, compare Lucia against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["cloud", "edge"], with languages ["TypeScript", "JavaScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Maintaining existing Lucia v3 applications.
- Manual session handling in TypeScript servers.
- Apps implementing their own OAuth beside Lucia sessions.
- Learning session patterns from the Lucia replacement file.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "MIT" (see the licence evidence in the frontmatter).
- Platform fit: ["cloud", "edge"] environments matching the languages listed above.

## When to avoid
- New applications starting authentication today.
- Products needing hosted auth, MFA UI, or social login built in.
- Teams unable to fund migration off a deprecated package.
- Client-only apps with no server session layer.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Legacy Lucia v3 installs used npm:

```bash
npm install lucia  # deprecated line; see Version notes
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Lucia v3 session flow (adapter depends on your database):

```typescript
import { Lucia } from "lucia";

const lucia = new Lucia(new Adapter(db));
const session = await lucia.createSession(userId, {});
await lucia.validateSession(session.id);
```
Replace Adapter with the Lucia v3 adapter for your database.
Plan migration to the single-file replacement based on Oslo.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- The npm library is deprecated and unmaintained.
- OAuth, email, and UI were always your own code.
- Database adapters multiply migration surface area.
- Security fixes will not land in the archived line.

- Exact migration path from Lucia v3 to the single-file replacement was not pinned per framework here.
- Exact final lucia npm version was not pinned in this revision; check the repository.

## Security and trust
- Session handling is security-critical server code.
- Keep session secrets and adapter credentials server-side.
- Validate session ids and cookies on every request.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Lucia was deprecated in March 2025.
- The maintainer offers code/auth_session.ts as a single-file replacement.
- Exact versions are not pinned where unverified; see Unknowns.
- Do not adopt the npm package for new servers.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Lucia is MIT software, deprecated March 2025, in lucia-auth/lucia. | https://github.com/lucia-auth/lucia | 2026-12-11 |
| `ev-002` | Lucia abstracts TypeScript server session handling. | https://v3.lucia-auth.com/ | 2026-12-11 |

**Unknowns:** Exact migration path from Lucia v3 to the single-file replacement was not pinned per framework here.
Exact final lucia npm version was not pinned in this revision; check the repository.
