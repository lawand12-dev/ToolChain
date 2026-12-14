---
schema_version: "2.0.0"
id: "resource:create-vite"
record_revision: 1
kind: "engineering_resource"
name: "create-vite"
aliases: ["create-vite", "npm create vite"]
summary: "Official Vite scaffolding CLI run as npm create vite to generate a new Vite project from a starter template such as vanilla, Vue, or React."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "vite", "typescript", "javascript", "react", "vue", "cli-first", "frontend"]
maintainer:
  name: "Vite contributors"
  type: "community"
  url: "https://github.com/vitejs"
links:
  official_site: "https://vite.dev/"
  documentation: "https://vite.dev/guide/"
  repository: null
  changelog: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public scaffolding command from the Vite project; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Official Vite project-creation path described in current Vite documentation; distinct starter record from the Vite tool record."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 9.4.1
  tracked_majors: []
fit:
  use_when:
    - {statement: "You start a new Vite app and want an official starter scaffolded with framework/template choice and TypeScript option.", evidence_ids: ["ev-001"]}
    - {statement: "You compare vanilla, Vue, or React Vite templates before committing to a project layout and build setup.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You already have a Vite project; scaffolding creates a new tree rather than upgrading an existing app.", evidence_ids: ["ev-001"]}
    - {statement: "You chose a full-stack framework such as Next.js; create-vite generates a Vite frontend project, not a framework starter.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "One documented command produces a runnable Vite skeleton, traded against owning generated template code thereafter.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vite", relation: "requires", conditions: "create-vite scaffolds new applications for the Vite build tool; repository is null here because vitejs/vite is already the tech:vite repository.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:react", relation: "works_with", conditions: "A React template is one of the framework templates create-vite can scaffold.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Scaffolding writes a new project tree and may install dependencies; review generated code and lockfiles before running scripts or adding secrets."
evidence:
  - {id: "ev-001", claim: "Official Vite documentation describes scaffolding a project with npm create vite@latest and choosing a framework/template.", source_url: "https://vite.dev/guide/", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Vite website presents Vite and its project creation/getting-started path.", source_url: "https://vite.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Vite site states Vite is MIT Licensed and will always be free and open source, per official Vite page. (accessed 2026-12-12).", "source_url": "https://vite.dev/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:create-vite: license.spdx (source: https://vite.dev/).'
    source_url: https://vite.dev/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to resource:create-vite: versions.latest_stable (source: https://www.npmjs.com/package/create-vite?activeTab=versions).'
    source_url: https://www.npmjs.com/package/create-vite?activeTab=versions
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression for the scaffolding package and generated templates was not pinned for this record on 2026-12-11; confirm in package/repository notices."
  - "Latest stable release number was not pinned for this record; pin the create-vite version used to scaffold each project."
spec:
  resource_subtype: "starter_template"
  format: "npm scaffolding CLI (npm create vite) generating Vite starter projects"
  intended_audience: "Web developers, Vite adopters, frontend engineers"
  standard_body: "Vite contributors"
---

# create-vite
## Overview
create-vite is the official scaffolding CLI for Vite, run through npm as `npm create vite@latest`. It prompts for a project directory and a template (such as vanilla, Vue, or React, with TypeScript options), then generates a new Vite project skeleton. It is the documented starting point for new Vite apps rather than a runtime dependency of existing projects, and is a distinct starter record from the Vite tool itself.

## When to use
- You start a new Vite app and want an official starter scaffolded with framework/template choice and TypeScript option.
- You compare vanilla, Vue, or React Vite templates before committing to a project layout and build setup.

## When to avoid
- You already have a Vite project; scaffolding creates a new tree rather than upgrading an existing app.
- You chose a full-stack framework such as Next.js; create-vite generates a Vite frontend project, not a framework starter.

## Installation and setup
No separate installation is needed; scaffold with npm per the official Vite guide:

```bash
npm create vite@latest
# answer the prompts: project directory and template/framework
```

## Configuration and usage
Install dependencies and start the dev server printed by the generator:

```bash
cd <your-app>
npm install
npm run dev
```

Confirm the exact scripts in the generated `package.json` for your pinned template version, and add framework tooling through each framework's own Vite plugin/docs rather than editing starter internals blindly.

## Limitations and trade-offs
- Generated starter code is yours to maintain; later template improvements are not applied automatically.
- Template selection made at scaffold time shapes routing, styling, and build defaults that can be costly to reverse.
- The command fetches current packages/templates; pin versions in lockfiles for reproducible project creation.

## Security and trust
- Review generated dependencies and lockfiles before running project scripts with credentials or network access.
- Remove demo content and example secrets from starters before deploying a generated app publicly.

## Version notes
- No numbered latest_stable release is recorded; pin the scaffolder and Vite versions used in your project docs.
- Repository is recorded as null for this starter because the Vite monorepo is already the repository of the Vite tool record.
- Licence expression was not pinned in this record; verify in the published package/repository notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Vite guide for npm create vite scaffolding | vite.dev | 2026-12-11 |
| `ev-002` | Official Vite website | vite.dev | 2026-12-11 |

**Unknowns:** Exact licence expression for the scaffolding package and generated templates was not pinned for this record on 2026-12-11; confirm in package/repository notices. Latest stable release number was not pinned for this record; pin the create-vite version used to scaffold each project.
