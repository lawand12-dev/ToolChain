---
schema_version: "2.0.0"
id: "resource:sv-create"
record_revision: 2
kind: "engineering_resource"
name: "sv create (SvelteKit starter)"
aliases: ["sv create", "npx sv create"]
summary: "Official SvelteKit project scaffolding CLI run as npx sv create to generate a new SvelteKit application with a chosen template and options."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "svelte", "ssr", "typescript", "javascript", "cli-first", "cross-platform"]
maintainer:
  name: "SvelteKit contributors"
  type: "community"
  url: "https://github.com/sveltejs"
links:
  official_site: "https://svelte.dev/"
  documentation: "https://svelte.dev/docs/kit/creating-a-project"
  repository: "https://github.com/sveltejs/cli"
  changelog: null
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public scaffolding CLI from the SvelteKit project; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Current documented way to create a SvelteKit project, verified against official SvelteKit documentation on 2026-12-11."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.10.0"
  tracked_majors: [{major: "1", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You start a new SvelteKit app and want the official starter scaffolded with template/type/tooling choices.", evidence_ids: ["ev-001"]}
    - {statement: "You teach SvelteKit and need the documented npx sv create flow reproduced exactly for learners.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a Svelte-only component project without SvelteKit routing/data features; use the Svelte package tooling instead.", evidence_ids: ["ev-001"]}
    - {statement: "You must upgrade an existing project layout; sv create generates a new project rather than migrating one.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Current official starter in one command, traded against owning generated template code and pinned versions thereafter.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:sveltekit", relation: "requires", conditions: "sv create scaffolds applications for the SvelteKit framework.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:svelte", relation: "works_with", conditions: "Generated SvelteKit projects are built with Svelte components and compiler tooling.", status: "verified", evidence_ids: ["ev-001"]}
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Generated SvelteKit projects are developed and built with Vite tooling alongside Svelte components."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Scaffolding writes a new project tree locally and may install dependencies; review generated code before running it with elevated privileges."
evidence:
  - {id: "ev-001", claim: "Official SvelteKit creating-a-project documentation says the easiest way to start is to run npx sv create.", source_url: "https://svelte.dev/docs/kit/creating-a-project", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official sveltejs/kit-template-default repository is the default SvelteKit template generated for new projects.", source_url: "https://github.com/sveltejs/kit-template-default", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.10.0 confirmed via npm registry 'sv' package (the Svelte CLI behind `npx sv create`): latest dist-tag 1.10.0, description 'A command line interface (CLI) for creating and maintaining Svelte applications'. (accessed 2026-12-12).", "source_url": "https://www.npmjs.com/package/sv", "source_tier": "tier1_official_primary", "version_scope": "1.10.0", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Svelte CLI repo (sv create) is MIT licensed and states Svelte is an MIT-licensed open source project, per official Svelte CLI repo page. (accessed 2026-12-12).", "source_url": "https://github.com/sveltejs/cli", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official sveltejs/cli LICENSE file states the MIT License terms for the Svelte CLI behind sv create."
    source_url: "https://github.com/sveltejs/cli/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Vite site presents Vite as next-generation frontend tooling for fast development and builds."
    source_url: "https://vite.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for the sv CLI and generated templates was not pinned for this record on 2026-12-11; confirm in SvelteKit repository notices."
  - "Latest stable release number was not pinned for this record; pin the sv/SvelteKit versions used to scaffold each project."
spec:
  resource_subtype: "starter_template"
  format: "Interactive scaffolding CLI (npx sv create) generating SvelteKit starter projects"
  intended_audience: "Svelte/SvelteKit developers, frontend engineers, students"
  standard_body: "SvelteKit contributors"
---

# sv create (SvelteKit starter)
## Overview
sv create is the official scaffolding CLI for SvelteKit. The SvelteKit documentation presents `npx sv create` as the easiest way to start a new SvelteKit app: it prompts for project options such as template and TypeScript/tooling setup, then writes a ready-to-run project whose default template is published as sveltejs/kit-template-default.

## When to use
- You start a new SvelteKit app and want the official starter scaffolded with template/type/tooling choices.
- You teach SvelteKit and need the documented npx sv create flow reproduced exactly for learners.

## When to avoid
- You need a Svelte-only component project without SvelteKit routing/data features; use the Svelte package tooling instead.
- You must upgrade an existing project layout; sv create generates a new project rather than migrating one.

## Installation and setup
No separate installation is needed; scaffold with npx per the official SvelteKit documentation:

```bash
npx sv create my-app
cd my-app
```

## Configuration and usage
Install dependencies if the scaffolder did not, then run the dev server from the generated project:

```bash
npm install
npm run dev
```

Confirm the exact scripts in the generated `package.json` for your pinned template version, and choose a deployment adapter for your target environment before building for production.

## Limitations and trade-offs
- Generated code is yours to maintain; later SvelteKit template improvements are not applied automatically.
- Template and tooling choices made at scaffold time are costly to reverse without manual migration.
- Scaffolding fetches current packages; pin versions in lockfiles for reproducible project creation.

## Security and trust
- Review generated dependencies and lockfiles before first run; scaffolding executes package-manager commands locally.
- Keep environment variables and secrets out of the generated starter's example files before sharing the project.

## Version notes
- No numbered latest_stable release is recorded; pin the sv and SvelteKit versions you scaffolded with in your project docs.
- Licence expression was not pinned in this record; verify in the SvelteKit repository notices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official SvelteKit creating-a-project documentation for npx sv create | svelte.dev | 2026-12-11 |
| `ev-002` | Official default SvelteKit template repository | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression for the sv CLI and generated templates was not pinned for this record on 2026-12-11; confirm in SvelteKit repository notices. Latest stable release number was not pinned for this record; pin the sv/SvelteKit versions used to scaffold each project.
