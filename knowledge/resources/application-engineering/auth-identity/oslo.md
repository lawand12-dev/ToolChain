---
schema_version: "2.0.0"
id: "tech:oslo"
record_revision: 1
kind: "library"
name: "Oslo"
aliases: ["Oslo auth toolkit"]
summary: "TypeScript authentication toolkit providing OAuth and OIDC provider utilities, password hashing, encryption, and encoding helpers for server-side JavaScript."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "typescript", "javascript", "auth", "security"]
maintainer: {name: "Oslo contributors", type: "community", url: "https://oslo.js.org"}
external_ids: {npm_package: "oslo", purl: "pkg:npm/oslo", github_repo: "pilcrowonpaper/oslo"}
links: {official_site: "https://oslo.js.org", documentation: "https://oslo.js.org/reference/main/", repository: "https://github.com/pilcrowonpaper/oslo", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.2.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2023-10-15'
    - major: '1'
      status: current
      released_at: '2024-01-25'
fit:
  use_when:
    - {statement: "Building your own server-side auth primitives (OAuth/OIDC clients, hashing, encryption, encodings) with small runtime-agnostic TypeScript utilities.", evidence_ids: ["ev-002"]}
    - {statement: "Frameworks and libraries that need Web Crypto-based auth helpers without adopting a complete auth framework or hosted IdP.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Applications that want a complete auth framework with user store, sessions, email flows, and login UI included (compare Better Auth).", evidence_ids: ["ev-002"]}
    - {statement: "Hosted identity needs where a managed IdP (Auth0, Clerk, WorkOS) should own users and compliance.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Oslo gives composable low-level auth utilities, traded against building sessions, user storage, and account flows yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:better-auth", relation: "alternative_to", status: "conditional", conditions: "Better Auth is a complete TypeScript auth framework with storage/adapters; Oslo is a toolkit of low-level OAuth, crypto, and encoding utilities.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:authjs", relation: "alternative_to", status: "conditional", conditions: "Auth.js is a framework-oriented authentication library for web frameworks; Oslo provides underlying provider/crypto utilities for custom implementations.", evidence_ids: ["ev-002"]}
  - {target_id: "resource:oauth-2-specification", relation: "works_with", status: "conditional", conditions: "Oslo OAuth utilities implement provider/OAuth flows described by the OAuth 2.0 specification.", evidence_ids: ["ev-002"]}
  - target_id: tech:node-rs-bcrypt
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Oslo runs in your server process and makes outbound OAuth calls: validate redirect/state/PKCE flows, store secrets server-side, use strong random generation, and keep oslo patched."
evidence:
  - {id: "ev-001", claim: "Oslo is distributed under the MIT License in the pilcrowonpaper/oslo repository on GitHub.", source_url: "https://github.com/pilcrowonpaper/oslo/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Oslo documentation describes the auth toolkit reference, crypto and encoding utilities, OAuth/OIDC helpers, and runtime requirements.", source_url: "https://oslo.js.org/reference/main/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms oslo latest stable version 1.2.1 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/oslo","source_tier":"tier2_registry_advisory","version_scope":"1.2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:oslo: versions.tracked_majors (source: https://registry.npmjs.org/oslo).'
    source_url: https://registry.npmjs.org/oslo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:node-rs-bcrypt for tech:oslo: npm registry dependencies of oslo@1.2.1: 1.9.0 (source: https://registry.npmjs.org/oslo).'
    source_url: https://registry.npmjs.org/oslo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/pilcrowonpaper/oslo). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/pilcrowonpaper/oslo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Oslo releases."
  - "Current Oslo package split/version alignment across @oslojs subpackages was not pinned here."
spec:
  package_ecosystem: "npm"
  package_name: "oslo"
  install_command: "npm install oslo"
  module_formats: ["esm"]
  runtime_requirements: "Web Crypto API runtime"
  typescript_types: "bundled"
---

# Oslo

## Overview
Oslo is a TypeScript/JavaScript authentication toolkit for server-side applications. It provides small utilities for OAuth/OIDC providers, password hashing, encryption, random generation, and encodings on top of the Web Crypto API, so developers can compose their own auth flows without a hosted identity service or a full auth framework.

## When to use
- Custom auth implementations needing tested crypto/OAuth primitives.
- Libraries/frameworks embedding runtime-agnostic auth utilities.

## When to avoid
- Greenfield apps wanting complete user/session/email flows (compare Better Auth).
- Teams wanting a hosted login/user store (compare Auth0/Clerk/WorkOS).

## Installation and setup
Install Oslo from npm:
```bash
npm install oslo
```

## Configuration and usage
Use Oslo crypto/encoding subpath utilities:

```typescript
import { alphabet, generateRandomString } from "oslo/crypto";
import { encodeHexLowerCase } from "oslo/encoding";

const code = generateRandomString(alphabet.numeric, 6);
const encoded = encodeHexLowerCase(new TextEncoder().encode(code));
```

## Limitations and trade-offs
- You own user storage, sessions, cookies, CSRF, email verification, and recovery flows.
- Web Crypto availability varies by runtime version; verify Node/edge support for your target.
- Oslo utilities are low-level; OAuth provider quirks still need per-provider testing.

## Security and trust
- Use Oslo random/hash helpers for codes/secrets; never roll your own crypto or store plaintext passwords.
- Validate OAuth state, PKCE, redirects, and tokens server-side; keep client secrets server-only.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Oslo versions semantically; pin the oslo package (and any @oslojs subpackages you adopt) and test auth flows on upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Oslo is distributed under the MIT License in the pilcrowonpaper/oslo repository on GitHub. | https://github.com/pilcrowonpaper/oslo/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Oslo documentation describes the auth toolkit reference, crypto and encoding utilities, OAuth/OIDC helpers, and runtime requirements. | https://oslo.js.org/reference/main/ | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Oslo releases. Current Oslo package split/version alignment across @oslojs subpackages was not pinned here.
