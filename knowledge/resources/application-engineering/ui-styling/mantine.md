---
schema_version: 2.0.0
id: tech:mantine
record_revision: 1
kind: library
name: Mantine
aliases:
- '@mantine/core'
summary: Comprehensive React component library with styled components, hooks, forms, dates, charts, and CSS-modules-based theming for product UIs.
primary_category: application-engineering
subcategory: ui-styling
tags:
- open-source
- react
- typescript
- components
- accessibility
maintainer:
  name: Mantine Contributors
  type: community
  url: https://mantine.dev
external_ids:
  npm_package: '@mantine/core'
  purl: pkg:npm/%40mantine/core
  github_repo: mantinedev/mantine
  context7_id: /mantinedev/mantine
links:
  official_site: https://mantine.dev
  documentation: https://mantine.dev/getting-started
  repository: https://github.com/mantinedev/mantine
  changelog: https://github.com/mantinedev/mantine/releases
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source component library; no paid edition required.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- browser
languages:
- TypeScript
- JavaScript
- React
- CSS
software_status:
  state: active
  replaced_by: null
  note: Actively maintained; v9.9.1 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 9.9.1
  lts: null
  tracked_majors:
  - major: '9'
    status: current
    released_at: '2026-12-10'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build a React product UI and want a broad component set (inputs, tables, dates, charts) with one theming system.
    evidence_ids:
    - ev-002
  - statement: You need battle-tested hooks and form components alongside the visual components.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want unstyled headless primitives and full class-level control; use Radix with Tailwind instead.
    evidence_ids:
    - ev-002
  - statement: Your frontend is not React; Mantine components require React.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Breadth and speed of delivery in exchange for adopting Mantine's CSS-variable theming and component conventions app-wide.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:react
  relation: requires
  source_version_range: '>=9.9'
  target_version_range: null
  conditions: Mantine components are React components and require React in the consuming app.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:radix-ui
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Radix UI is the headless alternative when unstyled primitives under your own CSS are preferred.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:shadcn-ui
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: shadcn/ui is the copy-in alternative when applications should own component source code.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - browser_process
  - workspace_read_write
  trust_notes: Mantine ships CSS and JS to the browser; pin @mantine/core and companions together and review third-party npm dependencies in the lockfile.
evidence:
- id: ev-001
  claim: Mantine v9.9.1 is published on GitHub by mantinedev under the MIT License.
  source_url: https://github.com/mantinedev/mantine/releases/tag/9.9.1
  source_tier: tier1_official_primary
  version_scope: 9.9.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: Mantine documentation describes a comprehensive React components library with hooks, forms, dates, charts, and theming.
  source_url: https://mantine.dev/getting-started
  source_tier: tier1_official_primary
  version_scope: 9.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the mantinedev/mantine repository is the MIT License text.
  source_url: https://github.com/mantinedev/mantine/blob/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: 9.9.1
  observed_at: '2026-12-11'
unknowns:
- Which @mantine/* companion packages (dates, charts, hooks) publish identical 9.9.1 versions should be confirmed on npm for the set you install.
spec:
  package_ecosystem: npm
  package_name: '@mantine/core'
  install_command: npm install @mantine/core@9.9.1
  module_formats:
  - esm
  - cjs
  runtime_requirements: React >=18 in the consuming application; import @mantine/core/styles.css once
  tree_shakeable: true
  typescript_types: bundled
  zero_dependencies: false
---


# Mantine

## Overview
Mantine is an MIT-licensed React component library covering far more than primitives: styled components, form inputs with validation helpers, date pickers, charts, notifications, and a hooks collection, all themed through CSS variables and a `MantineProvider`. Importing its stylesheet once enables the full component set.

## When to use
- Product UIs (dashboards, admin tools, SaaS apps) needing many capable components in one design system.
- Forms-heavy interfaces that benefit from Mantine's input and validation components.
- Teams wanting hooks (media queries, clipboard, hotkeys) from the same library as the components.

## When to avoid
- Design systems where every visual detail must be owned in Tailwind classes over headless primitives.
- Non-React applications or micro-frontends that cannot take a React component dependency.

## Installation and setup
Install the pinned core package and import its stylesheet once in your app entry:

```bash
npm install @mantine/core@9.9.1
```

## Configuration and usage
Wrap the app in `MantineProvider` and import the global styles in the entry file:

```tsx
// main.tsx
import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return <MantineProvider defaultColorScheme="auto">{children}</MantineProvider>;
}
```
Compose components and hooks from the same package:
```tsx
import { Button, Group, TextInput } from '@mantine/core';

export function SearchRow() {
  return (
    <Group>
      <TextInput placeholder="Search resources" aria-label="Search resources" />
      <Button>Search</Button>
    </Group>
  );
}
```

## Limitations and trade-offs
- Companion packages (@mantine/dates, @mantine/charts, @mantine/hooks) version with core; keep the set aligned.
- The comprehensive default styling is a feature until yours diverges; theming discipline matters at scale.
- Large component surface increases bundle pressure; import narrowly and tree-shake.

## Security and trust
- Client-bundle library: pin versions and audit transitive npm dependencies.
- Color-scheme and theme values come from your own config; do not interpolate untrusted strings into style props.

## Version notes
- `v9.9.1` is the latest verified stable release as of 2026-12-11 (published 2026-12-10).
- Install additional `@mantine/*` packages at the same 9.9.1 line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Mantine v9.9.1 is published on GitHub by mantinedev under the MIT License. | https://github.com/mantinedev/mantine/releases/tag/9.9.1 | 2026-12-11 |
| `ev-002` | Mantine documentation describes a comprehensive React components library with hooks, forms, dates, charts, and theming. | https://mantine.dev/getting-started | 2026-12-11 |
| `ev-003` | The LICENSE file in the mantinedev/mantine repository is the MIT License text. | https://github.com/mantinedev/mantine/blob/master/LICENSE | 2026-12-11 |

**Unknowns:** Which @mantine/* companion packages (dates, charts, hooks) publish identical 9.9.1 versions should be confirmed on npm for the set you install.
