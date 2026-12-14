---
schema_version: "2.0.0"
id: "resource:create-astro"
record_revision: 1
kind: "engineering_resource"
name: "create-astro starter"
aliases: ["create-astro", "npm create astro"]
summary: "Official Astro scaffolding command run as npm create astro to generate a new Astro project from a starter template with docs and integrations."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "static-site", "ssr", "typescript", "javascript", "cli-first", "cross-platform"]
maintainer:
  name: "Astro contributors"
  type: "community"
  url: "https://github.com/withastro"
links:
  official_site: "https://astro.build/"
  documentation: "https://docs.astro.build/en/installation/"
  repository: null
  changelog: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public scaffolding command from the Astro project; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Official project-creation path described in current Astro installation documentation."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 5.0.6
  tracked_majors: []
fit:
  use_when:
    - {statement: "You start a new Astro site and want an official starter scaffolded with docs, TypeScript, and template choice.", evidence_ids: ["ev-001"]}
    - {statement: "You compare Astro starters/examples before committing to a project layout and integration set.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You already have an Astro project; scaffolding creates a new tree rather than upgrading an existing app.", evidence_ids: ["ev-001"]}
    - {statement: "You need an exact pinned layout for reproducible generation; starter contents move with current templates.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "One documented command produces a runnable Astro skeleton, traded against owning generated template code thereafter.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:astro", relation: "requires", conditions: "create-astro scaffolds new applications for the Astro framework.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:typescript", relation: "works_with", conditions: "Generated Astro projects can include TypeScript configuration when that template option is chosen.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Scaffolding writes a new project tree and may install dependencies locally; review generated code and lockfiles before running scripts."
evidence:
  - {id: "ev-001", claim: "Official Astro installation documentation describes creating a project with npm create astro@latest and choosing a starter.", source_url: "https://docs.astro.build/en/installation/", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Astro website presents Astro and its project creation/getting-started path.", source_url: "https://astro.build/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Astro site states 'Astro is free, open-source software made possible by sponsors', per official Astro page. (accessed 2026-12-12).", "source_url": "https://astro.build/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:create-astro: license.spdx (source: https://astro.build/).'
    source_url: https://astro.build/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to resource:create-astro: versions.latest_stable (source: https://www.npmjs.com/package/create-astro).'
    source_url: https://www.npmjs.com/package/create-astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression for the scaffolding package and generated templates was not pinned for this record on 2026-12-11; confirm in package/repository notices."
  - "Latest stable release number was not pinned for this record; pin the create-astro version used to scaffold each project."
spec:
  resource_subtype: "starter_template"
  format: "npm scaffolding CLI (npm create astro) generating Astro starter projects"
  intended_audience: "Web developers, Astro adopters, frontend engineers"
  standard_body: "Astro contributors"
---

# create-astro starter
## Overview
create-astro is the official scaffolding command for Astro, run through npm as `npm create astro@latest`. It prompts for a project directory and starter template, then generates a new Astro project with documentation files, configuration, and example pages. It is the documented starting point for new Astro sites rather than a runtime dependency of existing projects.

## When to use
- You start a new Astro site and want an official starter scaffolded with docs, TypeScript, and template choice.
- You compare Astro starters/examples before committing to a project layout and integration set.

## When to avoid
- You already have an Astro project; scaffolding creates a new tree rather than upgrading an existing app.
- You need an exact pinned layout for reproducible generation; starter contents move with current templates.

## Installation and setup
No separate installation is needed; scaffold with npm per the official installation documentation:

```bash
npm create astro@latest
# answer the prompts: project directory and starter template
```

## Configuration and usage
Install dependencies and start the dev server printed by the generator:

```bash
cd <your-app>
npm install
npm run dev
```

Confirm the exact scripts in the generated `package.json` for your pinned template version, and add framework integrations through Astro tooling rather than editing starter internals blindly.

## Limitations and trade-offs
- Generated starter code is yours to maintain; later template improvements are not applied automatically.
- Starter selection made at scaffold time shapes routing, styling, and content defaults that can be costly to reverse.
- The command fetches current packages/templates; pin versions in lockfiles for reproducible project creation.

## Security and trust
- Review generated dependencies and lockfiles before running project scripts with credentials or network access.
- Remove demo content and secrets examples from starters before deploying a generated site publicly.

## Version notes
- No numbered latest_stable release is recorded; pin the scaffolder and Astro versions used in your project docs.
- Licence expression was not pinned in this record; verify in the published package/repository notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Astro installation documentation for npm create astro | docs.astro.build | 2026-12-11 |
| `ev-002` | Official Astro website | astro.build | 2026-12-11 |

**Unknowns:** Exact licence expression for the scaffolding package and generated templates was not pinned for this record on 2026-12-11; confirm in package/repository notices. Latest stable release number was not pinned for this record; pin the create-astro version used to scaffold each project.
