---
schema_version: "2.0.0"
id: "tech:storybook"
record_revision: 2
kind: "developer_tool"
name: "Storybook"
aliases: ["storybookjs"]
summary: "Storybook is an open-source component workshop for building, reviewing, documenting, and visually testing UI components in isolation across frameworks."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "frontend", "components", "typescript", "javascript", "testing", "accessibility"]
maintainer:
  name: "Storybook Team"
  type: "community"
  url: "https://storybook.js.org"
external_ids:
  github_repo: "storybookjs/storybook"
links:
  official_site: "https://storybook.js.org"
  documentation: "https://storybook.js.org/docs"
  repository: "https://github.com/storybookjs/storybook"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/storybookjs/storybook/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Renderer-specific packages (React, Vue, Angular, web-components) plug into the Storybook core."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.0.5"
  lts: null
  tracked_majors:
    - major: '7'
      status: unknown
      released_at: "2025-12-17"
    - major: '8'
      status: unknown
      released_at: "2025-12-17"
    - major: '9'
      status: unknown
      released_at: "2025-06-10"
    - major: '10'
      status: unknown
      released_at: "2025-10-28"
    - major: '11'
      status: current
      released_at: "2026-12-01"
fit:
  use_when:
    - statement: "A UI team wants isolated component development, visual review, documentation, and addon-based a11y/interaction testing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need end-to-end page tests (use Playwright) or backend-only tests with no UI components."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Isolated component cycles and reviewable catalogues, at the cost of maintaining stories and renderer/version alignment per framework."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Stories and config can be written in TypeScript with typed Meta/StoryObj helpers."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Install Storybook with the React framework/renderer option in a React project."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Node.js 22.12+ must be installed per the Storybook install documentation version list."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["local_dev_server", "workspace_read_write"]
  trust_notes: "Runs a local dev server that compiles component code; do not expose it publicly with production credentials loaded."
evidence:
  - id: "ev-001"
    claim: "Storybook is released on GitHub under the MIT license."
    source_url: "https://github.com/storybookjs/storybook/blob/next/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation explains setting up Storybook, writing stories, and using addons for testing and documentation."
    source_url: "https://storybook.js.org/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official storybookjs/storybook release v11.0.5 corresponds to recorded latest stable version 11.0.5."
    source_url: "https://github.com/storybookjs/storybook/releases/tag/v11.0.5"
    source_tier: "tier1_official_primary"
    version_scope: "11.0.5"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official storybookjs/storybook releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/storybookjs/storybook/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Storybook install documentation lists Frameworks including React, Vue, Angular, and Web Components for installing Storybook in a project."
    source_url: "https://storybook.js.org/docs/get-started/install"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Storybook install documentation states to ensure the following versions are installed including Node.js 22.12+."
    source_url: "https://storybook.js.org/docs/get-started/install"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Storybook version was not pinned in this entry; check the current major and renderer compatibility matrix."
  - "Package layout changed across Storybook majors (for example addon package names); verify per-major migration notes."
spec:
  interface: "browser"
  install_methods: ["npx storybook init", "npm"]
  primary_workflows: ["component_development", "visual_testing", "documentation", "interaction_testing"]
  config_files: [".storybook/main.ts", ".storybook/preview.ts"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Storybook

## Overview
Storybook is a development environment for UI components that renders them in isolation, driven by small `stories` files. Addons add documentation pages, accessibility checks, interaction tests, and visual testing integrations around frameworks such as React, Vue, Angular, and web components.

## When to use
- Component libraries and design systems needing isolated development, reviewable states, and generated docs.
- Teams pairing stories with interaction tests and accessibility addon checks in CI.

## When to avoid
- Full-page end-to-end flows across routing/auth, which belong in Playwright or Cypress.
- Projects with no reusable components or where story maintenance would duplicate tests.

## Installation and setup
Initialise Storybook in an existing frontend project:

```bash
npx storybook@latest init
npm run storybook
```

## Configuration and usage
Write a typed story next to the component:

```javascript
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

export default { component: Button } satisfies Meta<typeof Button>;

export const Primary: StoryObj<typeof Button> = {
  args: { label: 'Save' },
};
```

```bash
npm run storybook   # opens the Storybook dev server
```

## Limitations and trade-offs
- Stories duplicate some setup (providers, themes, i18n) that real app roots provide automatically.
- Major upgrades can rename addon packages; pin Storybook and renderer versions together.

## Security and trust
- The Storybook dev server executes project code and may load env vars; keep it local or behind auth in shared environments.
- Review addon dependencies, which run in the dev/build pipeline.

## Version notes
- Versions are not pinned here; check the Storybook release notes and renderer compatibility for your framework.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Storybook is released on GitHub under the MIT license. | https://github.com/storybookjs/storybook/blob/next/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation explains setting up Storybook, writing stories, and using addons for testing and documentation. | https://storybook.js.org/docs | 2026-12-11 |

**Unknowns:** Exact latest stable Storybook version was not pinned in this entry; check the current major and renderer compatibility matrix. Package layout changed across Storybook majors (for example addon package names); verify per-major migration notes.
