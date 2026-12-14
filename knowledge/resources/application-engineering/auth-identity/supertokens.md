---
schema_version: "2.0.0"
id: "tech:supertokens"
record_revision: 1
kind: "library"
name: "SuperTokens"
aliases: ["SuperTokens Auth"]
summary: "Open-source authentication service with SDKs for session, email/password, social login, and third-party identity providers."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "typescript", "javascript", "auth", "self-hosted"]
maintainer: {name: "SuperTokens", type: "company", url: "https://supertokens.com"}
external_ids: {npm_package: "supertokens-node", purl: "pkg:npm/supertokens-node", github_repo: "supertokens/supertokens-core"}
links:
  official_site: "https://supertokens.com"
  documentation: "https://supertokens.com/docs"
  repository: "https://github.com/supertokens/supertokens-core"
  pricing: "https://supertokens.com/pricing"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source core and SDKs; SuperTokens also offers hosted/commercial offerings."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "SuperTokens consists of a core service plus per-framework SDKs; verify the SDK/core pairing for your framework."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "24.1.0"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-01-29'
    - major: '1'
      status: eol
      released_at: '2020-02-24'
      snapshot_path: "knowledge/versions/tech-supertokens/1.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '2'
      status: eol
      released_at: '2020-05-04'
      snapshot_path: "knowledge/versions/tech-supertokens/2.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '3'
      status: eol
      released_at: '2020-11-20'
      snapshot_path: "knowledge/versions/tech-supertokens/3.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '4'
      status: eol
      released_at: '2021-02-18'
      snapshot_path: "knowledge/versions/tech-supertokens/4.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '5'
      status: eol
      released_at: '2021-05-03'
      snapshot_path: "knowledge/versions/tech-supertokens/5.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '6'
      status: eol
      released_at: '2021-06-17'
      snapshot_path: "knowledge/versions/tech-supertokens/6.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '7'
      status: eol
      released_at: '2021-09-08'
      snapshot_path: "knowledge/versions/tech-supertokens/7.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '8'
      status: eol
      released_at: '2021-10-22'
      snapshot_path: "knowledge/versions/tech-supertokens/8.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '9'
      status: eol
      released_at: '2022-02-22'
      snapshot_path: "knowledge/versions/tech-supertokens/9.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '10'
      status: eol
      released_at: '2022-06-25'
      snapshot_path: "knowledge/versions/tech-supertokens/10.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '11'
      status: eol
      released_at: '2022-07-05'
      snapshot_path: "knowledge/versions/tech-supertokens/11.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '12'
      status: eol
      released_at: '2022-09-20'
      snapshot_path: "knowledge/versions/tech-supertokens/12.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '13'
      status: eol
      released_at: '2023-02-07'
      snapshot_path: "knowledge/versions/tech-supertokens/13.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '14'
      status: eol
      released_at: '2023-05-09'
      snapshot_path: "knowledge/versions/tech-supertokens/14.md"
      migration_url: "https://registry.npmjs.org/supertokens-node"
    - major: '15'
      status: unknown
      released_at: '2023-07-21'
    - major: '16'
      status: unknown
      released_at: '2023-09-25'
    - major: '17'
      status: unknown
      released_at: '2024-03-18'
    - major: '18'
      status: unknown
      released_at: '2024-05-28'
    - major: '19'
      status: unknown
      released_at: '2024-07-16'
    - major: '20'
      status: unknown
      released_at: '2024-07-25'
    - major: '21'
      status: unknown
      released_at: '2024-10-31'
    - major: '22'
      status: unknown
      released_at: '2025-03-21'
    - major: '23'
      status: unknown
      released_at: '2025-07-23'
    - major: '24'
      status: current
      released_at: '2025-12-03'
fit:
  use_when:
    - {statement: "You want managed-from-library session/cookie auth with email-password, social, and third-party IdP recipes, self-hosted via a core service.", evidence_ids: ["ev-002"]}
    - {statement: "You are integrating Node.js (Express/Fastify/Next.js) auth with SuperTokens recipes and frontend SDKs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a purely embedded library with no separate core service to deploy and operate.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not one of SuperTokens' supported backend/frontend SDK combinations.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "SuperTokens splits auth into a core service plus SDKs, which centralizes auth logic but adds a service dependency your deployment must run.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", conditions: "This entry records the Node SDK (supertokens-node) running alongside your Node.js backend.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", conditions: "SuperTokens core can store users/sessions in PostgreSQL via its supported database options.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:better-auth", relation: "alternative_to", conditions: "SuperTokens uses a core service plus SDKs; Better Auth embeds auth storage in your own database via one library.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clerk", relation: "alternative_to", conditions: "SuperTokens is self-hostable open source; Clerk is a managed hosted identity SaaS.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jose
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:libphonenumber-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:nodemailer
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:set-cookie-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "auth_core_service_access"]
  trust_notes: "Point SDKs only at your trusted core service, secure API keys between app and core, and validate session claims on every request."
evidence:
  - id: "ev-001"
    claim: "SuperTokens core is distributed under the Apache-2.0 License in the supertokens/supertokens-core repository."
    source_url: "https://github.com/supertokens/supertokens-core"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official SuperTokens documentation covers backend SDK setup, recipes, sessions, and frontend integration."
    source_url: "https://supertokens.com/docs"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "npm registry confirms supertokens-node latest stable version 24.1.0 (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: "24.1.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:supertokens: versions.tracked_majors (source: https://registry.npmjs.org/supertokens-node).'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cookie for tech:supertokens: npm registry dependencies of supertokens-node@24.1.0: ^0.7.2 (source: https://registry.npmjs.org/supertokens-node).'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:supertokens: npm registry dependencies of supertokens-node@24.1.0: ^4.3.3 (source: https://registry.npmjs.org/supertokens-node).'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jose for tech:supertokens: npm registry dependencies of supertokens-node@24.1.0: ^4.13.1 (source: https://registry.npmjs.org/supertokens-node).'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:libphonenumber-js for tech:supertokens: npm registry dependencies of supertokens-node@24.1.0: ^1.9.44 (source: https://registry.npmjs.org/supertokens-node).'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:nodemailer for tech:supertokens: npm registry dependencies of supertokens-node@24.1.0: ^10.1.7 (source: https://registry.npmjs.org/supertokens-node).'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:set-cookie-parser for tech:supertokens: npm registry dependencies of supertokens-node@24.1.0: ^2.7.1 (source: https://registry.npmjs.org/supertokens-node).'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/supertokens-node). npm time: major 0 last published 2020-02-08; major 4 first published 2021-02-18; zero publishes since || npm time: major 1 las…'
    source_url: https://registry.npmjs.org/supertokens-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns: ["Exact latest core and supertokens-node versions were not verified in this revision; check the SDK docs for your framework pairing."]
spec:
  package_ecosystem: "npm"
  package_name: "supertokens-node"
  install_command: "npm install supertokens-node"
  module_formats: ["cjs", "esm"]
  runtime_requirements: "Node.js backend with a reachable SuperTokens core service"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# SuperTokens

## Overview
SuperTokens is an open-source authentication system composed of a core service and SDKs for backends and frontends. Recipes provide sessions, email/password login, social login, third-party identity providers, and MFA-related features, with the core service storing users and sessions (self-hostable, typically with PostgreSQL or another supported database).

## When to use
- Node.js apps wanting recipe-based auth (sessions, email/password, social, third-party IdP) with a self-hosted core.
- Teams that prefer SuperTokens' SDK/core split over a single embedded auth library.

## When to avoid
- Apps that cannot operate an additional auth core service, or stacks without a supported SuperTokens SDK.
- Teams wanting fully managed hosted auth pages/user storage with no self-hosting duties.

## Installation and setup
Install the Node SDK and run/reach a SuperTokens core service (see docs for your deployment option):

```bash
npm install supertokens-node
```

## Configuration and usage
Initialize SuperTokens with the session recipe for Express:

```javascript
import SuperTokens from "supertokens-node";
import Session from "supertokens-node/recipe/session";

SuperTokens.init({
  framework: "express",
  supertokens: { connectionURI: "http://localhost:3567" },
  appInfo: { appName: "MyApp", apiDomain: "api.example.com", websiteDomain: "example.com" },
  recipeList: [Session.init()],
});
```

## Limitations and trade-offs
- You operate the core service and its database, and must keep SDK and core versions compatible.
- Recipe configuration (domains, cookies, third-party providers) is detailed framework-specific wiring.

## Security and trust
- Protect the app-to-core connection and API keys, enable secure cookies, and restrict CORS to your website domain.
- Verify sessions server-side on protected routes and patch core/SDK releases promptly.

## Version notes
- Pin `supertokens-node` to a core version documented for your framework integration.
- Recipe APIs evolve per SDK release; review changelogs before upgrading either side.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license (supertokens-core) | https://github.com/supertokens/supertokens-core | 2026-12-11 |
| `ev-002` | Official SuperTokens documentation | https://supertokens.com/docs | 2026-12-11 |

**Unknowns:** Exact latest core and supertokens-node versions were not verified in this revision; check the SDK docs for your framework pairing.
