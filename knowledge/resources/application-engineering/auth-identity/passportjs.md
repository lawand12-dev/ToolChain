---
schema_version: "2.0.0"
id: "tech:passportjs"
record_revision: 2
kind: "library"
name: "Passport.js"
aliases: ["Passport"]
summary: "Extensible Node.js authentication middleware for Express providing 500+ strategies for passwords, OAuth, and enterprise protocols."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "javascript", "nodejs", "auth"]
maintainer: {name: "Passport.js Contributors", type: "community", url: "https://www.passportjs.org"}
external_ids: {npm_package: "passport", purl: "pkg:npm/passport", github_repo: "passportjs/passport"}
links:
  official_site: "https://www.passportjs.org"
  documentation: "https://www.passportjs.org/docs/"
  repository: "https://github.com/passportjs/passport"
  security_advisories: "https://github.com/passportjs/passport/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Node.js middleware."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  note: "Core releases are infrequent while the strategy ecosystem remains the main integration surface; audit individual strategies."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.7.0"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2011-10-08"}]
fit:
  use_when:
    - {statement: "You are building Express/session-based Node.js auth and want pluggable strategies for local passwords, OAuth providers, SAML, or JWT.", evidence_ids: ["ev-002"]}
    - {statement: "You need to preserve an existing Express session architecture while adding external identity providers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a framework-agnostic TypeScript auth library integration with built-in user/session storage (consider Better Auth).", evidence_ids: ["ev-002"]}
    - {statement: "You want a managed hosted identity platform with login UI and user store included.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Passport's strategy ecosystem is its strength, but each strategy is a separate dependency whose maintenance and security posture must be assessed.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "requires", conditions: "Passport.js is Node.js middleware designed around Express-style req/res/next flow.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:better-auth", relation: "alternative_to", conditions: "Passport is strategy middleware for Express sessions; Better Auth is a framework-agnostic TS auth library with its own storage.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Passport.js is designed to drop into Express-based web applications as authentication middleware."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket", "session_secret_env"]
  trust_notes: "Use secure, httpOnly session cookies, rotate strategy client secrets, and audit each strategy package before production use."
evidence:
  - id: "ev-001"
    claim: "Passport.js is distributed under the MIT License in the passportjs/passport repository."
    source_url: "https://github.com/passportjs/passport"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Passport.js documentation describes installing Passport, configuring strategies, and authenticating routes."
    source_url: "https://www.passportjs.org/docs/"
    source_tier: "tier1_official_primary"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Passport.js site describes Passport as authentication middleware for Node.js that can be dropped into any Express-based web application."
    source_url: "https://www.passportjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Passport.js documentation describes installing Passport, configuring strategies, and authenticating routes."
    source_url: "https://www.passportjs.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Passport.js site states Passport can be unobtrusively dropped in to any Express-based web application."
    source_url: "https://www.passportjs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: ["Exact latest passport patch and per-strategy maintenance status were not verified in this revision; audit each strategy package."]
spec:
  package_ecosystem: "npm"
  package_name: "passport"
  install_command: "npm install passport"
  module_formats: ["cjs", "esm"]
  runtime_requirements: "Node.js with Express-style middleware"
  tree_shakeable: true
  typescript_types: "definitely_typed"
  zero_dependencies: false
---

# Passport.js

## Overview
Passport.js is authentication middleware for Node.js, primarily used with Express. It delegates credential verification to pluggable strategies (local password, OAuth/OIDC providers, SAML, JWT, and hundreds of community strategies) and integrates the result with sessions or your own login flow.

## When to use
- Express apps adding OAuth/social or enterprise login to existing sessions.
- Backends that need a specific strategy ecosystem rather than a full auth framework.

## When to avoid
- Greenfield TypeScript apps that prefer a batteries-included auth library with database adapters (compare Better Auth).
- Teams wanting hosted login pages and a managed user store.

## Installation and setup
Install Passport and the strategy package for your provider:

```bash
npm install passport
npm install passport-google-oauth20
```

## Configuration and usage
Configure a strategy and a callback route:

```javascript
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback",
}, (accessToken, refreshToken, profile, done) => done(null, profile)));

// app.get("/auth/google", passport.authenticate("google", { scope: ["profile"] }));
```

## Limitations and trade-offs
- You own user storage, sessions, password policy, and most account-recovery flows.
- Strategy quality varies widely; each package needs individual vetting.

## Security and trust
- Set strong session secrets, secure/httpOnly cookies, and CSRF protection appropriate to your session model.
- Verify strategy callback URLs and scopes with providers; never trust profile data without account linking rules.

## Version notes
- Core `passport` versions change slowly; pin strategies separately and review their maintenance status.
- Test strategy upgrades against provider sandbox changes before production rollout.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | https://github.com/passportjs/passport | 2026-12-11 |
| `ev-002` | Official Passport.js documentation | https://www.passportjs.org/docs/ | 2026-12-11 |

**Unknowns:** Exact latest passport patch and per-strategy maintenance status were not verified in this revision; audit each strategy package.
