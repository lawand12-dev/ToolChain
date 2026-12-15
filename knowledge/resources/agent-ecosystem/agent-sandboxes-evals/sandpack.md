---
schema_version: "2.0.0"
id: tech:sandpack
record_revision: 2
kind: library
name: Sandpack
aliases:
- "@codesandbox/sandpack-react"
summary: CodeSandbox library that runs editable code examples in the browser with live bundling and previews for docs, playgrounds, and tutorials.
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags:
- open-source
- typescript
- javascript
- editor
- sandbox
- frontend
maintainer:
  name: CodeSandbox
  type: company
  url: https://codesandbox.io
external_ids:
  github_repo: codesandbox/sandpack
  npm_package: '@codesandbox/sandpack-react'
links:
  official_site: https://sandpack.codesandbox.io
  documentation: https://sandpack.codesandbox.io/docs
  repository: https://github.com/codesandbox/sandpack
  changelog: https://github.com/codesandbox/sandpack/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source library is free to embed, subject to any bundlers or services you combine it with.
  status: verified
platforms:
- browser
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: Browser code-example library from CodeSandbox; exact latest version was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.20.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-03-12"
    - major: '1'
      status: unknown
      released_at: "2022-05-25"
    - major: '2'
      status: current
      released_at: "2023-02-16"
fit:
  use_when:
  - statement: You want editable, runnable code examples embedded in documentation, tutorials, or a playground.
    evidence_ids:
    - ev-002
  - statement: You need live in-browser bundling and preview without provisioning a server sandbox per visitor.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: User code must execute on a server you isolate and audit; Sandpack runs examples in the visitor's browser.
    evidence_ids:
    - ev-002
  - statement: You need a full cloud IDE or persistent agent sandbox rather than an embeddable example runner.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: In-browser execution removes server cost and latency, at the cost of browser runtime limits and no server-side isolation guarantees.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:codesandbox-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both come from CodeSandbox code-running technology; Sandpack is an embeddable browser library, the SDK is a programmatic sandbox client.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:react"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "The @codesandbox/sandpack-react package is Sandpack's React entry point and needs React in the host application."
  status: "conditional"
  evidence_ids: ["ev-004"]
- target_id: "tech:stackblitz"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both run code in the browser for examples and demos; Sandpack embeds runnable snippets in pages while StackBlitz is a full browser-based IDE environment."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - browser_runtime
  trust_notes: Sandpack executes example code in the browser sandbox; never embed secrets in examples and treat user-supplied code as untrusted.
evidence:
- id: ev-001
  claim: codesandbox/sandpack is licensed under MIT and provides the Sandpack browser code-example library.
  source_url: https://github.com/codesandbox/sandpack/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Sandpack documentation describes embedding live, editable code examples that run in the browser.
  source_url: https://sandpack.codesandbox.io/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official codesandbox/sandpack releases page publishes Sandpack package releases."
  source_url: "https://github.com/codesandbox/sandpack/releases"
  source_tier: "tier1_official_primary"
  version_scope: "2.x"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Sandpack getting-started documentation describes installing @codesandbox/sandpack-react with npm, with React quickstart material in the docs."
  source_url: "https://sandpack.codesandbox.io/docs/getting-started"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official StackBlitz site describes StackBlitz as a collaborative browser-based IDE for web developers."
  source_url: "https://stackblitz.com/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Which templates and bundler behaviours each package version supports was not pinned here.
spec:
  package_ecosystem: npm
  package_name: "@codesandbox/sandpack-react"
  install_command: npm install @codesandbox/sandpack-react
  module_formats:
  - esm
  runtime_requirements: Browser environment; React package requires React
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: null
---

# Sandpack

## Overview
Sandpack is CodeSandbox's library for live code examples in the browser. A site embeds a Sandpack component with editable files, and bundling and preview run client-side, so visitors can read, edit, and run examples without a backend playground.

The React package is the commonly documented entry point; Sandpack is a library for embedders, not a hosted IDE.

## When to use
- You want editable, runnable code examples embedded in documentation, tutorials, or a playground.
- You need live in-browser bundling and preview without provisioning a server sandbox per visitor.

## When to avoid
- User code must execute on a server you isolate and audit; Sandpack runs examples in the visitor's browser.
- You need a full cloud IDE or persistent agent sandbox rather than an embeddable example runner.

## Installation and setup
Install the Sandpack React package from npm:

```bash
npm install @codesandbox/sandpack-react
```

## Configuration and usage
Render a Sandpack component with your template and files, keeping secrets out of the embedded example code:

```tsx
import { Sandpack } from "@codesandbox/sandpack-react";
// <Sandpack template="react" files={{ "App.js": { code: appCode } }} />
```

## Limitations and trade-offs
- Browser-only execution limits heavy workloads and server-side dependencies that a hosted sandbox could provide.
- Bundler and template behaviour follows the pinned package version, so upgrades need visual regression checks.

## Security and trust
- Sandpack executes example code in the browser sandbox; never embed secrets in examples and treat user-supplied code as untrusted.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | codesandbox/sandpack is licensed under MIT and provides the Sandpack bro | Official primary source | 2026-12-11 |
| `ev-002` | Official Sandpack documentation describes embedding live, editable code  | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check npm or repository releases.
