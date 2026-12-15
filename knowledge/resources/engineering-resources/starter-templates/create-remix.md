---
schema_version: "2.0.0"
id: "resource:create-remix"
record_revision: 2
kind: "engineering_resource"
name: "create-remix starter"
aliases: ["create-remix"]
summary: "Official create-remix scaffolding CLI that generates a new Remix application (nested routes, loaders, actions) from a starter template with one command."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "react", "fullstack", "ssr", "routing", "typescript", "cli-first"]
maintainer:
  name: "Remix team"
  type: "community"
  url: "https://remix.run"
external_ids:
  purl: "pkg:npm/create-remix"
  npm_package: "create-remix"
links:
  official_site: "https://remix.run"
  documentation: "https://remix.run/docs/start/quickstart"
  repository: https://github.com/remix-run/remix
  changelog: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed official scaffolding CLI published in the remix-run/remix monorepo (repository owned by tech:remix)."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "create-remix scaffolds Remix v2-era apps; current Remix development continues as React Router v7 framework mode — check current docs before starting new projects."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.17.5"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2023-09-15"}]
fit:
  use_when:
    - {statement: "You start a new Remix application and want the official template with nested routes, loaders, and actions pre-wired.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You learn Remix by generating a clean app and inspecting its file-convention routes and data APIs.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You start a new full-stack React app without first checking the React Router v7 framework-mode direction that succeeded Remix.", evidence_ids: ["ev-001"]}
    - {statement: "You need to add Remix to an existing repository; create-remix generates a new app directory rather than installing into a monorepo package.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Official template close to upstream Remix, traded against v2-era templates as development moves to React Router framework mode.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:remix", relation: "requires", conditions: "create-remix scaffolds new Remix applications; the remix-run/remix repository is recorded under tech:remix, so repository is null here.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:react-router", relation: "works_with", conditions: "Generated Remix apps build on React Router primitives, and current Remix development continues as React Router v7 framework mode.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "create-remix is run via npx and npm per the official Remix quickstart."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Scaffolding writes a project tree and installs template dependencies; pin create-remix and audit the generated lockfile before first commit."
evidence:
  - {id: "ev-001", claim: "The official Remix quickstart documents creating a new Remix app with create-remix (npx create-remix@latest).", source_url: "https://remix.run/docs/start/quickstart", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official remix-run/remix repository (MIT) publishes the Remix framework and the create-remix scaffolding package.", source_url: "https://github.com/remix-run/remix", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official remix-run/remix releases page publishes versioned Remix releases including the create-remix package line.", source_url: "https://github.com/remix-run/remix/releases", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official remix-run/remix releases page publishes the 2.x release history used for tracked majors.", source_url: "https://github.com/remix-run/remix/releases", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official remix-run/remix v2 branch packages/create-remix directory publishes the create-remix scaffolding package source."
    source_url: "https://github.com/remix-run/remix/tree/v2/packages/create-remix"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Remix quickstart initializes projects with npx create-remix@latest and npm commands."
    source_url: "https://remix.run/docs/start/quickstart"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact template/default dependency set varies by create-remix version; pin the version and inspect the generated package.json."
  - "For new apps after the React Router v7 transition, confirm in current Remix/React Router docs whether create-remix or the framework-mode setup is recommended."
spec:
  resource_subtype: "starter_template"
  format: "npm scaffolding CLI (create-remix) generating a new Remix application from starter templates"
  intended_audience: "Remix/React full-stack developers, engineers learning Remix route and data conventions"
  standard_body: "Remix team"
---

# create-remix starter
## Overview
create-remix is the official scaffolding CLI for Remix. Running it generates a new Remix application from a starter template with nested routes, loaders, and actions pre-wired, so you can start from upstream conventions instead of assembling server and routing setup by hand. The package is published from the remix-run/remix monorepo, which is recorded under tech:remix in this catalog, so repository is null on this record. Current Remix development continues as React Router v7 framework mode, so check the current docs before choosing it for a brand-new app.

## When to use
- You start a new Remix application and want the official template with nested routes, loaders, and actions pre-wired.
- You learn Remix by generating a clean app and inspecting its file-convention routes and data APIs.

## When to avoid
- You start a new full-stack React app without first checking the React Router v7 framework-mode direction that succeeded Remix.
- You need to add Remix to an existing repository; create-remix generates a new app directory rather than installing into a monorepo package.

## Installation and setup
Scaffold with npm as documented in the official quickstart, then install and run the generated app:

```bash
npx create-remix@latest my-app
cd my-app
npm install
npm run dev
```

Pin a create-remix version for reproducible project creation instead of relying on whatever `@latest` resolves to on the day.

## Configuration and usage
The generated app follows Remix file conventions: routes live under `app/routes`, and data loading/mutation belongs in route loaders and actions. Confirm the exact scripts and default template in the generated `package.json` and `app/root.tsx` for your pinned version:

```text
app/routes/_index.tsx   index route for the generated app
app/root.tsx            root layout/entry for the generated app
package.json            generated scripts (dev, build, start) and pinned dependencies
```

## Limitations and trade-offs
- Official template close to upstream Remix, traded against v2-era templates as development moves to React Router framework mode.
- A new-directory generator: it does not add Remix to an existing app, package, or monorepo workspace; template defaults vary by version, so inspect the generated tree.

## Security and trust
- Scaffolding writes a project tree and installs template dependencies; pin create-remix and audit the generated lockfile before first commit.
- Review generated environment handling before adding secrets; keep credentials in environment variables, never in route code.
- Before building on the scaffold long-term, confirm the supported Remix/React Router direction in current upstream docs.

## Version notes
- No numbered latest_stable release is recorded; pin the exact create-remix version used to scaffold.
- The scaffolding package is published from the MIT-licensed remix-run/remix monorepo, recorded under tech:remix (hence repository null here).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official quickstart documents `npx create-remix@latest` | remix.run | 2026-12-11 |
| `ev-002` | Official remix-run/remix repository (MIT) publishes create-remix | github.com | 2026-12-11 |

**Unknowns:** Exact template/default dependency set varies by create-remix version; pin the version and inspect the generated package.json. For new apps after the React Router v7 transition, confirm in current Remix/React Router docs whether create-remix or the framework-mode setup is recommended.
