---
schema_version: "2.0.0"
id: "tech:tamagui"
record_revision: 1
kind: "library"
name: "Tamagui"
aliases: ["Tamagui UI"]
summary: "Universal React UI library and compiler that lets one styled component codebase render optimized native-quality UI on web and mobile."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "react", "mobile", "cross-platform", "components", "performance"]
maintainer: {name: "Tamagui", type: "community", url: "https://tamagui.dev"}
external_ids: {npm_package: "tamagui", purl: "pkg:npm/tamagui", github_repo: "tamagui/tamagui"}
links: {official_site: "https://tamagui.dev", documentation: "https://tamagui.dev/docs/intro/installation", repository: "https://github.com/tamagui/tamagui", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source core; some premium kits are commercial."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["ios", "android", "browser", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.3.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-10-27'
    - major: '1'
      status: unknown
      released_at: '2022-12-29'
    - major: '2'
      status: unknown
      released_at: '2026-05-23'
    - major: '3'
      status: current
      released_at: '2026-10-10'
fit:
  use_when:
    - {statement: "You build one React/TypeScript UI that must run on both web and React Native targets.", evidence_ids: ["ev-002"]}
    - {statement: "You want compile-time style optimization and themed primitives across platforms.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You ship web-only React and a DOM component library such as MUI fits your team better.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot adopt Tamagui compiler/babel setup and design-token workflow.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Tamagui unifies web and native styling, but the compiler and token system are a substantial paradigm to adopt.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react-native", relation: "works_with", status: "verified", conditions: "Tamagui components render to React Native primitives on mobile and DOM elements on web.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "Tamagui is cross-platform web/native; MUI Material UI targets web React only.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Treat user-controlled style props as input: validate values passed into runtime style APIs on native targets."
evidence:
  - {id: "ev-001", claim: "Tamagui core is distributed under the MIT License in the tamagui/tamagui repository on GitHub.", source_url: "https://github.com/tamagui/tamagui/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Tamagui documentation covers installation, the compiler, theming tokens, and web/native usage.", source_url: "https://tamagui.dev/docs/intro/installation", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms tamagui latest stable version 3.3.3 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/tamagui","source_tier":"tier2_registry_advisory","version_scope":"3.3.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tamagui: versions.tracked_majors (source: https://registry.npmjs.org/tamagui).'
    source_url: https://registry.npmjs.org/tamagui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/tamagui). npm time: major 0 last published 2021-10-27; major 2 first published 2026-01-05; zero publishes since'
    source_url: https://registry.npmjs.org/tamagui
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Tamagui releases."
  - "Which kits/features are premium versus MIT-core was not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "tamagui"
  install_command: "npm install tamagui"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Tamagui

## Overview
Tamagui is a React UI library that compiles styles at build time and renders the same components to the web DOM and to React Native targets. It combines design tokens, themes, and a styled-component API with a compiler that extracts static styles.

## When to use
- One React codebase targeting web plus iOS/Android via React Native.
- Design-token systems shared across web and mobile.

## When to avoid
- Web-only apps that do not need native rendering.
- Teams unwilling to adopt its compiler and theming conventions.

## Installation and setup
```bash
npm install tamagui
```

## Configuration and usage
Universal styled primitives:

```tsx
import { YStack, Text } from "tamagui";

export function Hello() {
  return (
    <YStack padding="$4" backgroundColor="$background">
      <Text>Hello from Tamagui</Text>
    </YStack>
  );
}
```

## Limitations and trade-offs
- Tamagui unifies web and native styling, but the compiler and token system are a substantial paradigm to adopt.
- Compiler setup and token theming add build complexity.
- Premium kits beyond the MIT core are commercial.

## Security and trust
- Treat user-controlled style props as input: validate values passed into runtime style APIs on native targets.
- Keep tamagui and React Native dependencies patched via npm audit.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Tamagui versions semantically and moves quickly; pin exact versions in lockfiles.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Tamagui core is distributed under the MIT License in the tamagui/tamagui repository on GitHub. | https://github.com/tamagui/tamagui/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Tamagui documentation covers installation, the compiler, theming tokens, and web/native usage. | https://tamagui.dev/docs/intro/installation | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Tamagui releases. Which kits/features are premium versus MIT-core was not pinned in this revision.
