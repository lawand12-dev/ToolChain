---
schema_version: "2.0.0"
id: "resource:create-expo-app"
record_revision: 1
kind: "engineering_resource"
name: "create-expo-app template"
aliases: ["create-expo-app", "create expo"]
summary: "Official Expo CLI command that scaffolds new Expo React Native applications from maintained templates for iOS, Android, and web."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "mobile", "react", "typescript", "javascript", "cli-first"]
maintainer:
  name: "Expo team"
  type: "company"
  url: "https://expo.dev"
external_ids:
  github_repo: "expo/expo"
links:
  official_site: "https://expo.dev/"
  documentation: "https://docs.expo.dev/more/create-expo/"
  repository: https://github.com/expo/expo
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Expo tooling; the create-expo command ships in the expo/expo repository."
  status: "verified"
platforms: ["cross-platform", "ios", "android"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Official Expo project generator supporting Expo-provided and third-party GitHub templates via --template."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 4.0.0
  tracked_majors: []
fit:
  use_when:
    - {statement: "You start an Expo React Native app for iOS/Android/web and want the official template scaffolded in one command.", evidence_ids: ["ev-002"]}
    - {statement: "You want a third-party or organisation template via the --template flag pointing at a GitHub repository.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a bare React Native CLI project without Expo modules; create-expo-app assumes the Expo SDK.", evidence_ids: ["ev-002"]}
    - {statement: "Your platform is desktop-only; Expo targets mobile and web from one codebase.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Instant Expo SDK project with managed templates, traded against Expo SDK version coupling and template drift.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:expo", relation: "requires", conditions: "create-expo-app scaffolds projects for the Expo SDK and its tooling.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react-native", relation: "works_with", conditions: "Generated projects are React Native applications runnable on iOS, Android, and web targets.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", conditions: "Expo templates build on React and React Native components written in TypeScript or JavaScript.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "network_access"]
  trust_notes: "Scaffolding downloads templates and dependencies locally; review third-party --template repositories before executing their setup code."
evidence:
  - {id: "ev-001", claim: "The official expo/expo repository contains the create-expo package, including support for Expo and third-party GitHub templates via --template.", source_url: "https://github.com/expo/expo/tree/main/packages/create-expo", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Expo documentation pages for create-expo-app describe scaffolding a new Expo application.", source_url: "https://docs.expo.dev/more/create-expo/", source_tier: "tier1_official_primary", version_scope: "current docs", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to resource:create-expo-app: links.repository (source: https://github.com/expo/expo).'
    source_url: https://github.com/expo/expo
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:create-expo-app: versions.latest_stable (source: https://www.npmjs.com/package/create-expo-app).'
    source_url: https://www.npmjs.com/package/create-expo-app
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Latest stable release number and default template set were not pinned for this record on 2026-12-11; confirm the Expo SDK version your scaffold targets."
spec:
  resource_subtype: "starter_template"
  format: "CLI scaffolding generator (npx create-expo-app) producing Expo SDK project templates"
  intended_audience: "Mobile app developers, React Native and Expo engineers"
  standard_body: "Expo team"
---

# create-expo-app template
## Overview
create-expo-app is the official Expo command for starting a new Expo application. It scaffolds a React Native project from Expo-maintained templates targeting iOS, Android, and web, and the `--template` flag can point at a GitHub URL for organisational or third-party templates. The generator lives in the expo/expo monorepo as the `create-expo` package.

## When to use
- You start an Expo React Native app for iOS/Android/web and want the official template scaffolded in one command.
- You want a third-party or organisation template via the --template flag pointing at a GitHub repository.

## When to avoid
- You need a bare React Native CLI project without Expo modules; create-expo-app assumes the Expo SDK.
- Your platform is desktop-only; Expo targets mobile and web from one codebase.

## Installation and setup
No global install is required; run the generator with npx (or yarn/pnpm equivalents per Expo docs):

```bash
npx create-expo-app@latest my-app
cd my-app
```

## Configuration and usage
Start the generated app with Expo's dev server and open it in Expo Go or a simulator/emulator:

```bash
npx expo start
# press a for Android emulator, i for iOS simulator, or scan the QR code with Expo Go
```

Pin the Expo SDK version the scaffold targeted; upgrading SDK majors later involves the documented upgrade path, not a fresh scaffold.

## Limitations and trade-offs
- The generated project is coupled to its Expo SDK major; SDK upgrades are deliberate migrations.
- Third-party templates vary in maintenance quality; audit template code before adopting it.
- Generated code is yours immediately; upstream template fixes do not flow in automatically.

## Security and trust
- Treat `--template` GitHub URLs as code execution: only use templates you have reviewed.
- Review generated dependencies and lockfiles before connecting real credentials or app-store accounts.

## Version notes
- No numbered latest_stable release is recorded; record the Expo SDK version of your scaffolded project.
- Expo tooling in the official repository is MIT-licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official create-expo package in expo/expo | github.com | 2026-12-11 |
| `ev-002` | Official Expo create-expo-app documentation | docs.expo.dev | 2026-12-11 |

**Unknowns:** Latest stable release number and default template set were not pinned for this record on 2026-12-11; confirm the Expo SDK version your scaffold targets.
