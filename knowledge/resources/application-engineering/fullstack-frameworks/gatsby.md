---
schema_version: "2.0.0"
id: "tech:gatsby"
record_revision: 2
kind: "framework"
name: "Gatsby"
aliases: ["GatsbyJS"]
summary: "React static-site and SSG framework generating optimized sites from GraphQL-sourced content with a plugin ecosystem and image/performance tooling."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "javascript", "typescript", "react", "static-site", "frontend", "performance", "graphql"]
maintainer: {name: "Gatsby", type: "company", url: "https://www.gatsbyjs.com"}
external_ids: {context7_id: "/gatsbyjs/gatsby", npm_package: "gatsby", purl: "pkg:npm/gatsby", github_repo: "gatsbyjs/gatsby"}
links: {official_site: "https://www.gatsbyjs.com", documentation: "https://www.gatsbyjs.com/docs", repository: "https://github.com/gatsbyjs/gatsby", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework; Gatsby Cloud services were separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Gatsby development is in maintenance; evaluate actively developed static frameworks for new sites."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.16.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-07-22'
    - major: '1'
      status: current
      released_at: '2017-07-06'
fit:
  use_when:
    - {statement: "You maintain an existing Gatsby site built on its GraphQL data layer and plugin ecosystem.", evidence_ids: ["ev-002"]}
    - {statement: "You need build-time content sourcing from CMS, filesystem, and APIs into optimised static React pages.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new site and should evaluate actively developed generators such as Astro or Next.js.", evidence_ids: ["ev-002"]}
    - {statement: "Your application is highly dynamic and needs per-request server rendering rather than static generation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Gatsby's GraphQL layer and plugins are powerful for legacy sites, but maintenance status raises upgrade risk.", evidence_ids: ["ev-002"]}
    - {statement: "Build-time GraphQL sourcing is elegant for static content and awkward for realtime personalised apps.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:astro", relation: "alternative_to", status: "conditional", conditions: "Astro is an actively developed content-focused generator; Gatsby is a maintenance-mode React SSG with a GraphQL layer.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nextjs", relation: "alternative_to", status: "conditional", conditions: "Next.js supports static generation plus server rendering; Gatsby focuses on build-time static React sites.", evidence_ids: ["ev-002"]}
  - target_id: tech:babel
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:typescript-eslint-eslint-plugin
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:typescript-eslint-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:acorn-walk
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:autoprefixer
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:babel-loader
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:body-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:compression
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:cors
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:css-loader
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:date-fns
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:deepmerge
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:enhanced-resolve
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:eslint
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Gatsby sources content at build time from configured APIs; keep tokens out of client bundles and patch gatsby and plugins."
evidence:
  - {id: "ev-001", claim: "Gatsby is distributed under the MIT License in the gatsbyjs/gatsby repository on GitHub.", source_url: "https://github.com/gatsbyjs/gatsby/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Gatsby documentation describes static generation, the GraphQL data layer, plugins, and file-system routing.", source_url: "https://www.gatsbyjs.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official gatsbyjs/gatsby release gatsby@5.16.1 confirms version 5.16.1.", source_url: "https://github.com/gatsbyjs/gatsby/releases/tag/gatsby%405.16.1", source_tier: "tier1_official_primary", version_scope: "5.16.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official gatsby package manifest lists @babel/core ^7.20.12 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official gatsby package manifest lists @typescript-eslint/eslint-plugin ^5.60.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official gatsby package manifest lists @typescript-eslint/parser ^5.60.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official gatsby package manifest lists acorn-walk ^8.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official gatsby package manifest lists autoprefixer ^10.4.14 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official gatsby package manifest lists axios ^1.6.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official gatsby package manifest lists babel-loader ^8.3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official gatsby package manifest lists body-parser ^2.2.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official gatsby package manifest lists chalk ^4.1.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official gatsby package manifest lists chokidar ^3.6.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official gatsby package manifest lists compression ^1.7.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official gatsby package manifest lists cookie ^0.5.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official gatsby package manifest lists cors ^2.8.5 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official gatsby package manifest lists css-loader ^5.2.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official gatsby package manifest lists date-fns ^2.30.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official gatsby package manifest lists debug ^4.3.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official gatsby package manifest lists deepmerge ^4.3.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official gatsby package manifest lists dotenv ^8.6.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official gatsby package manifest lists enhanced-resolve ^5.15.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official gatsby package manifest lists eslint ^7.32.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/gatsbyjs/gatsby/gatsby@5.16.1/packages/gatsby/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.16.1"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official gatsbyjs/gatsby releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/gatsbyjs/gatsby/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official gatsbyjs/gatsby releases page lists Gatsby releases with their publication dates."
    source_url: "https://github.com/gatsbyjs/gatsby/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Gatsby releases."
  - "The maintenance support horizon for Gatsby 5 was not pinned in this revision."
spec:
  domain: "static_site_generation"
  primary_languages: ["JavaScript", "TypeScript"]
  rendering_or_execution_model: "React SSG with build-time GraphQL data layer"
  install_command: "npm install gatsby"
  routing_model: "file_system_routing"
  deployment_targets: ["static_hosting", "netlify", "vercel"]
  built_in_capabilities: ["graphql_data_layer", "plugins", "image_optimization", "incremental_builds"]
  starter_cli: "npx create-gatsby"
---

# Gatsby

## Overview
Gatsby is a React framework for static site generation. At build time it sources content from filesystems, CMSs, and APIs into a GraphQL data layer, then generates optimised static pages with file-system routing and a large plugin ecosystem.

## When to use
- Maintaining existing Gatsby sites that depend on its GraphQL layer and plugins.
- Content-heavy static React sites whose data can be fully sourced at build time.

## When to avoid
- New sites, where maintenance-mode status favours Astro, Next.js, or other active generators.
- Highly dynamic applications needing per-request rendering, per-user personalisation, or server actions.

## Installation and setup
```bash
npx create-gatsby
npm install gatsby
```

## Configuration and usage
Query build-time data in a page component:

```tsx
export default function IndexPage({ data }) {
  return <main>{data.site.siteMetadata.title}</main>;
}
export const pageQuery = /* GraphQL */ `
  query {
    site { siteMetadata { title } }
  }
`;
```

Pages under `src/pages` become routes automatically.

## Limitations and trade-offs
- Maintenance-mode development makes long-term upgrades and plugin compatibility riskier.
- GraphQL data sourcing adds indirection for teams used to direct data fetching.
- Realtime or per-user personalised content fights the static generation model.

## Security and trust
- Keep sourcing API tokens server-side at build time; never embed secrets in client bundles.
- Audit plugins, which run build-time code with access to your environment.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Gatsby 5 is the long-lived major line; plugin compatibility is tied to its Node and React ranges.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Gatsby is distributed under the MIT License in the gatsbyjs/gatsby repository on GitHub. | https://github.com/gatsbyjs/gatsby/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Gatsby documentation describes static generation, the GraphQL data layer, plugins, and file-system routing. | https://www.gatsbyjs.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Gatsby releases. The maintenance support horizon for Gatsby 5 was not pinned in this revision.
