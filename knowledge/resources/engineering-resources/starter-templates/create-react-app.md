---
schema_version: "2.0.0"
id: "resource:create-react-app"
record_revision: 2
kind: "engineering_resource"
name: "create-react-app"
aliases: ["CRA", "create-react-app"]
summary: "Deprecated React scaffolding CLI that generated a zero-configuration React app with one command; retained for existing CRA projects and tutorials, not new production apps."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "react", "javascript", "frontend", "cli-first"]
maintainer:
  name: "React team"
  type: "community"
  url: "https://github.com/react"
external_ids:
  github_repo: "react/create-react-app"
links:
  official_site: "https://create-react-app.dev/"
  documentation: "https://create-react-app.dev/docs/getting-started/"
  repository: "https://github.com/react/create-react-app"
  changelog: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source scaffolding CLI in the react/create-react-app repository."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Deprecated for new apps since February 2025 per the React team; in long-term stasis/maintenance mode — migrate new projects to a framework or Vite setup."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.0.1"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-07-22'
    - major: '1'
      status: eol
      released_at: '2017-05-19'
      snapshot_path: "knowledge/versions/resource-create-react-app/1.md"
      migration_url: "https://api.github.com/repos/react/create-react-app/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2018-10-02'
      snapshot_path: "knowledge/versions/resource-create-react-app/2.md"
      migration_url: "https://api.github.com/repos/react/create-react-app/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2019-04-22'
      snapshot_path: "knowledge/versions/resource-create-react-app/3.md"
      migration_url: "https://api.github.com/repos/react/create-react-app/releases?per_page=100&page=1"
    - major: '4'
      status: unknown
      released_at: '2020-10-23'
    - major: '5'
      status: current
      released_at: '2021-12-14'
fit:
  use_when:
    - {statement: "You maintain an existing Create React App project or follow a tutorial built on its conventions and generated layout.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need to reproduce a legacy CRA scaffold exactly for a frozen maintenance branch.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You start a new production React app; the React team deprecated CRA for new apps and recommends frameworks or Vite/Parcel/Rsbuild setups.", evidence_ids: ["ev-001"]}
    - {statement: "You need custom webpack configuration without ejecting; CRA hides build config until you eject the whole setup.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Zero-configuration familiar scaffold, traded against a deprecated, unmaintained upstream with eject-based customisation.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", conditions: "create-react-app scaffolds new React applications with no build configuration.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:create-next-app", relation: "alternative_to", conditions: "For new apps the React team recommends a framework such as Next.js over CRA; create-next-app is the official Next.js scaffold.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:vite", relation: "alternative_to", conditions: "Both scaffold and serve React applications; Vite provides a dev server and build tooling while Create React App is deprecated and in maintenance mode.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Scaffolding writes a project tree and installs dependencies; CRA no longer receives active maintenance, so audit the lockfile and plan migration rather than extending the scaffold."
evidence:
  - {id: "ev-001", claim: "The React team blog post sunsets Create React App: it is deprecated for new apps, has no active maintainers, and continues only in maintenance mode.", source_url: "https://react.dev/blog/2025/02/14/sunsetting-create-react-app", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official react/create-react-app repository publishes the MIT-licensed CRA scaffolding CLI and states it is now in long-term stasis.", source_url: "https://github.com/react/create-react-app", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official react/create-react-app release v5.0.1 confirms latest stable version 5.0.1.","source_url":"https://github.com/react/create-react-app/releases/tag/v5.0.1","source_tier":"tier1_official_primary","version_scope":"5.0.1","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official react/create-react-app releases page publishes the 5.x release history used for tracked majors.'
    source_url: https://github.com/react/create-react-app/releases
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official Create React App documentation covers getting started with the scaffolding tool.'
    source_url: https://create-react-app.dev/docs/getting-started/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Latest stable release number was not pinned for this record; pin the exact CRA version when maintaining a legacy project."
  - "Exact migration path (framework vs Vite/Parcel/Rsbuild) depends on the app; follow current React installation guidance for new projects."
spec:
  resource_subtype: "starter_template"
  format: "npm scaffolding CLI (npx create-react-app) generating zero-configuration React project templates"
  intended_audience: "React learners following CRA tutorials, maintainers of existing CRA projects"
  standard_body: "React team"
---

# create-react-app
## Overview
create-react-app (CRA) is the scaffolding CLI that set up a modern React web app by running one command, generating a project with webpack and Babel preconfigured so no build configuration was needed. In February 2025 the React team deprecated it for new apps: it has no active maintainers and is in long-term stasis, continuing only in maintenance mode. This record is retained honestly as an archived/deprecated starter for existing projects and tutorials, not as a recommendation for new production apps.

## When to use
- You maintain an existing Create React App project or follow a tutorial built on its conventions and generated layout.
- You need to reproduce a legacy CRA scaffold exactly for a frozen maintenance branch.

## When to avoid
- You start a new production React app; the React team deprecated CRA for new apps and recommends frameworks or Vite/Parcel/Rsbuild setups.
- You need custom webpack configuration without ejecting; CRA hides build config until you eject the whole setup.

## Installation and setup
For legacy reproduction only, scaffold with npm as documented historically:

```bash
npx create-react-app my-app
cd my-app
```

Expect a deprecation warning on install. For any new app, stop here and use a current React framework or a Vite-based setup instead.

## Configuration and usage
Legacy CRA projects use the generated npm scripts; confirm the exact scripts in the generated `package.json` for your pinned version:

```bash
npm start
npm test
npm run build
```

Budget migration work (framework adoption or moving the build to Vite) for actively developed CRA codebases rather than adding features on the deprecated scaffold.

## Limitations and trade-offs
- Deprecated upstream: no active maintainers, so new React/ecosystem compatibility work should not be expected.
- Zero-config convenience becomes opacity once webpack/Babel changes are needed; ejecting forks the whole build setup into your repo.
- Generated templates age quickly against current React guidance, docs, and tooling defaults.

## Security and trust
- Treat the scaffold and its lockfile as unmaintained dependencies: audit installed packages and avoid running legacy templates with credentials.
- Prioritise migration of production CRA apps to a maintained framework/build setup to regain security updates.
- Do not eject casually; ejected configuration becomes code your team must secure and maintain unaided.

## Version notes
- No numbered latest_stable release is recorded; pin the exact CRA version only when reproducing a legacy project.
- The React team published a final-compatible CRA release for React 19 alongside the deprecation, and the tool continues in maintenance mode.
- Scaffolding tooling in the official repository is MIT-licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | React team deprecation/sunsetting announcement for CRA | react.dev | 2026-12-11 |
| `ev-002` | Official CRA repository, MIT licence, long-term stasis | github.com | 2026-12-11 |

**Unknowns:** Latest stable release number was not pinned for this record; pin the exact CRA version when maintaining a legacy project. Exact migration path (framework vs Vite/Parcel/Rsbuild) depends on the app; follow current React installation guidance for new projects.
