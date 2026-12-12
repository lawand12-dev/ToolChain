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
