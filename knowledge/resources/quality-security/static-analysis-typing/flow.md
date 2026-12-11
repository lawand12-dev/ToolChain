---
schema_version: "2.0.0"
id: "tech:flow"
record_revision: 1
kind: "developer_tool"
name: "Flow"
aliases: ["Flow type checker", "flow-bin"]
summary: "MIT-licensed static type checker by Meta that adds a typed dialect to JavaScript: flow annotations, inference, library definitions, and incremental checking via the flow server."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "typed", "javascript", "linting", "cli-first"]
maintainer:
  name: "Meta"
  type: "company"
  url: "https://flow.org"
external_ids:
  github_repo: "facebook/flow"
  npm_package: "flow-bin"
  purl: "pkg:npm/flow-bin"
  context7_id: "/facebook/flow"
links:
  official_site: "https://flow.org"
  documentation: "https://flow.org/en/docs/"
  repository: "https://github.com/facebook/flow"
  changelog: "https://github.com/facebook/flow/releases"
  security_advisories: "https://github.com/facebook/flow/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source checker; free for personal and commercial use."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "OCaml"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Meta with frequent releases; v0.346.0 verified on 2026-12-11 via GitHub releases and npm flow-bin."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.346.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "A large JavaScript codebase (especially React Native/Hermes-adjacent) wants static typing with inference and incremental server checks."
      evidence_ids: ["ev-002"]
    - statement: "Libraries are consumed through @flow/lib definitions and you need exhaustive match checking and narrowing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are TypeScript-native; Flow's syntax integration and ecosystem diverge from tsc, so standardize on one checker per codebase."
      evidence_ids: ["ev-002"]
    - statement: "You need type-aware lint rules over TS APIs; that is typescript-eslint's territory."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Deep JS-native inference and Meta-scale incremental performance, traded against a smaller ecosystem than TypeScript."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:typescript"
    relation: "alternative_to"
    source_version_range: ">=0.346"
    target_version_range: ">=5.0"
    conditions: "Both statically type JavaScript/TypeScript codebases; TypeScript is the broader ecosystem standard, Flow targets JS-first codebases with inference at Meta scale."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:babel"
    relation: "works_with"
    source_version_range: ">=0.346"
    target_version_range: null
    conditions: "Babel strips Flow annotations (preset/flow and syntax plugins) so typed sources compile to plain JavaScript."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:prettier"
    relation: "works_with"
    source_version_range: ">=0.346"
    target_version_range: null
    conditions: "Prettier parses Flow syntax in .js files while Flow checks types; formatting and checking stay separate concerns."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=0.346"
    target_version_range: null
    conditions: "Flow's React component syntax and libdefs type JSX props and refs across Meta's React codebase."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "outbound_network"]
  trust_notes: "flow-bin ships a platform binary via npm; pin flow-bin to the checker version in the lockfile, type-check in CI with the same binary, and review .flowconfig ignores so suppression stays narrow."
evidence:
  - id: "ev-001"
    claim: "Flow v0.346.0 is published on GitHub by Meta under the MIT license (npm flow-bin 0.346.0 matches)."
    source_url: "https://github.com/facebook/flow/releases/tag/v0.346.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.346.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation covers the language guide (types, narrowing, generics, enums, exhaustive match), linting, tooling, and .flowconfig reference."
    source_url: "https://flow.org/en/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "0.346.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Getting-started documentation explains installing Flow (flow-bin), adding .flowconfig, and running the checker with editor/Babel/Prettier integration."
    source_url: "https://flow.org/en/docs/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: "0.346.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Flow homepage presents Flow as a typed dialect of JavaScript and a static type checker for improving developer productivity and code quality."
    source_url: "https://flow.org/"
    source_tier: "tier1_official_primary"
    version_scope: "0.346.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact feature parity (match expressions, component syntax) between the pinned flow-bin 0.346.0 binary and Hermes/React Native parser versions should be verified per release notes at upgrade time."
spec:
  interface: "cli"
  install_methods: ["npm", "homebrew", "binary_release"]
  primary_workflows: ["static_type_checking", "incremental_server_checks", "editor_diagnostics", "library_definition_checking"]
  config_files: [".flowconfig", "flow-typed/ declarations"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Flow

## Overview
Flow is Meta's MIT-licensed static type checker that turns JavaScript into a typed dialect: you opt files in with a `// @flow` header, annotate as much or as little as you want, and Flow infers the rest. A long-running `flow` server provides incremental checks and editor diagnostics, library definitions (`libdef`s) type untyped dependencies, and the type system covers generics, enums, narrowing, and exhaustively checked `match` expressions. Babel or Hermes strip the annotations for runtime execution.

## When to use
- Large JavaScript/React Native codebases already standardized on Flow annotations and `.flowconfig`.
- Teams wanting inference-first typing without converting every file to TypeScript syntax.
- Exhaustiveness checking for state machines and discriminated unions via `match`.

## When to avoid
- New TypeScript-native projects: the ecosystems (libdefs vs DefinitelyTyped/@types, decorators, declaration emit) do not interoperate freely.
- Needing type-aware ESLint rules over the TS compiler; use typescript-eslint there.

## Installation and setup
Install the pinned checker binary via npm and add an empty config:

```bash
npm install -D flow-bin@0.346.0
touch .flowconfig
npx flow version   # flow-bin 0.346.0 binary matches the checker release
```

## Configuration and usage
Annotate a module and let the server check it incrementally:

```javascript
// @flow
function greet(name: string): string {
  return `Hello, ${name}`;
}

type Action = {type: 'add', text: string} | {type: 'remove', id: string};
function apply(action: Action): void {
  match (action) {
    {type: 'add', text} => console.log(text),
    {type: 'remove', id} => console.log(id),
  }
}
```

```bash
npx flow status    # full/incremental check via the flow server
npx flow check     # one-shot check (CI)
```

## Limitations and trade-offs
- Ecosystem gravity is smaller than TypeScript's: fewer libdefs for niche libraries, more hand-written `flow-typed` stubs.
- Mixing checked and unchecked files needs careful boundary annotations or errors flood in.
- Flow-first syntax (exact objects, component syntax) does not transfer to TS codebases.

## Security and trust
- Pin `flow-bin` in the lockfile; it downloads a native binary whose version must match your `.flowconfig` expectations.
- Keep `.flowconfig` ignore/suppression sections narrow — broad ignores silently disable checking for whole trees.

## Version notes
- `v0.346.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT; npm `flow-bin@0.346.0` matches).
- Flow versions are 0.x-semver; treat each minor bump as a potential type-system change and re-run full checks in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.346.0` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Language guide, tooling, reference | flow.org/en/docs | 2026-12-11 |
| `ev-003` | Installation and editor/Babel/Prettier integration | Flow getting started | 2026-12-11 |
| `ev-004` | Typed dialect of JavaScript positioning | flow.org | 2026-12-11 |

**Unknowns:** Feature parity between flow-bin 0.346.0 and Hermes/React Native parser versions should be verified per release notes at upgrade time.
