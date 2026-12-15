---
schema_version: "2.0.0"
id: "tech:shadcn-ui"
record_revision: 2
kind: "library"
name: "shadcn/ui"
aliases: ["shadcn", "@shadcn/ui"]
summary: "Copy-in React component distribution built on Radix primitives and Tailwind CSS, installed per-component via the shadcn CLI."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "typescript", "components", "tailwindcss", "cli-first"]
maintainer:
  name: "shadcn (Vercel) contributors"
  type: "community"
  url: "https://ui.shadcn.com"
external_ids:
  purl: "pkg:npm/shadcn"
  github_repo: "shadcn-ui/ui"
  npm_package: "shadcn"
  context7_id: "/shadcn-ui/ui"
links:
  official_site: "https://ui.shadcn.com"
  documentation: "https://ui.shadcn.com/docs"
  repository: "https://github.com/shadcn-ui/ui"
  changelog: "https://github.com/shadcn-ui/ui/releases"
  security_advisories: "https://github.com/shadcn-ui/ui/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source components and CLI; copied source becomes part of your codebase under MIT terms."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["TypeScript", "React", "CSS"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively released CLI/component line; shadcn@4.24.1 verified on 2026-12-11 (GitHub release tag shadcn@4.24.1, npm shadcn latest matches)."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.24.1"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want accessible React components you own and can restyle, built on Radix primitives with Tailwind utilities."
      evidence_ids: ["ev-002"]
    - statement: "Your design system prefers copy-in source over a black-box component dependency."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You do not use React/TypeScript or Tailwind CSS in the target app."
      evidence_ids: ["ev-002"]
    - statement: "You need centrally versioned, vendor-supported components with upgrade SLAs instead of owned copies."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full source ownership and customisability traded against maintaining copied components and their upstream diffs yourself."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:radix-ui"
    relation: "requires"
    source_version_range: ">=4.24"
    target_version_range: null
    conditions: "shadcn/ui components compose Radix headless primitives (@radix-ui/react-*) as their behaviour layer."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: ">=4.24"
    target_version_range: ">=4.0"
    conditions: "shadcn/ui styles components with Tailwind utility classes and CSS-variable theming."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: ">=4.24"
    target_version_range: ">=18"
    conditions: "Components are React components installed into a React application."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:babel
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:modelcontextprotocol-server
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dedent
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:deepmerge
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fast-glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:kleur
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:open
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:postcss
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:prompts
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:recast
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:stringify-object
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:validate-npm-package-name
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "npm_install"]
  trust_notes: "The CLI writes source into your repo and installs Radix/icon dependencies; review generated code and pin the CLI version in scripts."
evidence:
  - id: "ev-001"
    claim: "shadcn-ui/ui release shadcn@4.24.1 is published on GitHub under the MIT License; npm shadcn latest is 4.24.1."
    source_url: "https://github.com/shadcn-ui/ui/releases/tag/shadcn%404.24.1"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official shadcn/ui documentation describes copy-in components on Radix + Tailwind, CLI init/add flows, and components.json configuration."
    source_url: "https://ui.shadcn.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for shadcn/ui lists versioned releases and changes."
    source_url: "https://github.com/shadcn-ui/ui/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for shadcn/ui describes the product, its features, and intended use."
    source_url: "https://ui.shadcn.com"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"@babel/core\": \"^7.28.0\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"@modelcontextprotocol/server\": \"^2.3.1\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"commander\": \"^14.0.0\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"dedent\": \"^1.6.0\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"deepmerge\": \"^4.3.1\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"execa\": \"^9.6.0\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"fast-glob\": \"^3.3.3\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"fs-extra\": \"^11.3.1\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"kleur\": \"^4.1.5\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"open\": \"^11.0.4\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"ora\": \"^8.2.0\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"postcss\": \"^8.5.23\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"prompts\": \"^2.4.2\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"recast\": \"^0.23.11\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"stringify-object\": \"^5.0.0\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"undici\": \"^7.30.1\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"validate-npm-package-name\": \"^7.0.1\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at tag shadcn@4.24.1 declares \"zod\": \"^4.2.0\" in dependencies."
    source_url: "https://github.com/shadcn-ui/ui/blob/shadcn@4.24.1/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "4.24.1"
    observed_at: "2026-12-15"
unknowns:
  - "Per-component upstream changes between CLI releases are delivered as new copied source; diffing strategy is up to the consuming team."
spec:
  package_ecosystem: "npm"
  package_name: "shadcn"
  install_command: "npx shadcn@4.24.1 init"
  module_formats: ["esm", "source_tsx"]
  runtime_requirements: "React >=18 and Tailwind CSS in the consuming application"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# shadcn/ui

## Overview
shadcn/ui is not a hosted component library: the `shadcn` CLI copies accessible React component source (built on Radix primitives and styled with Tailwind CSS) into your repository under `components/ui/`. You own and can modify that source, theme it with CSS variables, and compose it like any in-repo code. The CLI, registry, and themes are versioned and MIT-licensed.

## When to use
- React/TypeScript apps wanting owned, restyleable components without a heavy design-system dependency.
- Teams whose theming is Tailwind/CSS-variable driven.
- Products where component source customisation is a requirement.

## When to avoid
- Non-React stacks or apps without Tailwind.
- Teams wanting upgrade-managed vendor components with support contracts.

## Installation and setup

```bash
npx shadcn@4.24.1 init   # creates components.json and CSS variables
npx shadcn@4.24.1 add button dialog
```

`init` detects your framework alias (for example `@/components`) and installs primitive/icon dependencies.

## Configuration and usage
`components.json` pins style, base color, icon library, and path aliases. Copied components are ordinary React source:

```tsx
import { Button } from "@/components/ui/button";

export function SaveBar() {
  return <Button variant="default">Save changes</Button>;
}
```

Re-run `shadcn add` to pull newer component source; review the diff like any vendor update, since there is no node_modules version to roll back automatically.

## Limitations and trade-offs
- You maintain copied components: accessibility fixes upstream must be pulled and merged manually.
- CLI/registry evolution (v4 line) can change `components.json` schema expectations.
- Every app copy diverges; design-system governance is on you.

## Security and trust
- Treat CLI-generated code as dependency code: read diffs before merging `shadcn add` output.
- Pin the CLI version in onboarding scripts (`shadcn@4.24.1`) for reproducibility.
- Component accessibility inherits Radix behaviour, but your composed patterns still need testing.

## Version notes
- `4.24.1` is the latest verified stable CLI release as of 2026-12-11 (GitHub tag `shadcn@4.24.1`).
- Component source in your repo is thereafter versioned by your own git history.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `shadcn@4.24.1`, MIT licence | GitHub releases | 2026-12-11 |
| `ev-002` | Copy-in Radix+Tailwind components, CLI flows | ui.shadcn.com/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Upstream diff strategy for copied components is team-defined.
