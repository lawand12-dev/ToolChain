---
schema_version: "2.0.0"
id: "resource:create-nuxt"
record_revision: 1
kind: "engineering_resource"
name: "create-nuxt starter"
aliases: ["create-nuxt", "npm create nuxt"]
summary: "Official Nuxt scaffolding command run as npm create nuxt to generate a new Nuxt application project with a chosen template setup."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "vue", "ssr", "typescript", "javascript", "cli-first", "cross-platform"]
maintainer:
  name: "Nuxt contributors"
  type: "community"
  url: "https://github.com/nuxt"
links:
  official_site: "https://nuxt.com/"
  documentation: "https://nuxt.com/docs/getting-started/installation"
  repository: null
  changelog: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public scaffolding command from the Nuxt project; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Current documented project-creation path in Nuxt installation documentation."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 3.25.1
  tracked_majors: []
fit:
  use_when:
    - {statement: "You start a new Nuxt app and want the official starter scaffolded with current Nuxt defaults.", evidence_ids: ["ev-001"]}
    - {statement: "You follow Nuxt getting-started material and need the same create command the docs prescribe.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a Vue-only app without Nuxt routing/SSR conventions; scaffold plain Vue/Vite tooling instead.", evidence_ids: ["ev-002"]}
    - {statement: "You are adding Nuxt to an existing repository layout; generation creates a new project, not an in-place migration.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Documented one-command Nuxt skeleton, traded against owning generated template code and version pins thereafter.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nuxt", relation: "requires", conditions: "create-nuxt scaffolds new applications for the Nuxt framework.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:vue", relation: "works_with", conditions: "Generated Nuxt projects are Vue applications using Nuxt routing and rendering conventions.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Scaffolding writes a new project tree locally and may install dependencies; review generated code before running scripts."
evidence:
  - {id: "ev-001", claim: "Official Nuxt installation documentation describes starting a project with npm create nuxt@latest.", source_url: "https://nuxt.com/docs/getting-started/installation", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Nuxt website presents Nuxt as the Vue framework for full-stack applications.", source_url: "https://nuxt.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Nuxt site states Nuxt is and will always remain free and open source under the MIT License, per official Nuxt page. (accessed 2026-12-12).", "source_url": "https://nuxt.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:create-nuxt: license.spdx (source: https://nuxt.com/).'
    source_url: https://nuxt.com/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to resource:create-nuxt: versions.latest_stable (source: https://www.npmjs.com/package/create-nuxt).'
    source_url: https://www.npmjs.com/package/create-nuxt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression for the scaffolding package and generated templates was not pinned for this record on 2026-12-11; confirm in Nuxt package notices."
  - "Latest stable release number was not pinned for this record; pin the create-nuxt/Nuxt versions used to scaffold each project."
spec:
  resource_subtype: "starter_template"
  format: "npm scaffolding CLI (npm create nuxt) generating Nuxt starter projects"
  intended_audience: "Vue/Nuxt developers, full-stack web engineers"
  standard_body: "Nuxt contributors"
---

# create-nuxt starter
## Overview
create-nuxt is the official scaffolding entry point for Nuxt, run through npm as `npm create nuxt@latest <project>`. The Nuxt installation documentation prescribes it for starting a new Nuxt application, producing a project skeleton with Nuxt configuration, pages/components conventions, and TypeScript support ready for `npm run dev`.

## When to use
- You start a new Nuxt app and want the official starter scaffolded with current Nuxt defaults.
- You follow Nuxt getting-started material and need the same create command the docs prescribe.

## When to avoid
- You need a Vue-only app without Nuxt routing/SSR conventions; scaffold plain Vue/Vite tooling instead.
- You are adding Nuxt to an existing repository layout; generation creates a new project, not an in-place migration.

## Installation and setup
No separate installation is needed; scaffold with npm per the official installation documentation:

```bash
npm create nuxt@latest my-app
cd my-app
```

## Configuration and usage
Install dependencies and start the development server printed by the generator:

```bash
npm install
npm run dev
```

Confirm exact scripts in the generated `package.json` for your pinned version, and use Nuxt configuration layers/app structure as generated rather than assuming older Nuxt 2 layouts.

## Limitations and trade-offs
- Generated code is yours to maintain; later Nuxt template improvements are not applied automatically.
- File-system routing and SSR defaults chosen at scaffold time shape the app and are costly to unwind.
- Scaffolding fetches current packages; pin versions in lockfiles for reproducible creation.

## Security and trust
- Review generated dependencies and lockfiles before first run; scaffolding executes package-manager commands locally.
- Keep secrets in environment files that are excluded from version control in the generated project.

## Version notes
- No numbered latest_stable release is recorded; pin the scaffolder and Nuxt versions used in your project docs.
- Licence expression was not pinned in this record; verify in the published Nuxt package notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Nuxt installation documentation for npm create nuxt | nuxt.com | 2026-12-11 |
| `ev-002` | Official Nuxt website | nuxt.com | 2026-12-11 |

**Unknowns:** Exact licence expression for the scaffolding package and generated templates was not pinned for this record on 2026-12-11; confirm in Nuxt package notices. Latest stable release number was not pinned for this record; pin the create-nuxt/Nuxt versions used to scaffold each project.
