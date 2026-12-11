---
schema_version: 2.0.0
id: tech:chakra-ui
record_revision: 1
kind: library
name: Chakra UI
aliases:
- '@chakra-ui/react'
summary: Accessible React component library with composition-based APIs, design-token theming, and dark-mode support for building product UIs.
primary_category: application-engineering
subcategory: ui-styling
tags:
- open-source
- react
- typescript
- components
- accessibility
maintainer:
  name: Chakra UI Contributors
  type: community
  url: https://chakra-ui.com
external_ids:
  npm_package: '@chakra-ui/react'
  purl: pkg:npm/%40chakra-ui/react
  github_repo: chakra-ui/chakra-ui
  context7_id: /chakra-ui/chakra-ui
links:
  official_site: https://chakra-ui.com
  documentation: https://chakra-ui.com/docs/get-started/installation
  repository: https://github.com/chakra-ui/chakra-ui
  changelog: https://github.com/chakra-ui/chakra-ui/releases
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
software_status:
  state: active
  replaced_by: null
  note: Actively maintained; @chakra-ui/react 3.38.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.38.0
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build a React product UI and want accessible, themeable components with a consistent design-token system.
    evidence_ids:
    - ev-002
  - statement: You need dark mode, responsive props, and composition patterns without hand-rolling each primitive.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You prefer unstyled headless primitives (Radix) plus your own Tailwind classes for full visual control.
    evidence_ids:
    - ev-002
  - statement: Your app is not React-based; Chakra components require React.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Fast, cohesive product UIs in exchange for adopting Chakra's theming and composition idioms across the app.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:react
  relation: requires
  source_version_range: '>=3.38'
  target_version_range: null
  conditions: Chakra UI components are React components and require React in the consuming app.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:radix-ui
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Radix UI is the headless alternative when you want unstyled primitives under your own styling.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:shadcn-ui
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: shadcn/ui is the copy-in source-component alternative when owning component code matters more.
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
  trust_notes: Chakra runs in the browser bundle; pin @chakra-ui/react (3.x has a different API than 2.x) and audit icon/animation dependencies it pulls into client code.
evidence:
- id: ev-001
  claim: Chakra UI @chakra-ui/react 3.38.0 is released from the chakra-ui/chakra-ui monorepo under the MIT License.
  source_url: https://github.com/chakra-ui/chakra-ui/releases/tag/@chakra-ui/react@3.38.0
  source_tier: tier1_official_primary
  version_scope: 3.38.0
  observed_at: '2026-12-11'
- id: ev-002
  claim: Chakra UI documentation describes an accessible React component system built on composition and design tokens, themed via createSystem/defaultSystem.
  source_url: https://chakra-ui.com/docs/get-started/installation
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the chakra-ui/chakra-ui repository is the MIT License text.
  source_url: https://github.com/chakra-ui/chakra-ui/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 3.38.0
  observed_at: '2026-12-11'
unknowns:
- The exact release date of the @chakra-ui/react 3.38.0 tag within the monorepo release train should be confirmed in the release page before citing it as a dated milestone.
spec:
  package_ecosystem: npm
  package_name: '@chakra-ui/react'
  install_command: npm install @chakra-ui/react@3.38.0
  module_formats:
  - esm
  - cjs
  runtime_requirements: React >=18 in the consuming application
  tree_shakeable: true
  typescript_types: bundled
  zero_dependencies: false
---


# Chakra UI

## Overview
Chakra UI is an MIT-licensed React component library focused on accessibility, composition, and design tokens. The 3.x line defines themes with `createSystem` (or the built-in `defaultSystem`) and provides styled components from buttons and inputs to dialogs and tables, with responsive and color-mode styling built into props.

## When to use
- React SaaS/product interfaces needing a coherent, accessible component system quickly.
- Design systems expressed as tokens and recipes rather than ad-hoc class strings.
- Applications needing dark mode and responsive styling props across many components.

## When to avoid
- Teams that want complete visual ownership via headless primitives plus Tailwind (Radix/shadcn/ui pattern).
- Non-React frontends or server-only rendering stacks with no React runtime.

## Installation and setup
Install the pinned v3 package (note: v3 APIs differ from v2; do not mix majors):

```bash
npm install @chakra-ui/react@3.38.0
```

## Configuration and usage
Provide the system once at the app root with `ChakraProvider`:

```tsx
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return <ChakraProvider value={defaultSystem}>{children}</ChakraProvider>;
}
```
Use components with style props and responsive values:
```tsx
import { Button, Stack } from '@chakra-ui/react';

export function Toolbar() {
  return (
    <Stack direction={{ base: 'column', sm: 'row' }} gap="3">
      <Button colorPalette="teal">New item</Button>
      <Button variant="outline">Export</Button>
    </Stack>
  );
}
```

## Limitations and trade-offs
- v3 is a different API than v2 (system/provider and token model changed); budget migration time if upgrading an existing app.
- Style-prop-heavy JSX can reduce readability in large codebases without team conventions.
- Bundle size grows unless you import components narrowly and tree-shake.

## Security and trust
- Client-bundle library: pin versions in the lockfile and review transitive dependencies like any npm package.
- Theming code is trusted local code; never evaluate style strings from untrusted input.

## Version notes
- `@chakra-ui/react@3.38.0` is the latest verified React package release in the chakra-ui/chakra-ui monorepo train as of 2026-12-11.
- Keep `@chakra-ui/react` and any `@chakra-ui/*` companions on the same 3.x line.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Chakra UI @chakra-ui/react 3.38.0 is released from the chakra-ui/chakra-ui monorepo under the MIT License. | https://github.com/chakra-ui/chakra-ui/releases/tag/@chakra-ui/react@3.38.0 | 2026-12-11 |
| `ev-002` | Chakra UI documentation describes an accessible React component system built on composition and design tokens, themed via createSystem/defaultSystem. | https://chakra-ui.com/docs/get-started/installation | 2026-12-11 |
| `ev-003` | The LICENSE file in the chakra-ui/chakra-ui repository is the MIT License text. | https://github.com/chakra-ui/chakra-ui/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** The exact release date of the @chakra-ui/react 3.38.0 tag within the monorepo release train should be confirmed in the release page before citing it as a dated milestone.
