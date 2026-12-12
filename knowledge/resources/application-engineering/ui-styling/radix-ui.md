---
schema_version: "2.0.0"
id: "tech:radix-ui"
record_revision: 2
kind: "library"
name: "Radix UI"
aliases: ["radix-ui/primitives", "@radix-ui/react-*"]
summary: "Headless, accessible React primitive components (@radix-ui/react-*) providing behaviour and ARIA patterns without preset styling."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "react", "accessibility", "components", "typescript"]
maintainer:
  name: "Radix UI (WorkOS)"
  type: "company"
  url: "https://www.radix-ui.com"
external_ids:
  purl: "pkg:npm/%40radix-ui/react-dialog"
  github_repo: "radix-ui/primitives"
  npm_package: "@radix-ui/react-dialog"
  context7_id: "/radix-ui/primitives"
links:
  official_site: "https://www.radix-ui.com"
  documentation: "https://www.radix-ui.com/primitives/docs/overview/introduction"
  repository: "https://github.com/radix-ui/primitives"
  changelog: null
  security_advisories: "https://github.com/radix-ui/primitives/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source primitives published as individual @radix-ui/react-* npm packages."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["TypeScript", "React"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; packages are independently versioned on npm and the GitHub repo publishes no GitHub releases, so latest_stable is null and each package is pinned separately."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.3.4"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2022-07-20"}]
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2022-07-20"}]
fit:
  use_when:
    - statement: "You need accessible behaviour-complete primitives (dialogs, menus, selects, tooltips) and will supply your own styling."
      evidence_ids: ["ev-002"]
    - statement: "You are building a design system or a copy-in kit such as shadcn/ui on top of headless primitives."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want opinionated visual styling out of the box rather than unstyled primitives."
      evidence_ids: ["ev-002"]
    - statement: "You are not building in React (Radix primitives are React components)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Best-in-class ARIA/keyboard behaviour with zero visual opinion, traded against per-package version management and styling work."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:shadcn-ui"
    relation: "works_with"
    source_version_range: null
    target_version_range: ">=4.24"
    conditions: "shadcn/ui copies Radix-based component source styled with Tailwind into consuming apps."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: null
    target_version_range: ">=18"
    conditions: "Radix primitives are React components distributed as @radix-ui/react-* packages."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Radix unstyled primitives are commonly styled by applying Tailwind CSS utility classes to the rendered elements."
    status: "verified"
    evidence_ids: ["ev-003"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 4.6
  permissions_required: ["npm_install"]
  trust_notes: "Primitives run client-side with no network I/O; pin each @radix-ui/react-* package version and audit changelogs, since packages upgrade independently."
evidence:
  - id: "ev-001"
    claim: "radix-ui/primitives is MIT-licensed; the repo publishes no GitHub releases and packages version independently (e.g. @radix-ui/react-dialog latest is 1.3.4 on npm)."
    source_url: "https://github.com/radix-ui/primitives/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Radix documentation describes headless accessible primitives, composition patterns, and per-package installation."
    source_url: "https://www.radix-ui.com/primitives/docs/overview/introduction"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site for Radix UI describes the product, its features, and intended use."
    source_url: "https://www.radix-ui.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Radix UI contains source code, README, and project documentation."
    source_url: "https://github.com/radix-ui/primitives"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "npm registry confirms @radix-ui/react-dialog latest stable version 1.3.4 (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/@radix-ui%2freact-dialog
    source_tier: tier2_registry_advisory
    version_scope: "1.3.4"
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40radix-ui%2Freact-dialog
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/%40radix-ui%2Freact-dialog
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - "There is no single Radix release version; always record the exact @radix-ui/react-* package versions your lockfile resolved."
spec:
  package_ecosystem: "npm"
  package_name: "@radix-ui/react-dialog"
  install_command: "npm install @radix-ui/react-dialog@1.3.4"
  module_formats: ["esm", "cjs"]
  runtime_requirements: "React >=18 in the consuming application"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# Radix UI

## Overview
Radix UI Primitives are headless React components that implement the hard parts — focus trapping, ARIA attributes, keyboard interaction, portal rendering, and dismissal — with no visual styling attached. Each primitive ships as its own semver-versioned npm package (`@radix-ui/react-dialog`, `@radix-ui/react-select`, and so on) from the `radix-ui/primitives` monorepo, which publishes no GitHub releases.

## When to use
- Building custom-styled dialogs, menus, popovers, selects, tabs, or toasts with correct accessibility behaviour.
- Creating a design system foundation others style and theme.
- Powering a copy-in kit such as shadcn/ui.

## When to avoid
- Needing ready-made visuals: Radix is intentionally unstyled.
- Server-only or non-React codebases.

## Installation and setup

```bash
npm install @radix-ui/react-dialog@1.3.4
```

Install each primitive package you use at its own pinned version; there is no umbrella release number.

## Configuration and usage
Compose behaviour with data attributes for styling hooks:

```tsx
import * as Dialog from "@radix-ui/react-dialog";

export function ConfirmDialog({ onConfirm }: { onConfirm: () => void }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button>Delete</button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content">
          <Dialog.Title>Delete item?</Dialog.Title>
          <Dialog.Description>This cannot be undone.</Dialog.Description>
          <button onClick={onConfirm}>Confirm</button>
          <Dialog.Close asChild>
            <button>Cancel</button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

## Limitations and trade-offs
- Accessibility behaviour is solved; visual design, animation, and responsive layout are entirely yours.
- Independent per-package versions complicate "upgrade Radix" as a single operation.
- Some primitives require careful portal/z-index and SSR hydration setup.

## Security and trust
- Primitives execute only client-side UI code; still pin versions and review changelogs for supply-chain safety.
- Correct ARIA does not guarantee your composed flows meet WCAG; test with assistive tech.

## Version notes
- No GitHub releases exist for `radix-ui/primitives`; `latest_stable` is null by design. Example pin verified 2026-12-11: `@radix-ui/react-dialog@1.3.4` (npm latest).
- Record exact package versions in your lockfile, not a monorepo version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT licence; independent npm package versions, no GH releases | GitHub LICENSE / npm | 2026-12-11 |
| `ev-002` | Headless accessible primitives and composition | radix-ui.com primitives docs | 2026-12-11 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Per-package latest versions change independently; always check the lockfile.
